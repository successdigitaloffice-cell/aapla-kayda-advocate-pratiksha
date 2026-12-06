/**
 * Standalone Browser Video Rendering Engine for "आपला कायदा"
 * Enables 100% real video rendering, topic-matched documentary backdrops,
 * background legal ambient audio mixing, Marathi narration playback, and IndexedDB storage
 * even when the local PC server is completely OFF.
 */

// 1. Resolve Topic-Matched Visual Backdrop (mirrors Python video_renderer.py)
export function resolveClientSceneVisual(sceneInfo = {}, overallTitle = '', sceneIdx = 0) {
  const textContent = (
    `${sceneInfo.text || ''} ${sceneInfo.title || ''} ${sceneInfo.visual_cue || ''} ${overallTitle || ''}`
  ).toLowerCase();

  // 1. Court Marriage, Love Life, Special Marriage Act
  if (
    [
      'कोर्ट मॅरेज', 'मॅरेज', 'court marriage', 'लग्न', 'विवाह', 'special marriage',
      'स्पेशल मॅरेज', 'प्रेमविवाह', 'आंतरजातीय', 'अंतरधर्मीय', 'लता सिंग', 'जोडीदार',
      'पती', 'पत्नी', 'लव्ह', 'लिव्ह-इन', 'live-in', 'live in'
    ].some((k) => textContent.includes(k))
  ) {
    return sceneIdx % 2 === 0
      ? './media/visuals/court_marriage/court_marriage_registrar.jpg'
      : './media/visuals/court_marriage/special_marriage_act.jpg';
  }

  // 2. Police, BNSS 2023, FIR, Arrest Rights, Bail
  if (
    [
      'पोलीस', 'police', 'bnss', 'bns', 'बीएनएसएस', 'एफआयआर', 'fir', 'अटक', 'arrest',
      'जामीन', 'bail', 'कलम ३५', 'कलम १७३', 'कलम १७५', 'फौजदारी', 'गुन्हा', '४२०', '318', '३१८', 'दंडाधिकारी'
    ].some((k) => textContent.includes(k))
  ) {
    return sceneIdx % 2 === 0
      ? './media/visuals/police_bnss/bnss_2023_police_justice.jpg'
      : './media/visuals/police_bnss/police_rights_notice_35.jpg';
  }

  // 3. Cyber Crime / 1930 Helpline / Online Fraud
  if (
    [
      'सायबर', 'cyber', '१९३०', '1930', 'ओटीपी', 'otp', 'बँक फ्रॉड', 'खात्यातून पैसे',
      'डिजिटल अरेस्ट', 'हॅकिंग', 'ऑनलाइन फसवणूक'
    ].some((k) => textContent.includes(k))
  ) {
    return './media/visuals/cyber_crime/cyber_fraud_1930.jpg';
  }

  // 4. Cheque Bounce, NI Act Section 138
  if (
    [
      'चेक', 'धनादेश', 'बाऊन्स', 'बाउन्स', 'bounce', '१३८', '138', 'ni act',
      'बँक मेमो', 'अपुऱ्या निधी', 'चेक अनादर', 'धनादेश अनादर'
    ].some((k) => textContent.includes(k))
  ) {
    return './media/visuals/cheque_bounce/cheque_bounce_memo_138.jpg';
  }

  // 5. Farm Road, Sheti Vahiwat, Mamlatdar Court Section 5, Boundaries
  if (
    [
      'रस्ता', 'शेतरस्ता', 'शेत रस्ता', 'वहिवाट', 'मामलतदार', 'मामलेदार',
      'mlrc 143', 'बांध', 'सीमावाद', 'मोजणी', 'पांदण'
    ].some((k) => textContent.includes(k))
  ) {
    return './media/visuals/farm_road/rural_farm_road_vahiwat.jpg';
  }

  // 6. Women's Rights, Stridhan, DV Act, Daughter's Inheritance
  if (
    ['स्त्रीधन', 'stridhan', 'दागिने', 'कौटुंबिक हिंसाचार', 'घरगुती हिंसाचार', 'पोटगी', 'maintenance', 'dv act'].some((k) =>
      textContent.includes(k)
    )
  ) {
    return './media/visuals/womens_rights/stridhan_legal_protection.jpg';
  }
  if (['मुलगी', 'मुलींचा', 'बहीण', 'वारसा', 'वारस', 'हिंदू वारसा', 'वडिलोपार्जित'].some((k) => textContent.includes(k))) {
    return './media/visuals/womens_rights/daughter_inheritance_sec6.jpg';
  }

  // 7. Land Records, Gunthewari, Tukdebandi, 7/12, Ferfar, Plotting
  if (
    [
      'सातबारा', '7/12', '७/१२', 'फेरफार', 'गुंठेवारी', 'तुकडेबंदी', 'प्लॉट', 'जमीन',
      'खरेदीखत', 'नोंदणी', 'तलाठी', 'मुद्रांक', 'सर्च रिपोर्ट', 'इंडेक्स २', 'बिनशेती', 'na जमीन'
    ].some((k) => textContent.includes(k))
  ) {
    const landCycle = [
      './media/visuals/land_records/scene_1_hook_plot_fraud.jpg',
      './media/visuals/land_records/scene_2_problem_satbara_ferfar.jpg',
      './media/visuals/land_records/scene_3_solution_survey_map.jpg',
      './media/visuals/land_records/scene_4_cta_registered_deed.jpg'
    ];
    return landCycle[sceneIdx % landCycle.length];
  }

  // 8. High Court / Constitution / General Legal Justice
  return './media/visuals/general_court/high_court_constitution_scales.jpg';
}

// 2. Smart Marathi Script Scene Splitter (preserves full exact words)
export function parseScriptToScenesClient(rawText = '', title = '', targetDurationSec = 24) {
  const cleanText = String(rawText || '').trim();
  let chunks = [];

  if (cleanText.length > 0) {
    // 1. Bracket tags
    const tagged = cleanText
      .split(/\[(?:HOOK|PROBLEM|LAW|SOLUTION|CTA|SCENE\s*\d*|सीन्स?\s*\d*|मुद्दा\s*\d*)\]/i)
      .map((s) => s.trim())
      .filter(Boolean);
    chunks = tagged;

    // 2. Paragraphs
    if (chunks.length < 2) {
      const paras = cleanText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      if (paras.length >= 2) chunks = paras;
    }

    // 3. Single lines
    if (chunks.length < 2) {
      const lines = cleanText.split('\n').map((s) => s.trim()).filter(Boolean);
      if (lines.length >= 3) chunks = lines;
    }

    // 4. Sentence punctuation
    if (chunks.length < 2) {
      const sents = cleanText.split(/(?<=[।\.\?!])\s+/).map((s) => s.trim()).filter(Boolean);
      if (sents.length >= 2) chunks = sents;
    }
  }

  if (chunks.length === 0) {
    chunks = [title || 'महत्त्वाची कायदेशीर माहिती व नागरिकांचे हक्क'];
  }

  // Allow up to 8 scenes for 90-second detailed scripts so nothing is truncated
  const reqSec = Number(targetDurationSec) || 45;
  const maxScenes = reqSec >= 75 || cleanText.length > 750 ? 8 : reqSec >= 55 || cleanText.length > 480 ? 6 : 5;
  while (chunks.length > maxScenes) {
    let minIdx = 0;
    let minLen = chunks[0].length + chunks[1].length;
    for (let i = 1; i < chunks.length - 1; i++) {
      const len = chunks[i].length + chunks[i + 1].length;
      if (len < minLen) {
        minLen = len;
        minIdx = i;
      }
    }
    chunks[minIdx] = `${chunks[minIdx]}\n${chunks[minIdx + 1]}`;
    chunks.splice(minIdx + 1, 1);
  }

  const badges = [
    '⚠️ महत्त्वाची कायदेशीर सूचना',
    '📌 कायदेशीर समस्या व वास्तव',
    '⚖️ कायदा, कलम व शासन निर्णय',
    '✅ प्रत्यक्ष उपाय व कृती',
    '🔔 फॉलो व शेअर करा'
  ];

  // Weight duration proportionally so the FULL requested duration (e.g. 30s, 45s, 60s, 90s) is preserved
  const totalChars = Math.max(1, chunks.reduce((acc, c) => acc + c.length, 0));
  const safeDuration = Math.max(15, Math.min(110, reqSec));

  return chunks.map((text, idx) => {
    const portion = text.length / totalChars;
    const dur = Math.max(3.2, Number((safeDuration * portion).toFixed(2)));
    return {
      scene_num: idx + 1,
      badge: idx === chunks.length - 1 && chunks.length > 2 ? badges[4] : (badges[idx] || badges[2]),
      text,
      duration: dur,
      visualUrl: resolveClientSceneVisual({ text, title }, title, idx)
    };
  });
}

// 3. IndexedDB Persistence for Rendered Videos (survives refresh when PC is OFF)
const IDB_NAME = 'aapla_kayda_media_db';
const IDB_STORE = 'rendered_reels';
const META_LS_KEY = 'aapla_kayda_client_reels_meta';

function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveClientVideoBlob(reelId, blob) {
  try {
    const db = await openMediaDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(blob, reelId);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    return true;
  } catch (e) {
    console.warn('IndexedDB save skipped:', e.message);
    return false;
  }
}

export async function getClientVideoBlob(reelId) {
  try {
    const db = await openMediaDB();
    const blob = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(reelId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return blob;
  } catch (_) {
    return null;
  }
}

export function getClientReelsMetadata() {
  try {
    const raw = localStorage.getItem(META_LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

export function saveClientReelMetadata(meta) {
  try {
    const existing = getClientReelsMetadata().filter((m) => m.folder_name !== meta.folder_name);
    const updated = [meta, ...existing].slice(0, 15);
    localStorage.setItem(META_LS_KEY, JSON.stringify(updated));
    return updated;
  } catch (_) {
    return [];
  }
}

// 4. Font + Image Preloaders
let muktaFontLoaded = false;
async function ensureCanvasFontLoaded() {
  if (muktaFontLoaded || typeof FontFace === 'undefined') return;
  try {
    const font = new FontFace('MuktaBundled', 'url(./media/fonts/Mukta-Bold.ttf)', { weight: '700' });
    const loaded = await font.load();
    document.fonts.add(loaded);
    muktaFontLoaded = true;
  } catch (_) {
    // Fallback to Google Fonts Mukta / sans-serif seamlessly
  }
}

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      // Safe fallback to general court visual if a specific visual fails
      const fb = new Image();
      fb.onload = () => resolve(fb);
      fb.onerror = () => resolve(null);
      fb.src = './media/visuals/general_court/high_court_constitution_scales.jpg';
    };
    img.src = url;
  });
}

// Devanagari-aware Canvas line wrapper
function wrapCanvasText(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    let currentLine = words[0];
    for (let i = 1; i < words.length; i++) {
      const testLine = `${currentLine} ${words[i]}`;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }
  return lines;
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Draws a single 720x1280 9:16 vertical Reel frame onto any Canvas 2D context.
 * Clean documentary branding ("आपला कायदा"), ZERO "Adv Pratiksha" clutter in video frames.
 */
export function drawReelFrame(ctx, width, height, { scene, sceneIdx, totalScenes, sceneProgress, totalProgress, title, image }) {
  ctx.clearRect(0, 0, width, height);

  // 1. Background fill
  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, width, height);

  // 2. Topic-matched photography with smooth Ken Burns zoom/pan
  if (image && image.width > 0) {
    const scaleBase = Math.max(width / image.width, height / image.height);
    const kenBurns = 1.0 + 0.08 * sceneProgress;
    const drawW = image.width * scaleBase * kenBurns;
    const drawH = image.height * scaleBase * kenBurns;
    const panX = (width - drawW) * 0.5 + (sceneIdx % 2 === 0 ? -12 : 12) * sceneProgress;
    const panY = (height - drawH) * 0.5;
    ctx.drawImage(image, panX, panY, drawW, drawH);
  }

  // 3. Dramatic legal navy vignette overlay for crystal-clear Marathi readability
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, 'rgba(7, 11, 20, 0.84)');
  grad.addColorStop(0.28, 'rgba(10, 18, 34, 0.62)');
  grad.addColorStop(0.65, 'rgba(7, 11, 20, 0.72)');
  grad.addColorStop(1, 'rgba(5, 8, 16, 0.94)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Outer golden studio frame line
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.lineWidth = 3;
  drawRoundRect(ctx, 18, 18, width - 36, height - 36, 26);
  ctx.stroke();

  const fontStack = '"MuktaBundled", "Mukta", "Noto Sans Devanagari", sans-serif';

  // 4. Top Brand Header Strip (Clean: आपला कायदा only)
  ctx.fillStyle = 'rgba(14, 22, 38, 0.88)';
  drawRoundRect(ctx, 40, 44, width - 80, 74, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#e5c158';
  ctx.font = `700 26px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚖️ आपला कायदा • अधिकृत कायदेशीर माहिती', width / 2, 81);

  // 5. Scene Badge & Step Counter
  const badgeText = `${scene.badge || 'कायदेशीर माहिती'}  •  भाग ${sceneIdx + 1}/${totalScenes}`;
  ctx.font = `700 22px ${fontStack}`;
  const badgeW = Math.min(width - 96, ctx.measureText(badgeText).width + 52);
  ctx.fillStyle = sceneIdx === 0 ? '#d97706' : '#182640';
  drawRoundRect(ctx, (width - badgeW) / 2, 142, badgeW, 46, 23);
  ctx.fill();
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.fillText(badgeText, width / 2, 165);

  // 6. Topic Title Strip
  if (title) {
    ctx.font = `700 24px ${fontStack}`;
    const titleLines = wrapCanvasText(ctx, title, width - 110).slice(0, 2);
    let ty = 224;
    ctx.fillStyle = '#f3e5ab';
    for (const tl of titleLines) {
      ctx.fillText(tl, width / 2, ty);
      ty += 34;
    }
  }

  // 7. Frosted Glass Kinetic Script Card
  const alpha = Math.min(1, sceneProgress * 5);
  ctx.save();
  ctx.globalAlpha = alpha;

  const fontSize = scene.text.length > 180 ? 30 : scene.text.length > 100 ? 34 : 38;
  ctx.font = `700 ${fontSize}px ${fontStack}`;
  const cardPadX = 48;
  const maxTextW = width - cardPadX * 2 - 48;
  const bodyLines = wrapCanvasText(ctx, scene.text, maxTextW).slice(0, 10);
  const lineH = fontSize * 1.42;
  const textBlockH = bodyLines.length * lineH;
  const cardH = Math.max(250, Math.min(620, textBlockH + 88));
  const cardY = Math.max(320, (height - cardH) / 2 + 25);

  ctx.fillStyle = 'rgba(10, 16, 30, 0.88)';
  drawRoundRect(ctx, cardPadX, cardY, width - cardPadX * 2, cardH, 26);
  ctx.fill();
  ctx.strokeStyle = sceneIdx === 0 ? 'rgba(245, 158, 11, 0.85)' : 'rgba(212, 175, 55, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Golden left accent stripe inside card
  ctx.fillStyle = '#d4af37';
  drawRoundRect(ctx, cardPadX + 14, cardY + 28, 7, cardH - 56, 4);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const startY = cardY + (cardH - textBlockH) / 2 + lineH / 2;
  bodyLines.forEach((line, i) => {
    // Highlight text slightly in gold for Hook scene
    ctx.fillStyle = sceneIdx === 0 && i === 0 ? '#fde68a' : '#f8fafc';
    ctx.fillText(line, width / 2 + 4, startY + i * lineH);
  });

  ctx.restore();

  // 8. Animated Equalizer Bars + Bottom Progress Bar
  const eqBaseY = height - 122;
  const barsCount = 16;
  const barWidth = 8;
  const gap = 8;
  const eqTotalW = barsCount * barWidth + (barsCount - 1) * gap;
  const eqStartX = (width - eqTotalW) / 2;
  for (let b = 0; b < barsCount; b++) {
    const wave = Math.abs(Math.sin(sceneProgress * Math.PI * 10 + b * 0.7));
    const bh = 8 + wave * 26;
    ctx.fillStyle = b % 2 === 0 ? '#d4af37' : '#34d399';
    drawRoundRect(ctx, eqStartX + b * (barWidth + gap), eqBaseY - bh / 2, barWidth, bh, 4);
    ctx.fill();
  }

  // CTA footer label
  ctx.fillStyle = '#cbd5e1';
  ctx.font = `700 20px ${fontStack}`;
  ctx.fillText('सेव्ह करा • शेअर करा • @aaplakayda फॉलो करा', width / 2, height - 74);

  // Smooth Progress Bar
  const progW = width - 96;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  drawRoundRect(ctx, 48, height - 48, progW, 8, 4);
  ctx.fill();

  ctx.fillStyle = '#e5c158';
  drawRoundRect(ctx, 48, height - 48, Math.max(12, progW * totalProgress), 8, 4);
  ctx.fill();
}

// 5. Pick best MediaRecorder MIME type supported by browser
function pickSupportedVideoMimeType() {
  if (typeof MediaRecorder === 'undefined') return null;
  const candidates = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm'
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(type)) return type;
    } catch (_) {}
  }
  return null;
}

/**
 * Renders a complete HD Vertical Reel right inside the browser.
 * Works 100% offline-PC on Chrome, Edge, Firefox, Android Chrome, and Safari!
 */
export async function renderReelInBrowser({
  scriptText,
  title,
  duration = '45',
  bgMusic = 'legal_ambient',
  onProgress,
  onPreviewCanvasReady
}) {
  await ensureCanvasFontLoaded();
  if (onProgress) onProgress(15, 'विषयानुसार कायदेशीर दृश्ये आणि फॉन्ट लोड होत आहेत...');

  // Honor FULL requested duration (30s / 45s / 60s / 90s) or natural spoken word count length
  const wordCount = String(scriptText || '').trim().split(/\s+/).filter(Boolean).length;
  const requestedSec = Math.max(15, Number(duration) || 45);
  const wordEstSec = Math.round(wordCount / 2.0);
  const targetSec = Math.min(100, Math.max(requestedSec, wordEstSec));
  const scenes = parseScriptToScenesClient(scriptText, title, targetSec);

  // Preload all unique scene images
  const imageCache = {};
  const uniqueUrls = [...new Set(scenes.map((s) => s.visualUrl))];
  await Promise.all(
    uniqueUrls.map(async (url) => {
      imageCache[url] = await loadImage(url);
    })
  );

  if (onProgress) onProgress(25, 'हाय-डेफिनिशन कॅनव्हास आणि ऑडिओ ट्रॅक तयार होत आहे...');

  // Check if Canvas MediaRecorder recording is supported
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  if (onPreviewCanvasReady) {
    onPreviewCanvasReady(canvas);
  }

  const mimeType = pickSupportedVideoMimeType();
  const canCapture = typeof canvas.captureStream === 'function' && Boolean(mimeType);

  // Compute total duration
  const totalSec = scenes.reduce((acc, s) => acc + s.duration, 0);

  if (!canCapture) {
    // Graceful interactive player fallback for restricted iOS/Instagram in-app browsers
    if (onProgress) onProgress(100, 'इंटरॲक्टिव्ह रील प्लेयर तयार आहे!');
    return {
      mode: 'interactive',
      scenes,
      title,
      totalSec,
      bgMusicUrl:
        bgMusic === 'none'
          ? null
          : bgMusic === 'dramatic_suspense'
          ? './media/bg_audio/dramatic_suspense_bg.mp3'
          : './media/bg_audio/legal_ambient_bg.mp3',
      imageCache
    };
  }

  // Set up Video Stream + Optional Audio Track
  const videoStream = canvas.captureStream(25);
  let audioCtx = null;
  let audioEl = null;
  let combinedStream = videoStream;

  if (bgMusic && bgMusic !== 'none') {
    try {
      const musicUrl =
        bgMusic === 'dramatic_suspense' || bgMusic === 'corporate_law'
          ? './media/bg_audio/dramatic_suspense_bg.mp3'
          : './media/bg_audio/legal_ambient_bg.mp3';

      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCls) {
        audioCtx = new AudioContextCls();
        const dest = audioCtx.createMediaStreamDestination();
        audioEl = new Audio(musicUrl);
        audioEl.crossOrigin = 'anonymous';
        audioEl.loop = true;

        const source = audioCtx.createMediaElementSource(audioEl);
        const gain = audioCtx.createGain();
        gain.gain.value = 0.25;
        source.connect(gain);
        gain.connect(dest);

        await audioEl.play().catch(() => {});
        const audioTracks = dest.stream.getAudioTracks();
        if (audioTracks.length > 0) {
          combinedStream = new MediaStream([...videoStream.getVideoTracks(), ...audioTracks]);
        }
      }
    } catch (audioErr) {
      console.warn('Browser audio mix fallback to silent visual stream:', audioErr.message);
    }
  }

  const chunks = [];
  let recorder;
  try {
    recorder = new MediaRecorder(combinedStream, {
      mimeType,
      videoBitsPerSecond: 2400000
    });
  } catch (_) {
    recorder = new MediaRecorder(videoStream);
  }

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const recordingPromise = new Promise((resolve, reject) => {
    recorder.onstop = () => {
      try {
        if (audioEl) {
          audioEl.pause();
          audioEl.src = '';
        }
        if (audioCtx && audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
        const finalMime = recorder.mimeType || mimeType || 'video/webm';
        const blob = new Blob(chunks, { type: finalMime });
        resolve({ blob, mimeType: finalMime });
      } catch (err) {
        reject(err);
      }
    };
    recorder.onerror = (e) => reject(e.error || new Error('MediaRecorder encoding error'));
  });

  // Draw initial frame before starting recorder
  drawReelFrame(ctx, 720, 1280, {
    scene: scenes[0],
    sceneIdx: 0,
    totalScenes: scenes.length,
    sceneProgress: 0.05,
    totalProgress: 0.01,
    title,
    image: imageCache[scenes[0].visualUrl]
  });

  recorder.start(250);

  // Render animation frames cleanly using requestAnimationFrame / timer loop
  const startTime = performance.now();
  const totalMs = totalSec * 1000;

  await new Promise((resolveLoop) => {
    let lastReportedPct = 25;
    function tick() {
      const elapsedMs = performance.now() - startTime;
      if (elapsedMs >= totalMs) {
        // Draw final 100% frame
        const lastScene = scenes[scenes.length - 1];
        drawReelFrame(ctx, 720, 1280, {
          scene: lastScene,
          sceneIdx: scenes.length - 1,
          totalScenes: scenes.length,
          sceneProgress: 1,
          totalProgress: 1,
          title,
          image: imageCache[lastScene.visualUrl]
        });
        if (onProgress) onProgress(96, 'व्हिडिओ फाईल पॅकेजिंग अंतिम टप्प्यात आहे...');
        setTimeout(resolveLoop, 250);
        return;
      }

      const elapsedSec = elapsedMs / 1000;
      let accSec = 0;
      let currentIdx = 0;
      for (let i = 0; i < scenes.length; i++) {
        if (elapsedSec <= accSec + scenes[i].duration || i === scenes.length - 1) {
          currentIdx = i;
          break;
        }
        accSec += scenes[i].duration;
      }

      const currentScene = scenes[currentIdx];
      const sceneProgress = Math.min(1, Math.max(0, (elapsedSec - accSec) / currentScene.duration));
      const totalProgress = Math.min(1, elapsedMs / totalMs);

      drawReelFrame(ctx, 720, 1280, {
        scene: currentScene,
        sceneIdx: currentIdx,
        totalScenes: scenes.length,
        sceneProgress,
        totalProgress,
        title,
        image: imageCache[currentScene.visualUrl]
      });

      const pct = Math.min(95, Math.round(25 + totalProgress * 70));
      if (pct - lastReportedPct >= 4 && onProgress) {
        lastReportedPct = pct;
        onProgress(pct, `दृश्य ${currentIdx + 1}/${scenes.length} रेंडर होत आहे...`);
      }

      setTimeout(tick, 40); // 25 fps stable even when backgrounded briefly
    }
    tick();
  });

  if (recorder.state !== 'inactive') {
    recorder.stop();
  }

  const { blob, mimeType: outputMime } = await recordingPromise;
  const folderName = `client_reel_${Date.now()}`;
  await saveClientVideoBlob(folderName, blob);

  const ext = outputMime.includes('mp4') ? 'mp4' : 'webm';
  const sizeMb = Number((blob.size / (1024 * 1024)).toFixed(2));
  const blobUrl = URL.createObjectURL(blob);

  const metadata = {
    folder_name: folderName,
    created_at: new Date().toLocaleString('en-IN'),
    title: title || 'आपला कायदा कायदेशीर रील',
    duration: Number(totalSec.toFixed(1)),
    size_mb: sizeMb,
    mime_type: outputMime,
    file_ext: ext,
    is_client_rendered: true,
    visual_style: 'Standalone Browser HD Engine',
    clips: scenes.map((s) => ({
      scene_num: s.scene_num,
      title: s.text.slice(0, 40),
      text: s.text,
      duration: s.duration,
      visualUrl: s.visualUrl
    })),
    preview_url: blobUrl,
    download_url: blobUrl
  };

  saveClientReelMetadata(metadata);
  if (onProgress) onProgress(100, 'अभिनंदन! तुमचा व्हिडिओ यशस्वीरीत्या तयार झाला आहे.');

  return {
    mode: 'video',
    blob,
    blobUrl,
    ext,
    mimeType: outputMime,
    metadata,
    scenes
  };
}

// 6. Browser Marathi Speech Synthesis (for Voice Preview & Live Video Narration when PC is OFF)
export function stopMarathiSpeech() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch (_) {}
}

export function speakMarathiScript(text, { voice = 'aarohi', speed = 1.10, onEnd, onError } = {}) {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onError) onError('Speech synthesis not supported');
      return false;
    }
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices() || [];
    const mrVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('mr')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      voices.find((v) => v.lang.toLowerCase().includes('in'));

    if (mrVoice) utterance.voice = mrVoice;
    utterance.lang = mrVoice?.lang || 'mr-IN';
    utterance.rate = Math.min(1.4, Math.max(0.75, Number(speed) || 1.10));
    utterance.pitch = voice === 'manohar' ? 0.85 : 1.08;

    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (e) {
    if (onEnd) onEnd();
    return false;
  }
}
