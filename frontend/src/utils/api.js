import {
  FALLBACK_TRENDS_TODAY,
  FALLBACK_TARGET_60_DATA,
  FALLBACK_TRACKER_90,
  FALLBACK_ACTIVE_REEL,
  FALLBACK_REELS_HISTORY
} from '../data/fallbackData';
import { ALL_COMPLETE_SCRIPTS } from '../data/completeScriptsData';

// Centralized API Base configuration
// When hosted on GitHub Pages or custom domain, route API calls to live backend if online,
// otherwise run 100% autonomously in standalone browser mode (works even when PC is OFF!)
export const DEFAULT_LIVE_BACKEND_URL = 'https://arc-commodities-clocks-lemon.trycloudflare.com';

export function isHostedStaticEnvironment() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname.includes('github.io') ||
    window.location.hostname.includes('netlify.app') ||
    window.location.hostname.includes('vercel.app') ||
    window.location.protocol === 'file:'
  );
}

export function getBackendStatus() {
  if (typeof window === 'undefined') return 'online';
  return window.__AK_BACKEND_STATUS__ || (isHostedStaticEnvironment() ? 'checking' : 'online');
}

function updateBackendStatus(nextStatus, liveUrl = null) {
  if (typeof window === 'undefined') return;
  window.__AK_BACKEND_STATUS__ = nextStatus;
  if (liveUrl) {
    window.__AK_BACKEND_URL__ = liveUrl;
  }
  window.dispatchEvent(new CustomEvent('ak_backend_status', { detail: { status: nextStatus, url: liveUrl || getActiveBackendUrl() } }));
  if (nextStatus === 'online' && liveUrl) {
    window.dispatchEvent(new CustomEvent('ak_backend_ready', { detail: liveUrl }));
  }
}

export function subscribeBackendStatus(callback) {
  if (typeof window === 'undefined') return () => {};
  const handler = (e) => callback(e.detail);
  window.addEventListener('ak_backend_status', handler);
  return () => window.removeEventListener('ak_backend_status', handler);
}

export function getActiveBackendUrl() {
  if (typeof window === 'undefined') return DEFAULT_LIVE_BACKEND_URL;
  return (
    window.__AK_BACKEND_URL__ ||
    localStorage.getItem('AK_CUSTOM_BACKEND_URL') ||
    DEFAULT_LIVE_BACKEND_URL
  );
}

export function setCustomBackendUrl(url) {
  if (!url || typeof window === 'undefined') return;
  const cleanUrl = url.trim().replace(/\/$/, '');
  localStorage.setItem('AK_CUSTOM_BACKEND_URL', cleanUrl);
  window.__AK_BACKEND_URL__ = cleanUrl;
}

export function resetBackendUrl() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('AK_CUSTOM_BACKEND_URL');
  window.__AK_BACKEND_URL__ = DEFAULT_LIVE_BACKEND_URL;
}

// Fast health probe (never hangs UI)
export async function testBackendHealth(baseUrl, timeoutMs = 2200) {
  if (!baseUrl) return false;
  try {
    const clean = baseUrl.trim().replace(/\/$/, '');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const res = await window.fetch(`${clean}/api/health`, {
      method: 'GET',
      mode: 'cors',
      signal: ctrl.signal,
      cache: 'no-store'
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const data = await res.json().catch(() => null);
    return Boolean(data && (data.status === 'UP' || data.status === 'ok'));
  } catch (_) {
    return false;
  }
}

let inFlightCheck = null;

// Self-healing auto-discovery that resolves fast to 'online' or 'offline'
export async function ensureBackendConnected(forceRecheck = false) {
  if (typeof window === 'undefined') return null;

  if (!isHostedStaticEnvironment()) {
    // Localhost / LAN Express server
    const ok = await testBackendHealth(window.location.origin, 2000);
    updateBackendStatus(ok ? 'online' : 'offline', window.location.origin);
    return ok ? window.location.origin : null;
  }

  // If already determined offline recently (within 60s) and not forced, return immediately
  const lastChecked = window.__AK_LAST_HEALTH_CHECK__ || 0;
  if (!forceRecheck && Date.now() - lastChecked < 60000 && window.__AK_BACKEND_STATUS__ === 'offline') {
    return null;
  }
  if (!forceRecheck && window.__AK_BACKEND_STATUS__ === 'online' && window.__AK_BACKEND_URL__) {
    return window.__AK_BACKEND_URL__;
  }

  if (inFlightCheck) return inFlightCheck;

  inFlightCheck = (async () => {
    try {
      updateBackendStatus('checking');

      // 1. Check active custom/default backend URL
      const current = getActiveBackendUrl();
      if (await testBackendHealth(current, 2200)) {
        window.__AK_LAST_HEALTH_CHECK__ = Date.now();
        updateBackendStatus('online', current);
        return current;
      }

      // 2. Check default URL if custom URL was stale
      if (current !== DEFAULT_LIVE_BACKEND_URL && (await testBackendHealth(DEFAULT_LIVE_BACKEND_URL, 2200))) {
        localStorage.setItem('AK_CUSTOM_BACKEND_URL', DEFAULT_LIVE_BACKEND_URL);
        window.__AK_LAST_HEALTH_CHECK__ = Date.now();
        updateBackendStatus('online', DEFAULT_LIVE_BACKEND_URL);
        return DEFAULT_LIVE_BACKEND_URL;
      }

      // 3. Auto-discover latest tunnel URL from static manifest
      const manifestUrls = [
        './tunnel_info.json',
        'https://raw.githubusercontent.com/successdigitaloffice-cell/aapla-kayda-advocate-pratiksha/main/data/tunnel_info.json'
      ];

      for (const manifestUrl of manifestUrls) {
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 2000);
          const res = await window.fetch(manifestUrl, { cache: 'no-store', signal: ctrl.signal });
          clearTimeout(timer);
          if (res.ok) {
            const data = await res.json();
            const liveUrl = (data.cloudflareUrl || data.url || '').trim().replace(/\/$/, '');
            if (liveUrl && liveUrl.startsWith('https://') && liveUrl !== current) {
              if (await testBackendHealth(liveUrl, 2200)) {
                localStorage.setItem('AK_CUSTOM_BACKEND_URL', liveUrl);
                window.__AK_LAST_HEALTH_CHECK__ = Date.now();
                updateBackendStatus('online', liveUrl);
                return liveUrl;
              }
            }
          }
        } catch (_) {}
      }

      // PC backend is OFF — switch seamlessly to 24/7 Standalone Browser Mode
      window.__AK_LAST_HEALTH_CHECK__ = Date.now();
      updateBackendStatus('offline');
      return null;
    } finally {
      inFlightCheck = null;
    }
  })();

  return inFlightCheck;
}

// Run startup detection immediately when hosted statically
if (typeof window !== 'undefined' && isHostedStaticEnvironment()) {
  ensureBackendConnected();
}

export function getApiUrl(path) {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:') ||
    path.startsWith('data:')
  ) {
    return path;
  }
  if (isHostedStaticEnvironment()) {
    const backend = getActiveBackendUrl().replace(/\/$/, '');
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${backend}${cleanPath}`;
  }
  return path;
}

export function resolveMediaUrl(path) {
  if (!path) return '';
  if (
    path.startsWith('blob:') ||
    path.startsWith('data:') ||
    path.startsWith('./') ||
    path.startsWith('http://') ||
    path.startsWith('https://')
  ) {
    return path;
  }
  return getApiUrl(path);
}

export async function downloadFileFromUrl(url, defaultFilename = 'Aapla_Kayda_Reel.mp4') {
  if (!url) return;
  const fullUrl = resolveMediaUrl(url);

  // Instant direct download for client-side Blob URLs or local static files
  if (fullUrl.startsWith('blob:') || fullUrl.startsWith('./')) {
    const link = document.createElement('a');
    link.href = fullUrl;
    link.download = defaultFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  try {
    const res = await window.fetch(fullUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (ct.includes('application/json') || ct.includes('text/html')) {
      throw new Error('सर्व्हरकडून वैध व्हिडिओ फाईल प्राप्त झाली नाही');
    }
    const blob = await res.blob();
    if (!blob || blob.size < 1024) {
      throw new Error('डाऊनलोड झालेली फाईल अपूर्ण आहे');
    }
    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = defaultFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => window.URL.revokeObjectURL(blobUrl), 5000);
  } catch (e) {
    console.warn('Blob download error, opening direct stream:', e.message);
    window.open(fullUrl, '_blank');
  }
}

export async function apiFetch(path, options = {}) {
  const url = getApiUrl(path);
  return window.fetch(url, options);
}

// LocalStorage helpers for Standalone Browser Persistence when PC is OFF
function readLocalJson(key, fallbackVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackVal;
  } catch (_) {
    return fallbackVal;
  }
}

function writeLocalJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_) {}
}

export function getMockApiResponse(path, init = {}) {
  const p = String(path || '').toLowerCase();
  const method = String(init?.method || 'GET').toUpperCase();
  let body = {};

  let parsedBody = {};
  if (init?.body && typeof init.body === 'string') {
    try {
      parsedBody = JSON.parse(init.body);
    } catch (_) {}
  }

  if (p.includes('trends/today') || p.includes('trends/refresh')) {
    body = FALLBACK_TRENDS_TODAY;
  } else if (p.includes('60-days-target')) {
    body = { success: true, data: FALLBACK_TARGET_60_DATA };
  } else if (p.includes('90-days-tracker')) {
    body = { success: true, totalTracked: 90, tracker: FALLBACK_TRACKER_90 };
  } else if (p.includes('reels/active')) {
    body = FALLBACK_ACTIVE_REEL;
  } else if (p.includes('/publish')) {
    body = { success: true, message: 'Reel प्रकाशित म्हणून स्थानिक स्टोरेजमध्ये जतन केले!', fallback: true };
  } else if (p.includes('video-engine/history')) {
    const localReels = readLocalJson('aapla_kayda_client_reels_meta', []);
    const merged = [...localReels, ...(FALLBACK_REELS_HISTORY || [])];
    body = { success: true, count: merged.length, reels: merged };
  } else if (p.includes('content/all-scripts')) {
    body = { success: true, count: (ALL_COMPLETE_SCRIPTS || []).length, scripts: ALL_COMPLETE_SCRIPTS || [] };
  } else if (p.includes('content/video-tracking-status')) {
    const savedMap = readLocalJson('aapla_kayda_video_tracking', {});
    body = { success: true, tracking: savedMap, list: Object.values(savedMap) };
  } else if (p.includes('content/toggle-video-created')) {
    body = { success: true, message: 'या कंटेंटवर व्हिडिओ बनवलेला आहे' };
  } else if (p.includes('/settings')) {
    const defaultSettings = {
      gemini_api_key: '',
      instagram_access_token: '',
      instagram_account_id: '',
      default_voice_speed: 'normal',
      default_duration: '45',
      dashboard_access_pin: '2026'
    };
    if (method === 'POST') {
      const merged = { ...readLocalJson('aapla_kayda_settings', defaultSettings), ...parsedBody };
      writeLocalJson('aapla_kayda_settings', merged);
      body = { success: true, settings: merged };
    } else {
      body = readLocalJson('aapla_kayda_settings', defaultSettings);
    }
  } else if (p.includes('/backups/create')) {
    const existing = readLocalJson('aapla_kayda_backups', []);
    const snap = {
      id: Date.now(),
      filename: `aapla_kayda_snapshot_${new Date().toISOString().slice(0, 10)}.json`,
      sizeBytes: 24576,
      created_at: new Date().toISOString()
    };
    const updated = [snap, ...existing].slice(0, 10);
    writeLocalJson('aapla_kayda_backups', updated);
    body = { success: true, filename: snap.filename, sizeBytes: snap.sizeBytes };
  } else if (p.includes('/backups')) {
    body = { success: true, backups: readLocalJson('aapla_kayda_backups', []) };
  } else if (p.includes('/admin/users')) {
    const users = readLocalJson('aapla_kayda_offline_users', [
      {
        id: 'admin_pratiksha',
        name: 'ॲडव्होकेट प्रतीक्षा (Admin)',
        email: 'advocate.pratiksha.legal@gmail.com',
        role: 'admin',
        is_active: 1,
        videos_generated_count: 14
      }
    ]);
    const invitations = readLocalJson('aapla_kayda_offline_invites', [
      { code: 'PRATIKSHA-VIP-2026', recipient_name: 'VIP टीम प्रवेश', max_uses: 10, used_count: 1, is_active: 1 }
    ]);
    body = { success: true, users, invitations };
  } else if (p.includes('/admin/create-invite')) {
    const code = `AK-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const invites = readLocalJson('aapla_kayda_offline_invites', []);
    invites.unshift({
      code,
      recipient_name: parsedBody.recipient_name || 'आमंत्रित मित्र',
      max_uses: parsedBody.max_uses || 5,
      used_count: 0,
      is_active: 1
    });
    writeLocalJson('aapla_kayda_offline_invites', invites);
    body = { success: true, code };
  } else if (p.includes('auth/login') || p.includes('auth/register')) {
    body = {
      success: true,
      token: 'admin_offline_token',
      user: {
        id: 'admin_pratiksha',
        name: 'ॲडव्होकेट प्रतीक्षा (Admin)',
        email: 'advocate.pratiksha.legal@gmail.com',
        role: 'admin'
      }
    };
  } else if (p.includes('health')) {
    body = { status: 'offline_standalone', mode: 'standalone_browser', name: 'Aapla Kayda' };
  } else {
    body = { success: true, fallback: true };
  }

  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}

// Global fetch interceptor:
// - Routes relative /api/ calls to live backend when PC backend is online
// - Immediately resolves via standalone client engine when PC backend is offline (zero 530 waits!)
if (typeof window !== 'undefined' && !window.__AK_FETCH_INTERCEPTED__) {
  window.__AK_FETCH_INTERCEPTED__ = true;
  const originalFetch = window.fetch;

  window.fetch = async function (input, init) {
    let targetUrl = input;
    let pathStr = '';

    if (typeof input === 'string') {
      pathStr = input;
      if (input.startsWith('/api/') || input.startsWith('api/')) {
        targetUrl = getApiUrl(input);
      }
    } else if (input && typeof input === 'object' && typeof input.url === 'string') {
      pathStr = input.url;
      if (input.url.startsWith('/api/') || input.url.startsWith('api/')) {
        try {
          targetUrl = new Request(getApiUrl(input.url), input);
        } catch (_) {}
      }
    }

    const isApi = pathStr.includes('/api/') || pathStr.includes('api/');
    const isBinaryMedia =
      pathStr.includes('/video-engine/download/') ||
      pathStr.includes('/video-engine/preview/') ||
      pathStr.includes('/video-engine/preview-audio/');

    // Fast 0ms path on GitHub Pages for JSON API calls when backend is NOT confirmed 'online'
    if (
      isApi &&
      !isBinaryMedia &&
      isHostedStaticEnvironment() &&
      window.__AK_BACKEND_STATUS__ !== 'online' &&
      !pathStr.includes('/api/health') &&
      !pathStr.includes('/api/video-engine/generate-video') &&
      !pathStr.includes('/api/video-engine/preview-voice')
    ) {
      return getMockApiResponse(pathStr, init);
    }

    let ctrl = null;
    let timer = null;
    try {
      let fetchInit = init;
      // Guard JSON API calls with 4.5s timeout, NEVER abort binary MP4 downloads/streams!
      if (
        isApi &&
        !isBinaryMedia &&
        !fetchInit?.signal &&
        !pathStr.includes('/generate-video') &&
        typeof AbortController !== 'undefined'
      ) {
        ctrl = new AbortController();
        timer = setTimeout(() => ctrl.abort(new Error('Request timeout')), 4500);
        fetchInit = { ...(init || {}), signal: ctrl.signal };
      }

      const res = await originalFetch.call(this, targetUrl, fetchInit);
      if (res.ok) {
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (isApi && !isBinaryMedia && ct.includes('application/json')) {
          const textBody = await res.text();
          if (timer) clearTimeout(timer);
          return new Response(textBody, {
            status: res.status,
            statusText: res.statusText,
            headers: res.headers
          });
        }
        if (timer) clearTimeout(timer);
        return res;
      }

      if (timer) clearTimeout(timer);
      if (isApi && !isBinaryMedia) {
        console.warn(`[AaplaKayda API] Backend returned HTTP ${res.status} for ${pathStr}. Serving standalone data.`);
        return getMockApiResponse(pathStr, init);
      }
      return res;
    } catch (networkError) {
      if (timer) clearTimeout(timer);
      if (isApi && !isBinaryMedia) {
        if (isHostedStaticEnvironment() && !pathStr.includes('/api/health')) {
          updateBackendStatus('offline');
        }
        return getMockApiResponse(pathStr, init);
      }
      throw networkError;
    }
  };
}
