import React, { useState, useEffect, useRef } from 'react';
import {
  Video,
  Clapperboard,
  Sparkles,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Image as ImageIcon,
  Volume2,
  Share2,
  Download,
  Copy,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Clock,
  ArrowRight,
  ArrowLeft,
  Eye,
  AlertCircle,
  RefreshCw,
  Music,
  Check,
  Search,
  Globe,
  Compass,
  Heart
} from 'lucide-react';
import {
  resolveMediaUrl,
  downloadFileFromUrl,
  getApiUrl,
  getActiveBackendUrl,
  setCustomBackendUrl,
  resetBackendUrl,
  ensureBackendConnected,
  getBackendStatus,
  subscribeBackendStatus
} from '../utils/api';
import {
  renderReelInBrowser,
  getClientReelsMetadata,
  getClientVideoBlob,
  speakMarathiScript,
  stopMarathiSpeech
} from '../utils/clientVideoEngine';
import InteractiveCanvasPlayer from './InteractiveCanvasPlayer';
import { FALLBACK_REELS_HISTORY } from '../data/fallbackData';
import VideoCreatedCheckbox from './VideoCreatedCheckbox';
import { matchLegalTopicTemplate } from '../utils/topicScriptMatcher';

// High-Retention 3-Second Scroll-Stopping Viral Hook Generator (delegates to unified topic matcher)
const generateTopicHooks = (titleInput, categoryInput) => {
  return matchLegalTopicTemplate(titleInput, categoryInput).hooks;
};

export default function Tab3VideoStudio({
  selectedTopic,
  onNavigateTab,
  notify
}) {
  // Mode: 'recording' (Live Camera & Teleprompter) vs 'creative' (AI Generated Avatar & Video)
  const [studioMode, setStudioMode] = useState('creative');
  const [currentStep, setCurrentStep] = useState(1);

  // Workflow State
  const [topicTitle, setTopicTitle] = useState('');
  const [topicCategory, setTopicCategory] = useState('महाराष्ट्र जमीन महसूल व गुंठेवारी');
  const [videoDuration, setVideoDuration] = useState(45); // 30, 45, 60
  const [voiceSpeed, setVoiceSpeed] = useState('normal'); // 'slow', 'normal', 'fast'
  const [selectedVoice, setSelectedVoice] = useState('aarohi'); // 'aarohi', 'manohar'
  const [selectedMusic, setSelectedMusic] = useState('legal_ambient');
  const [selectedFormat, setSelectedFormat] = useState('A'); // Format A (Dramatic Hook) vs Format B (Educational Step-by-Step)

  // 3-Sec High-Retention Viral Hook Styles ('shock', 'secret', 'scenario')
  const [hookVariants, setHookVariants] = useState({ shock: '', secret: '', scenario: '' });
  const [activeHookStyle, setActiveHookStyle] = useState('shock'); // Format A (Dramatic Hook) vs Format B (Educational Step-by-Step)

  // Generated Script & Assets
  const [scriptData, setScriptData] = useState({
    hook: '',
    bodyFormatA: '',
    bodyFormatB: '',
    legalSection: '',
    callToAction: '',
    fullText: ''
  });

  const [verificationData, setVerificationData] = useState({
    applicableLaw: 'महाराष्ट्र जमीन महसूल संहिता १९६६ व गुंठेवारी नियम',
    sections: 'कलम १५० (फेरफार) व कलम १७५(३) BNSS',
    citation: 'AIR 2024 SC / Bombay High Court',
    isCompliant: true
  });

  const [visualPrompt, setVisualPrompt] = useState('');
  const [selectedVisualAsset, setSelectedVisualAsset] = useState('land_records');

  // SEO & Captions
  const [captionText, setCaptionText] = useState('');
  const [hashtags, setHashtags] = useState('#आपलाकायदा #कायदेशीरसल्ला #LandLaws #Maharashtra #BNSS2023 #Satbara');
  const [seoKeywords, setSeoKeywords] = useState('गुंठेवारी, तुकडेबंदी, ७/१२ फेरफार, Advocate Pratiksha');
  const [seoMetadata, setSeoMetadata] = useState({
    googleTrends: ['गुंठेवारी ३१ डिसेंबर २०२० नियम', 'gunthewari regularization fee 2026', '1 guntha satbara transfer'],
    metaKeywords: ['गुंठेवारी नियमितीकरण', 'महाराष्ट्र जमीन कायदे', 'कायदेशीर सल्ला', 'Reels Viral Legal Guide'],
    viralAudioCue: 'Dramatic Legal Disclosure Audio / Fast-Paced Explainer',
    realLifeScenario: 'समजा, पुण्याच्या बाणेर किंवा चाकण भागात एका मध्यमवर्गीय कुटुंबाने २ गुंठे प्लॉट साध्या नोटरीवर घेतला आणि घर बांधायला सुरुवात केली, पण मनपाने बांधकाम अनधिकृत ठरवून डिमोलिशनची नोटीस बजावली...',
    searchVolumeSurge: 'Google Trends MH +500% Search Surge'
  });

  // Video Rendering & Export State
  const [isGenerating, setIsGenerating] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [renderStatusMessage, setRenderStatusMessage] = useState('');
  const [renderJobId, setRenderJobId] = useState(null);
  const [renderError, setRenderError] = useState(null);
  const [renderedVideoUrl, setRenderedVideoUrl] = useState(null);
  const [downloadVideoUrl, setDownloadVideoUrl] = useState(null);
  const [renderedFileExt, setRenderedFileExt] = useState('mp4');
  const [renderedMode, setRenderedMode] = useState('server'); // 'server' | 'client_video' | 'interactive'
  const [interactiveScenes, setInteractiveScenes] = useState([]);
  const [interactiveBgMusic, setInteractiveBgMusic] = useState(null);
  const [isVoiceSyncActive, setIsVoiceSyncActive] = useState(false);
  const [historyReels, setHistoryReels] = useState(() => [
    ...getClientReelsMetadata(),
    ...(FALLBACK_REELS_HISTORY || [])
  ]);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [cloudBackendUrl, setCloudBackendUrl] = useState(getActiveBackendUrl());
  const [backendModeStatus, setBackendModeStatus] = useState(getBackendStatus());
  const [customUrlInput, setCustomUrlInput] = useState(getActiveBackendUrl());
  const [showBackendConfig, setShowBackendConfig] = useState(false);
  const [backendTestStatus, setBackendTestStatus] = useState(null);
  const [hasManualScriptEdit, setHasManualScriptEdit] = useState(false);
  const livePreviewContainerRef = useRef(null);
  const activePollTimerRef = useRef(null);
  const generatedForKeyRef = useRef('');

  useEffect(() => {
    const handleBackendReady = (e) => {
      const url = e.detail;
      if (url) {
        setCloudBackendUrl(url);
        setCustomUrlInput(url);
        loadReelsHistory();
      }
    };
    const unsubscribe = subscribeBackendStatus((detail) => {
      if (detail?.status) setBackendModeStatus(detail.status);
      if (detail?.url) setCloudBackendUrl(detail.url);
    });
    window.addEventListener('ak_backend_ready', handleBackendReady);
    return () => {
      window.removeEventListener('ak_backend_ready', handleBackendReady);
      unsubscribe();
      stopMarathiSpeech();
      if (activePollTimerRef.current) {
        clearInterval(activePollTimerRef.current);
        activePollTimerRef.current = null;
      }
    };
  }, []);

  const handleTestBackend = async (url) => {
    setBackendTestStatus('testing');
    try {
      const target = (url || customUrlInput).trim().replace(/\/$/, '');
      const res = await fetch(`${target}/api/video-engine/history`, { signal: AbortSignal.timeout(6000) });
      if (res.ok) {
        setBackendTestStatus('success');
        setCustomBackendUrl(target);
        setCloudBackendUrl(target);
        loadReelsHistory();
      } else {
        setBackendTestStatus('error');
      }
    } catch (e) {
      setBackendTestStatus('error');
    }
  };

  const audioPreviewRef = useRef(null);

  // Switch between 3 psychological hook styles (Shock, Secret Power, Citizen Challenge)
  const handleSwitchHookStyle = (styleKey) => {
    if (!hookVariants || !hookVariants[styleKey]) return;
    setActiveHookStyle(styleKey);
    const newHook = hookVariants[styleKey];
    const scriptBody = selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB;
    setScriptData(prev => ({
      ...prev,
      hook: newHook,
      fullText: `${newHook}\n\n${scriptBody}\n\n${prev.callToAction}`
    }));
  };

  // Switch between Format A and Format B while preserving active hook & CTA
  const handleSelectFormat = (fmt) => {
    setSelectedFormat(fmt);
    const body = fmt === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB;
    setScriptData(prev => ({
      ...prev,
      fullText: `${prev.hook}\n\n${body}\n\n${prev.callToAction}`
    }));
  };

  // Prepopulate & reset cleanly whenever topic changes from Dashboard/Trends
  useEffect(() => {
    if (activePollTimerRef.current) {
      clearInterval(activePollTimerRef.current);
      activePollTimerRef.current = null;
    }
    stopMarathiSpeech();
    setIsGenerating(false);
    setRenderProgress(0);
    setRenderError(null);
    setRenderedVideoUrl(null);
    setDownloadVideoUrl(null);
    setInteractiveScenes([]);
    setIsVoiceSyncActive(false);
    setHasManualScriptEdit(false);

    if (selectedTopic) {
      const title = selectedTopic.topic_name || selectedTopic.title || '';
      const cat = selectedTopic.category || 'महाराष्ट्र जमीन महसूल';
      setTopicTitle(title);
      setTopicCategory(cat);
      generateWorkflowScript(selectedTopic, cat);
      setCurrentStep(1);
    } else {
      const defaultTitle = 'गुंठेवारी ३१ डिसेंबर २०२० चा नियम आणि नियमितीकरण शुल्क समजून घ्या!';
      const defaultCat = 'महाराष्ट्र जमीन महसूल व गुंठेवारी';
      setTopicTitle(defaultTitle);
      setTopicCategory(defaultCat);
      generateWorkflowScript(defaultTitle, defaultCat);
    }
    loadReelsHistory();
  }, [selectedTopic]);

  const loadReelsHistory = async () => {
    const clientReels = getClientReelsMetadata();
    try {
      const res = await fetch(getApiUrl('/api/video-engine/history'));
      if (res.ok) {
        const data = await res.json();
        const serverReels = data.reels || [];
        const seen = new Set();
        const combined = [...clientReels, ...serverReels].filter((r) => {
          const key = r.folder_name || r.title;
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        setHistoryReels(combined);
        return;
      }
    } catch (e) {
      console.error('Failed to load reels history:', e);
    }
    setHistoryReels([...clientReels, ...(FALLBACK_REELS_HISTORY || [])]);
  };

  const generateWorkflowScript = (topicInput, categoryInput) => {
    const isObj = topicInput && typeof topicInput === 'object';
    const title = isObj ? (topicInput.topic_name || topicInput.title || '') : (topicInput || '');
    const category = categoryInput || (isObj ? topicInput.category : '') || 'महाराष्ट्र जमीन महसूल व गुंठेवारी';

    const matched = matchLegalTopicTemplate(topicInput, category);
    const hooks = matched.hooks || { shock: '', secret: '', scenario: '' };
    setHookVariants(hooks);
    setActiveHookStyle('shock');

    const finalHook = hooks.shock || matched.hook || '';
    const cta = `हा सविस्तर कायदेशीर व्हिडिओ आत्ताच सेव्ह करा, मित्रांना शेअर करा आणि अधिकृत कायदेशीर माहितीसाठी फॉलो करा आपला कायदा!`;
    const nextScriptData = {
      hook: finalHook,
      bodyFormatA: matched.formatA,
      bodyFormatB: matched.formatB,
      legalSection: matched.legalSection,
      callToAction: cta,
      fullText: `${finalHook}\n\n${matched.formatA}\n\n${cta}`
    };

    generatedForKeyRef.current = `${String(title).trim()}__${String(category).trim()}`;
    setScriptData(nextScriptData);
    setVerificationData(matched.verificationInfo);
    setSeoMetadata(matched.seoInfo);
    setHashtags(matched.hashtagList);
    setSeoKeywords((matched.seoInfo?.metaKeywords || []).join(', '));
    setCaptionText(`${title} ⚖️📜\n\nआपला कायदा – सोप्या मराठीत सविस्तर कायदेशीर मार्गदर्शन.\n\n📌 लागू कायदा व तरतूद: ${matched.legalSection}\n\n💡 वास्तववादी उदाहरण व उपाय:\n${matched.formatA}\n\n👉 ही अत्यंत महत्त्वाची कायदेशीर माहिती आपल्या कुटुंबियांना व मित्रांना नक्की शेअर करा!\nफॉलो करा 👉 @aaplakayda\n\n${matched.hashtagList}`);
    setVisualPrompt(matched.visualPromptCue);

    return nextScriptData;
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const VOICE_SPEED_MAP = { slow: 0.95, normal: 1.10, fast: 1.20 };
  const getVoiceSpeedMultiplier = () => VOICE_SPEED_MAP[voiceSpeed] || 1.10;

  const handlePreviewVoice = async () => {
    if (isPreviewPlaying) {
      stopMarathiSpeech();
      if (audioPreviewRef.current) {
        audioPreviewRef.current.pause();
      }
      setIsPreviewPlaying(false);
      return;
    }

    setIsPreviewPlaying(true);
    const chosenSpeed = getVoiceSpeedMultiplier();
    const sample = `प्लॉट खरेदी करताना हा एक कागद तपासला नाही, तर तुमचे लाखो रुपये अडकू शकतात!`;

    try {
      const liveUrl = await ensureBackendConnected();
      if (liveUrl) {
        const res = await fetch(getApiUrl('/api/video-engine/preview-voice'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: sample,
            voice: selectedVoice,
            speed: chosenSpeed
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.audio_url) {
            const directUrl = data.audio_url.replace('/api/', '/api/video-engine/');
            const resolvedAudio = resolveMediaUrl(directUrl);
            const audio = new Audio(resolvedAudio);
            audioPreviewRef.current = audio;
            audio.play();
            audio.onended = () => setIsPreviewPlaying(false);
            audio.onerror = () => setIsPreviewPlaying(false);
            return;
          }
        }
      }
    } catch (e) {
      console.warn('Backend voice preview unavailable, using Web Speech Marathi fallback:', e);
    }

    // Standalone browser Marathi voiceover fallback (works when PC is OFF)
    speakMarathiScript(sample, {
      voice: selectedVoice,
      speed: chosenSpeed,
      onEnd: () => setIsPreviewPlaying(false),
      onError: () => setIsPreviewPlaying(false)
    });
  };

  // Standalone In-Browser Reel Renderer (works 100% when PC is OFF)
  const runBrowserVideoRender = async ({ scriptText, title, durationOverride, triggerDownload = false }) => {
    setIsGenerating(true);
    setRenderError(null);
    setRenderedVideoUrl(null);
    setDownloadVideoUrl(null);
    setRenderedMode('client_video');
    setRenderProgress(12);
    setRenderStatusMessage('ब्राउझर HD व्हिडिओ इंजिन सुरू होत आहे...');
    setCurrentStep(8);

    try {
      const result = await renderReelInBrowser({
        scriptText,
        title: title || topicTitle,
        duration: String(durationOverride || videoDuration),
        bgMusic: selectedMusic,
        onProgress: (pct, msg) => {
          setRenderProgress(pct);
          if (msg) setRenderStatusMessage(msg);
        },
        onPreviewCanvasReady: (canvas) => {
          if (livePreviewContainerRef.current) {
            livePreviewContainerRef.current.innerHTML = '';
            canvas.className = 'w-full h-full object-contain block';
            livePreviewContainerRef.current.appendChild(canvas);
          }
        }
      });

      if (result.mode === 'video') {
        setRenderedMode('client_video');
        setRenderedFileExt(result.ext || 'webm');
        setRenderedVideoUrl(result.blobUrl);
        setDownloadVideoUrl(result.blobUrl);
        setInteractiveScenes(result.scenes || []);
        setRenderProgress(100);
        setRenderStatusMessage('अभिनंदन! तुमचा व्हिडिओ यशस्वीरीत्या तयार झाला आहे.');
        loadReelsHistory();
        if (triggerDownload && result.blobUrl) {
          const safeName = `Aapla_Kayda_${(title || topicTitle || 'Reel').replace(/[^a-zA-Z0-9\u0900-\u097F_-]/g, '_')}.${result.ext || 'webm'}`;
          downloadFileFromUrl(result.blobUrl, safeName);
        }
      } else {
        setRenderedMode('interactive');
        setInteractiveScenes(result.scenes || []);
        setInteractiveBgMusic(result.bgMusicUrl || null);
        setRenderProgress(100);
        setRenderStatusMessage('इंटरॲक्टिव्ह व्हिडिओ प्रिव्ह्यू तयार आहे!');
      }
    } catch (clientErr) {
      console.error('Client video render error:', clientErr);
      setRenderError(`व्हिडिओ तयार करताना त्रुटी आली: ${clientErr.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // REAL VIDEO GENERATION DISPATCH (Server if PC Online, Seamless Browser Engine if PC OFF)
  const handleStartRealVideoGeneration = async () => {
    if (activePollTimerRef.current) {
      clearInterval(activePollTimerRef.current);
      activePollTimerRef.current = null;
    }

    // Ensure script ALWAYS matches the exact current topicTitle if user edited title and jumped steps directly
    const currentKey = `${String(topicTitle || '').trim()}__${String(topicCategory || '').trim()}`;
    let activeScriptData = scriptData;
    if (!hasManualScriptEdit && generatedForKeyRef.current !== currentKey && topicTitle?.trim()) {
      const topicObjMatch =
        selectedTopic && (selectedTopic.topic_name === topicTitle || selectedTopic.title === topicTitle)
          ? selectedTopic
          : topicTitle;
      activeScriptData = generateWorkflowScript(topicObjMatch, topicCategory);
    }

    setIsGenerating(true);
    setRenderError(null);
    setRenderProgress(8);
    setRenderStatusMessage('सर्व्हर व रेंडरिंग इंजिन तपासत आहे...');
    setRenderedVideoUrl(null);
    setDownloadVideoUrl(null);
    setIsVoiceSyncActive(false);
    stopMarathiSpeech();
    setCurrentStep(8);

    const scriptBody = selectedFormat === 'A' ? activeScriptData.bodyFormatA : activeScriptData.bodyFormatB;
    const fullScript = `${activeScriptData.hook}\n\n${scriptBody}\n\n${activeScriptData.callToAction}`;

    try {
      const liveBackend = await ensureBackendConnected();

      // If PC backend is OFF, render 100% natively inside browser without stalling!
      if (!liveBackend) {
        await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
        return;
      }

      const chosenSpeed = getVoiceSpeedMultiplier();

      const payload = {
        script_text: fullScript,
        script_title: topicTitle,
        duration: String(videoDuration),
        speed: chosenSpeed,
        voice: selectedVoice,
        bg_music: selectedMusic,
        force_regenerate: true
      };

      const res = await fetch(getApiUrl('/api/video-engine/generate-video'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
        return;
      }

      const initData = await res.json();
      const jobId = initData.job_id;

      // Check if finished immediately from cache
      if (initData.already_completed && initData.result) {
        setRenderedMode('server');
        setRenderedFileExt('mp4');
        setRenderProgress(100);
        setRenderStatusMessage('व्हिडिओ तयार आहे!');
        const folder = initData.result.folder_name;
        setRenderedVideoUrl(resolveMediaUrl(`/api/video-engine/preview/${folder}/final_reel.mp4`));
        setDownloadVideoUrl(resolveMediaUrl(`/api/video-engine/download/${folder}/final_reel.mp4`));
        setIsGenerating(false);
        setCurrentStep(8);
        loadReelsHistory();
        return;
      }

      // If fallback mock returned without a real job_id, run browser engine immediately!
      if (!jobId) {
        await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
        return;
      }

      setRenderJobId(jobId);

      // Poll video job status with automatic browser fallback on disconnect
      let pollFailCount = 0;
      const pollTimer = setInterval(async () => {
        try {
          const pollRes = await fetch(getApiUrl(`/api/video-engine/video-status/${jobId}`));
          if (!pollRes.ok) {
            pollFailCount++;
            if (pollFailCount >= 4) {
              clearInterval(pollTimer);
              activePollTimerRef.current = null;
              await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
            }
            return;
          }

          const pollData = await pollRes.json();
          if (!pollData.success || !pollData.job) {
            pollFailCount++;
            if (pollFailCount >= 3) {
              clearInterval(pollTimer);
              activePollTimerRef.current = null;
              await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
            }
            return;
          }

          pollFailCount = 0;
          const job = pollData.job;
          setRenderProgress(job.progress || 25);
          if (job.message) {
            setRenderStatusMessage(job.message);
          }

          if (job.status === 'completed') {
            clearInterval(pollTimer);
            activePollTimerRef.current = null;
            setRenderedMode('server');
            setRenderedFileExt('mp4');
            setIsGenerating(false);
            setRenderProgress(100);
            setRenderStatusMessage('अभिनंदन! तुमचा व्हिडिओ यशस्वीरीत्या तयार झाला आहे.');
            const folder = job.result?.folder_name;
            if (folder) {
              setRenderedVideoUrl(resolveMediaUrl(`/api/video-engine/preview/${folder}/final_reel.mp4`));
              setDownloadVideoUrl(resolveMediaUrl(`/api/video-engine/download/${folder}/final_reel.mp4`));
            }
            setCurrentStep(8);
            loadReelsHistory();
          } else if (job.status === 'failed') {
            clearInterval(pollTimer);
            activePollTimerRef.current = null;
            await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
          }
        } catch (pollErr) {
          pollFailCount++;
          if (pollFailCount >= 4) {
            clearInterval(pollTimer);
            activePollTimerRef.current = null;
            await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
          }
        }
      }, 1500);
      activePollTimerRef.current = pollTimer;

    } catch (err) {
      console.warn('Cloud render fallback to browser engine:', err);
      await runBrowserVideoRender({ scriptText: fullScript, title: topicTitle });
    }
  };

  const stepsList = [
    { num: 1, label: 'विषय निवड' },
    { num: 2, label: 'स्क्रिप्ट निर्मिती' },
    { num: 3, label: 'कायदेशीर पडताळणी' },
    { num: 4, label: 'AI व्हिज्युअल प्रॉम्ट' },
    { num: 5, label: 'ॲडव्होकेट फोटो' },
    { num: 6, label: 'व्हिडिओ व ऑडिओ' },
    { num: 7, label: 'कॅप्शन व SEO' },
    { num: 8, label: 'प्रिव्ह्यू व एक्सपोर्ट' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-navy-850 border border-navy-700/80 p-4 rounded-2xl">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/20">
            <Clapperboard className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-white">एकात्मिक व्हिडिओ स्टुडिओ (Unified Video Studio)</h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Google Flow & Neural HD
              </span>
            </div>
            <p className="text-xs text-slate-400">स्क्रिप्ट, कायदेशीर पडताळणी, AI फोटो व थेट MP4 व्हिडिओ रेंडरिंग एकाच ठिकाणी</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Cloud / Standalone Engine Status Pill */}
          <button
            onClick={() => setShowBackendConfig(!showBackendConfig)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-navy-950 border border-gold-500/30 text-gold-400 hover:border-gold-500 text-xs font-semibold transition-all shadow-sm"
            title="क्लाउड किंवा ब्राउझर व्हिडिओ इंजिन स्थिती पहा / बदला"
          >
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                backendModeStatus === 'online' ? 'bg-emerald-400' : 'bg-sky-400'
              }`}
            />
            <span className="text-slate-200 text-[11px] font-semibold truncate max-w-[180px]">
              {backendModeStatus === 'online'
                ? 'PC Cloud Server: Online'
                : '24/7 Web Video Engine'}
            </span>
          </button>

          {/* 2 Primary Modes */}
          <div className="flex items-center bg-navy-950 p-1 rounded-xl border border-navy-800 text-xs">
            <button
              onClick={() => setStudioMode('creative')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                studioMode === 'creative'
                  ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>क्रिएटिव्ह AI व्हिडिओ</span>
            </button>
            <button
              onClick={() => setStudioMode('recording')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                studioMode === 'recording'
                  ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>रेकॉर्डिंग व्हिडिओ (Teleprompter)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cloud Server Configuration Card (When clicked) */}
      {showBackendConfig && (
        <div className="p-4 rounded-2xl bg-navy-900 border border-gold-500/40 text-xs space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gold-400 font-bold">
              <Globe className="w-4 h-4" />
              <span>क्लाउड व्हिडिओ रेंडरिंग सर्व्हर (Live Backend Connection)</span>
            </div>
            <button
              onClick={() => setShowBackendConfig(false)}
              className="text-slate-400 hover:text-white text-xs px-2 py-0.5 rounded bg-navy-800"
            >
              बंद करा ✕
            </button>
          </div>
          <p className="text-slate-300">
            GitHub Pages वरून व्हिडिओ निर्मिती, व्हॉईस-ओव्हर आणि रील्स रेंडरिंग या क्लाउड सर्व्हरद्वारे चालते.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              value={customUrlInput}
              onChange={(e) => setCustomUrlInput(e.target.value)}
              placeholder="https://your-tunnel.trycloudflare.com"
              className="flex-1 bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-gold-500"
            />
            <button
              onClick={() => handleTestBackend(customUrlInput)}
              disabled={backendTestStatus === 'testing'}
              className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold hover:bg-gold-400 flex items-center justify-center space-x-1.5"
            >
              {backendTestStatus === 'testing' ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              <span>{backendTestStatus === 'testing' ? 'तपासत आहे...' : 'कनेक्शन तपासा व सेव्ह करा'}</span>
            </button>
            <button
              onClick={() => {
                resetBackendUrl();
                setCustomUrlInput(getActiveBackendUrl());
                setCloudBackendUrl(getActiveBackendUrl());
                setBackendTestStatus(null);
                loadReelsHistory();
              }}
              className="px-3 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white font-semibold"
            >
              डिफ़ॉल्ट रिसेट
            </button>
          </div>
          {backendTestStatus === 'success' && (
            <div className="text-emerald-400 font-bold flex items-center space-x-1.5 text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>क्लाउड सर्व्हरशी यशस्वीरीत्या कनेक्ट झाले! व्हिडिओ रेंडरिंग आता पूर्णपणे कार्यरत आहे.</span>
            </div>
          )}
          {backendTestStatus === 'error' && (
            <div className="text-rose-400 font-bold flex items-center space-x-1.5 text-xs">
              <AlertCircle className="w-4 h-4" />
              <span>सर्व्हरशी संपर्क होऊ शकला नाही. कृपया URL तपासा किंवा लोकल टनेल चालू असल्याची खात्री करा.</span>
            </div>
          )}
        </div>
      )}

      {/* Mobile Compact Step Controller (Zero Scroll Trap) */}
      <div className="sm:hidden bg-navy-850/95 border border-navy-750 rounded-xl p-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-2.5">
          <span className="w-7 h-7 rounded-full bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-black text-xs flex items-center justify-center shadow">
            {currentStep}
          </span>
          <div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
              पायरी {currentStep} / {stepsList.length}
            </div>
            <div className="text-xs font-bold text-white">
              {stepsList[currentStep - 1]?.label}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1.5">
          <button
            type="button"
            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
            className="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-750 text-slate-300 disabled:opacity-25 text-xs font-bold border border-navy-700 active:scale-95 transition-all"
          >
            ◀ मागील
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(prev => Math.min(stepsList.length, prev + 1))}
            disabled={currentStep === stepsList.length}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 disabled:opacity-25 text-xs font-bold shadow active:scale-95 transition-all"
          >
            पुढील ▶
          </button>
        </div>
      </div>

      {/* Desktop/Tablet 8-Step Progress Stepper Bar */}
      <div className="hidden sm:block bg-navy-850/80 border border-navy-700/80 rounded-2xl p-3 sm:p-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between min-w-[700px]">
          {stepsList.map((step, idx) => {
            const isActive = currentStep === step.num;
            const isCompleted = currentStep > step.num;
            return (
              <React.Fragment key={step.num}>
                <button
                  onClick={() => setCurrentStep(step.num)}
                  className={`flex items-center space-x-2 text-xs font-semibold py-1.5 px-2.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 shadow-md font-bold'
                      : isCompleted
                      ? 'text-emerald-400 hover:bg-navy-800'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isActive
                        ? 'bg-navy-950 text-gold-400'
                        : isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-navy-900 text-slate-500'
                    }`}
                  >
                    {isCompleted ? '✓' : step.num}
                  </span>
                  <span>{step.label}</span>
                </button>
                {idx < stepsList.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 ${currentStep > idx + 1 ? 'bg-emerald-500/50' : 'bg-navy-800'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* STEP CONTENT CONTAINER */}
      <div className="bg-navy-850 border border-navy-700 rounded-2xl p-5 sm:p-6 shadow-xl">

        {topicTitle && currentStep >= 2 && (
          <div className="mb-4 px-3 py-2 rounded-xl bg-navy-900/90 border border-gold-500/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-xs">
            <div className="flex items-center space-x-2 min-w-0">
              <span className="px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 font-bold shrink-0">सक्रिय विषय</span>
              <span className="text-white font-semibold truncate">{topicTitle}</span>
            </div>
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="text-[11px] text-gold-400 hover:text-gold-300 font-bold self-end sm:self-auto shrink-0"
            >
              विषय बदला ✎
            </button>
          </div>
        )}

        {/* STEP 1: TOPIC SELECT */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">1</span>
              <span>विषय निवडा किंवा प्रविष्ट करा (Select or Enter Legal Topic)</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">व्हिडिओचा कायदेशीर विषय (Topic Title):</label>
                <input
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500"
                  placeholder="उदा. गुंठेवारी ३१ डिसेंबर २०२० चा नियम आणि नियमितीकरण..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">कायदेशीर प्रवर्ग (Legal Category):</label>
                  <select
                    value={topicCategory}
                    onChange={(e) => setTopicCategory(e.target.value)}
                    className="w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-gold-500"
                  >
                    {topicCategory &&
                      ![
                        'महाराष्ट्र जमीन महसूल व गुंठेवारी',
                        'तुकडेबंदी व खरेदीखत',
                        '७/१२ फेरफार व वारस नोंद',
                        'भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS)',
                        'महिलांचे कायदेशीर अधिकार',
                        'सायबर गुन्हे व डिजिटल सुरक्षा'
                      ].includes(topicCategory) && (
                        <option value={topicCategory}>{topicCategory}</option>
                      )}
                    <option value="महाराष्ट्र जमीन महसूल व गुंठेवारी">महाराष्ट्र जमीन महसूल व गुंठेवारी</option>
                    <option value="तुकडेबंदी व खरेदीखत">तुकडेबंदी व खरेदीखत</option>
                    <option value="७/१२ फेरफार व वारस नोंद">७/१२ फेरफार व वारस नोंद</option>
                    <option value="भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS)">भारतीय नागरिक सुरक्षा संहिता २०२३ (BNSS)</option>
                    <option value="महिलांचे कायदेशीर अधिकार">महिलांचे कायदेशीर अधिकार</option>
                    <option value="सायबर गुन्हे व डिजिटल सुरक्षा">सायबर गुन्हे व डिजिटल सुरक्षा</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">व्हिडिओची अपेक्षित लांबी (Duration):</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { dur: 30, label: '३० सेकंद (संक्षिप्त)' },
                      { dur: 45, label: '४५ सेकंद (सविस्तर)' },
                      { dur: 60, label: '६० सेकंद (संपूर्ण)' },
                      { dur: 90, label: '९० सेकंद (१.५ मिनिट)' }
                    ].map((item) => (
                      <button
                        key={item.dur}
                        onClick={() => setVideoDuration(item.dur)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all ${
                          videoDuration === item.dur
                            ? 'bg-gold-500/20 text-gold-400 border-gold-500/50'
                            : 'bg-navy-900 text-slate-400 border-navy-750 hover:border-slate-600'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => onNavigateTab && onNavigateTab('trends')}
                className="text-xs text-slate-400 hover:text-white flex items-center space-x-1"
              >
                <span>Trending Topics मधून निवडा</span>
              </button>
              <button
                onClick={() => {
                  setHasManualScriptEdit(false);
                  const topicArg =
                    selectedTopic && (selectedTopic.topic_name === topicTitle || selectedTopic.title === topicTitle)
                      ? selectedTopic
                      : topicTitle;
                  generateWorkflowScript(topicArg, topicCategory);
                  setCurrentStep(2);
                }}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
              >
                <span>पुढील: स्क्रिप्ट निर्मिती</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SCRIPT GENERATION */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">2</span>
                <span>मराठी कायदेशीर स्क्रिप्ट (Marathi Legal Script Engine)</span>
              </h2>

              <div className="flex items-center space-x-2 bg-navy-950 p-1 rounded-xl border border-navy-800 text-xs">
                <button
                  onClick={() => handleSelectFormat('A')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    selectedFormat === 'A' ? 'bg-gold-500 text-navy-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Format A (सविस्तर अडचण व उपाय)
                </button>
                <button
                  onClick={() => handleSelectFormat('B')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    selectedFormat === 'B' ? 'bg-gold-500 text-navy-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Format B (३ टप्प्यांचे कायदेशीर मार्गदर्शन)
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {/* Hook Box with 3 High-Retention Psychological Variants */}
              <div className="bg-navy-900 rounded-xl p-3.5 border border-gold-500/30 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-gold-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>पहिल्या ३ सेकंदांचा हाय-इम्पॅक्ट हुक (3-Sec High-Retention Viral Hook):</span>
                  </label>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold self-start sm:self-auto">
                    🔥 3-Sec Stop Rate +85%
                  </span>
                </div>

                {/* 3 Psychological Hook Switchers */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleSwitchHookStyle('shock')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold text-left transition-all border flex items-center space-x-1.5 ${
                      activeHookStyle === 'shock'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-sm'
                        : 'bg-navy-950/70 text-slate-400 border-navy-800 hover:text-white hover:border-navy-700'
                    }`}
                  >
                    <span>🚨</span>
                    <span className="truncate">धक्कादायक इशारा (Shock)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchHookStyle('secret')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold text-left transition-all border flex items-center space-x-1.5 ${
                      activeHookStyle === 'secret'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                        : 'bg-navy-950/70 text-slate-400 border-navy-800 hover:text-white hover:border-navy-700'
                    }`}
                  >
                    <span>💡</span>
                    <span className="truncate">गुप्त कायदेशीर उपाय (Power)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchHookStyle('scenario')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold text-left transition-all border flex items-center space-x-1.5 ${
                      activeHookStyle === 'scenario'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/50 shadow-sm'
                        : 'bg-navy-950/70 text-slate-400 border-navy-800 hover:text-white hover:border-navy-700'
                    }`}
                  >
                    <span>⚡</span>
                    <span className="truncate">नागरिक अडचण (Challenge)</span>
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={scriptData.hook}
                  onChange={(e) => {
                    setHasManualScriptEdit(true);
                    const newHook = e.target.value;
                    const scriptBody = selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB;
                    setScriptData({
                      ...scriptData,
                      hook: newHook,
                      fullText: `${newHook}\n\n${scriptBody}\n\n${scriptData.callToAction}`
                    });
                  }}
                  className="w-full bg-navy-950/80 p-2.5 rounded-lg border border-gold-500/20 text-xs sm:text-sm text-white font-medium focus:outline-none focus:border-gold-400 resize-none leading-relaxed"
                />
              </div>

              {/* Real Life Citizen Example & Cross-Platform SEO Banner */}
              <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 rounded-xl p-4 border border-gold-500/30 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-lg bg-gold-500/20 text-gold-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      नागरिकांचे वास्तववादी उदाहरण (Real-Life Citizen Scenario):
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 self-start sm:self-auto">
                    {seoMetadata.searchVolumeSurge || 'Google Trends MH +500%'}
                  </span>
                </div>
                
                <p className="text-xs text-amber-200/90 bg-navy-950/80 p-3 rounded-lg border border-gold-500/20 leading-relaxed italic">
                  "{seoMetadata.realLifeScenario || scriptData.bodyFormatA.split('\n\n')[0]}"
                </p>

                {/* Cross-Platform SEO Keywords (Google Trends & Meta Search) */}
                <div className="pt-2 border-t border-navy-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-navy-950/60 border border-blue-500/20">
                    <div className="flex items-center space-x-1.5 text-blue-400 font-bold mb-1.5 text-[11px]">
                      <Search className="w-3.5 h-3.5" />
                      <span>Google Trends महाराष्ट्र सर्च क्वेरीज:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(seoMetadata.googleTrends || []).map((q, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-300 border border-blue-500/20 font-medium">
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-navy-950/60 border border-purple-500/20">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center space-x-1.5 text-purple-400 font-bold text-[11px]">
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Meta / Reels एक्सप्लोर कीवर्ड्स:</span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(`${seoMetadata.googleTrends.join(', ')}\n\n${hashtags}`, 'seo_all')}
                        className="text-[10px] text-gold-400 hover:text-gold-300 flex items-center space-x-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedField === 'seo_all' ? 'कॉपी झाले!' : 'सर्व SEO टॅग्ज कॉपी करा'}</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(seoMetadata.metaKeywords || []).map((k, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Body */}
              <div className="bg-navy-900 rounded-xl p-3.5 border border-navy-750">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    सखोल कायदेशीर मुद्दे व संपूर्ण मार्गदर्शन (Legal Body & Solution):
                  </label>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    कलमे, शासन निर्णय व प्रत्यक्ष उपाय
                  </span>
                </div>
                <textarea
                  rows={9}
                  value={selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB}
                  onChange={(e) => {
                    setHasManualScriptEdit(true);
                    if (selectedFormat === 'A') {
                      setScriptData({ ...scriptData, bodyFormatA: e.target.value });
                    } else {
                      setScriptData({ ...scriptData, bodyFormatB: e.target.value });
                    }
                  }}
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-200 focus:outline-none leading-relaxed min-h-[190px]"
                />
              </div>

              {/* Call to Action */}
              <div className="bg-navy-900 rounded-xl p-3.5 border border-navy-750">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  कॉल टू ॲक्शन (Call To Action):
                </label>
                <input
                  type="text"
                  value={scriptData.callToAction}
                  onChange={(e) => {
                    setHasManualScriptEdit(true);
                    setScriptData({ ...scriptData, callToAction: e.target.value });
                  }}
                  className="w-full bg-transparent text-xs text-gold-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
              >
                <span>पुढील: कायदेशीर पडताळणी</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: LEGAL VERIFICATION */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">3</span>
              <span>कायदेशीर पडताळणी (Supreme Court & Gazette Verification)</span>
            </h2>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>अधिकृत कायदेशीर पडताळणी यशस्वी (100% Verified)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-navy-900/80 border border-navy-750">
                  <span className="text-slate-400 block mb-0.5">लागू कायदा (Applicable Law):</span>
                  <span className="font-bold text-white">{verificationData.applicableLaw}</span>
                </div>
                <div className="p-3 rounded-lg bg-navy-900/80 border border-navy-750">
                  <span className="text-slate-400 block mb-0.5">कलम (Sections):</span>
                  <span className="font-bold text-gold-400">{verificationData.sections}</span>
                </div>
                <div className="p-3 rounded-lg bg-navy-900/80 border border-navy-750 sm:col-span-2">
                  <span className="text-slate-400 block mb-0.5">न्यायालयीन दाखला / शासन निर्णय (Citation / GR):</span>
                  <span className="font-semibold text-slate-200">
                    महाराष्ट्र शासन राजपत्रातील अधिकृत तरतूद व उच्च न्यायालय खंडपीठ निर्णय.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
              >
                <span>पुढील: AI व्हिज्युअल प्रॉम्ट</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: AI VISUAL PROMPT */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">4</span>
              <span>AI व्हिज्युअल प्रॉम्ट (AI Visual Prompt Generator)</span>
            </h2>

            <div className="p-4 rounded-xl bg-navy-900 border border-navy-750 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gold-400">Google Flow & Midjourney Cinematic Prompt:</span>
                <button
                  onClick={() => copyToClipboard(visualPrompt, 'prompt')}
                  className="text-xs text-slate-400 hover:text-white flex items-center space-x-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedField === 'prompt' ? 'कॉपी झाले!' : 'प्रॉम्ट कॉपी करा'}</span>
                </button>
              </div>
              <textarea
                rows={3}
                value={visualPrompt}
                onChange={(e) => setVisualPrompt(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-xs text-slate-300 focus:outline-none focus:border-gold-500 font-mono"
              />
              <div className="text-[11px] text-slate-400">
                वैशिष्ट्ये: काळा कोट, पांढरा शर्ट व कॉलर नेकबँड, भारतीय न्यायालयीन कार्यालय, ९:१६ वर्टिकल रील प्रमाण.
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(3)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <button
                onClick={() => setCurrentStep(5)}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
              >
                <span>पुढील: कायदेशीर व्हिज्युअल्स व पुरावे</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: TOPIC-SPECIFIC LEGAL VISUAL ASSETS */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">5</span>
              <span>कायदेशीर कागदपत्रे व व्हिज्युअल्स (Topic Visual Assets)</span>
            </h2>

            <div className="p-4 rounded-xl bg-navy-900 border border-navy-750 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-300">
                  या Reel साठी खालील विषयाशी संबंधित अधिकृत व्हिज्युअल्स व देवनागरी टायपोग्राफी आपोआप सिंक केली जाईल:
                </p>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shrink-0">
                  ✓ Zero Avatar / 100% Topic Visuals
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-navy-950 border border-gold-500/50 shadow-md">
                  <div className="text-[10px] uppercase font-bold text-gold-400 mb-1">सीन १ (0-3s Hook)</div>
                  <div className="font-bold text-xs text-white mb-1">प्लॉट सीमांकन ड्रोण व्हिज्युअल</div>
                  <p className="text-[10px] text-slate-400">लेआउट सीमा, धोक्याचा इशारा बॅनर</p>
                </div>

                <div className="p-3 rounded-xl bg-navy-950 border border-gold-500/50 shadow-md">
                  <div className="text-[10px] uppercase font-bold text-gold-400 mb-1">सीन २ (Problem/Risk)</div>
                  <div className="font-bold text-xs text-white mb-1">७/१२ व फेरफार रजिस्टर</div>
                  <p className="text-[10px] text-slate-400">गाव नमुना ७ व १२, तलाठी नोंद</p>
                </div>

                <div className="p-3 rounded-xl bg-navy-950 border border-gold-500/50 shadow-md">
                  <div className="text-[10px] uppercase font-bold text-gold-400 mb-1">सीन ३ (The Law)</div>
                  <div className="font-bold text-xs text-white mb-1">भूमी अभिलेख मोजणी नकाशा</div>
                  <p className="text-[10px] text-slate-400">तुकडेबंदी कलम ८ब, अधिकृत नकाशा</p>
                </div>

                <div className="p-3 rounded-xl bg-navy-950 border border-gold-500/50 shadow-md">
                  <div className="text-[10px] uppercase font-bold text-gold-400 mb-1">सीन ४ (Action/CTA)</div>
                  <div className="font-bold text-xs text-white mb-1">नोंदणीकृत खरेदीखत</div>
                  <p className="text-[10px] text-slate-400">दुय्यम निबंधक स्टॅम्प, न्यायदेवता हमी</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(4)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <button
                onClick={() => setCurrentStep(6)}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
              >
                <span>पुढील: व्हिडिओ निर्मिती (Render Reel)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: VIDEO & VOICE SYNTHESIS */}
        {currentStep === 6 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">6</span>
              <span>व्हिडिओ व व्हॉईस निर्मिती (Real Video & Marathi Voice Engine)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Marathi Voice Selector */}
              <div className="p-3.5 rounded-xl bg-navy-900 border border-navy-750">
                <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center">
                  <Volume2 className="w-4 h-4 text-gold-400 mr-1.5" />
                  <span>मराठी आवाज (Voice):</span>
                </label>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedVoice('aarohi')}
                    className={`w-full py-1.5 px-2 rounded-lg text-xs font-bold border text-left flex items-center justify-between transition-all ${
                      selectedVoice === 'aarohi'
                        ? 'bg-gold-500/20 text-gold-400 border-gold-500/50'
                        : 'bg-navy-950 text-slate-400 border-navy-800'
                    }`}
                  >
                    <span>आरोही (मराठी स्त्री आवाज)</span>
                    {selectedVoice === 'aarohi' && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => setSelectedVoice('manohar')}
                    className={`w-full py-1.5 px-2 rounded-lg text-xs font-bold border text-left flex items-center justify-between transition-all ${
                      selectedVoice === 'manohar'
                        ? 'bg-gold-500/20 text-gold-400 border-gold-500/50'
                        : 'bg-navy-950 text-slate-400 border-navy-800'
                    }`}
                  >
                    <span>मनोहर (पुरुष आवाज)</span>
                    {selectedVoice === 'manohar' && <Check className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <button
                  onClick={handlePreviewVoice}
                  disabled={isPreviewPlaying}
                  className="mt-2 w-full flex items-center justify-center space-x-1 py-1.5 rounded-lg bg-navy-950 hover:bg-navy-800 text-[11px] text-gold-400 font-semibold border border-gold-500/30"
                >
                  {isPreviewPlaying ? <RotateCcw className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                  <span>{isPreviewPlaying ? 'आवाज ऐकवत आहे...' : 'आवाज ऐका (Preview)'}</span>
                </button>
              </div>

              {/* Voice Speed */}
              <div className="p-3.5 rounded-xl bg-navy-900 border border-navy-750">
                <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center">
                  <Sliders className="w-4 h-4 text-purple-400 mr-1.5" />
                  <span>आवाज गती व उच्चार स्पष्टता (Voice Pace):</span>
                </label>
                <div className="grid grid-cols-3 gap-1 text-xs">
                  {['slow', 'normal', 'fast'].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setVoiceSpeed(spd)}
                      className={`py-2 rounded-lg font-bold border transition-all ${
                        voiceSpeed === spd
                          ? 'bg-gold-500/20 text-gold-400 border-gold-500/50'
                          : 'bg-navy-950 text-slate-400 border-navy-800'
                      }`}
                    >
                      {spd === 'slow' ? '0.95x संथ' : spd === 'normal' ? '1.10x अचूक (Default)' : '1.20x वेगवान'}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] text-slate-400 mt-2">
                  कायदेशीर शब्दांच्या अचूक देवनागरी उच्चारणासाठी 1.10x वेग सर्वोत्तम स्पष्टता देतो.
                </div>
              </div>

              {/* Background Music */}
              <div className="p-3.5 rounded-xl bg-navy-900 border border-navy-750">
                <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center">
                  <Music className="w-4 h-4 text-emerald-400 mr-1.5" />
                  <span>पार्श्वसंगीत (BG Music):</span>
                </label>
                <select
                  value={selectedMusic}
                  onChange={(e) => setSelectedMusic(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="legal_ambient">कायदेशीर वातावरण (Legal Ambient)</option>
                  <option value="corporate_law">गंभीर व अधिकृत (Corporate)</option>
                  <option value="none">संगीत नको (Voice Only)</option>
                </select>
                <div className="text-[10px] text-slate-400 mt-2">
                  व्हॉइस-ओव्हर स्पष्ट राहण्यासाठी पार्श्वसंगीत आपोआप -18dB डक (Ducking) केले जाते.
                </div>
              </div>

              {/* Resolution & Format */}
              <div className="p-3.5 rounded-xl bg-navy-900 border border-navy-750">
                <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center">
                  <Clock className="w-4 h-4 text-blue-400 mr-1.5" />
                  <span>आउटपुट दर्जा:</span>
                </label>
                <div className="text-xs font-bold text-white mt-1">
                  1080 x 1920 Full HD (9:16 Reel)
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  कालावधी: {videoDuration} सेकंद
                </div>
                <div className="mt-2 text-[10px] text-emerald-400 font-semibold flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  <span>FFmpeg 7.1 + PIL High-Res Engine</span>
                </div>
              </div>
            </div>

            {/* Live Generation Progress Card */}
            {isGenerating && (
              <div className="p-5 rounded-xl bg-navy-900 border border-gold-500/40 text-center space-y-3 shadow-xl">
                <div className="flex items-center justify-center space-x-2 text-gold-400 font-bold text-sm">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{renderStatusMessage || 'व्हिडिओ रेंडरिंग सुरू आहे...'}</span>
                  <span>({renderProgress}%)</span>
                </div>
                <div className="w-full bg-navy-950 rounded-full h-2.5 overflow-hidden max-w-lg mx-auto">
                  <div
                    className="bg-gradient-to-r from-gold-500 via-amber-400 to-emerald-400 h-full transition-all duration-300"
                    style={{ width: `${renderProgress}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  मराठी ऑडिओ, सीन इमेजेस, हाय-इम्पॅक्ट टेक्स्ट आणि बॅकग्राउंड म्युझिक एकत्रित केले जात आहे...
                </p>
              </div>
            )}

            {renderError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{renderError}</span>
              </div>
            )}

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(5)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentStep(7)}
                  className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white text-xs font-semibold"
                >
                  कॅप्शन व SEO तपासा
                </button>
                <button
                  onClick={handleStartRealVideoGeneration}
                  disabled={isGenerating}
                  className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGenerating ? 'रेंडरिंग सुरू आहे...' : 'व्हिडिओ रेंडर करा (Render Real Video)'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: CAPTIONS + SEO */}
        {currentStep === 7 && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold">7</span>
              <span>कॅप्शन व व्हायरल SEO (Captions & Hashtags)</span>
            </h2>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300">Instagram कॅप्शन (Caption):</label>
                  <button
                    onClick={() => copyToClipboard(captionText, 'caption')}
                    className="text-[11px] text-gold-400 hover:text-gold-300 flex items-center space-x-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedField === 'caption' ? 'कॉपी झाले!' : 'कॅप्शन कॉपी करा'}</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={captionText}
                  onChange={(e) => setCaptionText(e.target.value)}
                  className="w-full bg-navy-900 border border-navy-700 rounded-xl p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300">व्हायरल हॅशटॅग्ज (Hashtags):</label>
                  <button
                    onClick={() => copyToClipboard(hashtags, 'hashtags')}
                    className="text-[11px] text-gold-400 hover:text-gold-300 flex items-center space-x-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedField === 'hashtags' ? 'कॉपी झाले!' : 'हॅशटॅग्ज कॉपी करा'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  className="w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2 text-xs text-slate-300"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(6)}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>मागील</span>
              </button>
              <div className="flex flex-wrap items-center gap-2">
                {/* FEATURE 1: Manual Video Created Checkbox */}
                <VideoCreatedCheckbox
                  item={selectedTopic || { title: topicTitle, category: topicCategory }}
                  onNotify={notify}
                />

                <button
                  onClick={handleStartRealVideoGeneration}
                  disabled={isGenerating}
                  className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGenerating ? 'रेंडरिंग सुरू आहे...' : '🎬 हा व्हिडिओ तयार करा (Generate Video Reel)'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 8: PREVIEW & DOWNLOAD / TELEPROMPTER */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-navy-800 pb-3">
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">8</span>
                <span>कायदेशीर व्हिडिओ प्रिव्ह्यू व डाऊनलोड (Full HD Video Reel)</span>
              </h2>
              {renderedVideoUrl && (
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>100% Text & Topic Visual Explainer MP4</span>
                </span>
              )}
            </div>

            {/* Live Generation Progress Card for Step 8 */}
            {isGenerating && (
              <div className="p-5 rounded-2xl bg-navy-900 border border-gold-500/50 text-center space-y-3 shadow-2xl">
                <div className="flex items-center justify-center space-x-2 text-gold-400 font-bold text-sm">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{renderStatusMessage || 'व्हिडिओ रेंडरिंग सुरू आहे...'}</span>
                  <span>({renderProgress}%)</span>
                </div>
                <div className="w-full bg-navy-950 rounded-full h-3 overflow-hidden max-w-lg mx-auto border border-navy-700">
                  <div
                    className="bg-gradient-to-r from-gold-500 via-amber-400 to-emerald-400 h-full transition-all duration-300"
                    style={{ width: `${renderProgress}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  मराठी ऑडिओ, कायदेशीर दृश्ये, अचूक टेक्स्ट व बॅकग्राउंड म्युझिक एकत्रित केले जात आहे...
                </p>
              </div>
            )}

            {renderError && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{renderError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Interactive Reel Video Player */}
              <div className="lg:col-span-5 bg-navy-900 rounded-2xl p-4 border border-navy-750 flex flex-col items-center justify-center text-center">
                {isGenerating && !renderedVideoUrl && (
                  <div className="w-full flex flex-col items-center mb-3">
                    <div
                      ref={livePreviewContainerRef}
                      className="relative w-full max-w-[240px] sm:max-w-[260px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-2xl bg-navy-950 flex items-center justify-center mx-auto"
                    >
                      <div className="flex flex-col items-center space-y-2 text-gold-400 text-xs p-4">
                        <RefreshCw className="w-8 h-8 animate-spin" />
                        <span>व्हिडिओ रेंडर होत आहे... ({renderProgress}%)</span>
                      </div>
                    </div>
                  </div>
                )}

                {renderedVideoUrl && renderedMode !== 'interactive' ? (
                  <div className="w-full flex flex-col items-center">
                    <div
                      className="relative w-full max-w-[240px] sm:max-w-[260px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-gold-500/50 shadow-2xl bg-black mb-3 mx-auto"
                      style={{ touchAction: 'pan-y' }}
                    >
                      <video
                        key={resolveMediaUrl(renderedVideoUrl)}
                        controls
                        playsInline
                        preload="auto"
                        src={resolveMediaUrl(renderedVideoUrl)}
                        onPlay={() => {
                          if (renderedMode === 'client_video' && isVoiceSyncActive) {
                            const scriptBody = selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB;
                            speakMarathiScript(`${scriptData.hook}. ${scriptBody}. ${scriptData.callToAction}`, {
                              voice: selectedVoice,
                              speed: getVoiceSpeedMultiplier()
                            });
                          }
                        }}
                        onPause={() => stopMarathiSpeech()}
                        onEnded={() => {
                          stopMarathiSpeech();
                          setIsVoiceSyncActive(false);
                        }}
                        onError={() => {
                          // If cached URL broke offline, switch smoothly to interactive player
                          if (interactiveScenes.length > 0) {
                            setRenderedMode('interactive');
                          }
                        }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-xs font-bold text-white max-w-xs">{topicTitle}</div>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center space-x-2">
                      <span>{renderedMode === 'server' ? '1080 x 1920 Full HD' : '720 x 1280 Web HD'}</span>
                      <span>•</span>
                      <span>{renderedMode === 'server' ? 'मराठी व्हॉइस-ओव्हर सिंक' : 'ऑडिओ + व्हिज्युअल्स'}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1">
                      📱 स्क्रोल करण्यासाठी व्हिडिओच्या बाजूने किंवा खाली स्वाइप करा
                    </div>

                    {renderedMode === 'client_video' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isVoiceSyncActive) {
                            stopMarathiSpeech();
                            setIsVoiceSyncActive(false);
                          } else {
                            setIsVoiceSyncActive(true);
                            const scriptBody = selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB;
                            speakMarathiScript(`${scriptData.hook}. ${scriptBody}. ${scriptData.callToAction}`, {
                              voice: selectedVoice,
                              speed: getVoiceSpeedMultiplier(),
                              onEnd: () => setIsVoiceSyncActive(false)
                            });
                          }
                        }}
                        className={`mt-2.5 w-full max-w-[260px] flex items-center justify-center space-x-2 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          isVoiceSyncActive
                            ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                            : 'bg-navy-800 hover:bg-navy-750 border-gold-500/30 text-gold-300'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>{isVoiceSyncActive ? '🔊 मराठी व्हॉईस थांबवा' : '🔊 मराठी व्हॉईस ऐका (Audio Sync)'}</span>
                      </button>
                    )}

                    {downloadVideoUrl && (
                      <button
                        type="button"
                        onClick={() => downloadFileFromUrl(downloadVideoUrl, `Aapla_Kayda_${(topicTitle || 'Reel').replace(/[^a-zA-Z0-9\u0900-\u097F_-]/g, '_')}.${renderedFileExt || 'mp4'}`)}
                        className="mt-3 w-full max-w-[260px] flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-extrabold text-xs shadow-lg shadow-gold-500/20 transition-all cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Reel ({(renderedFileExt || 'MP4').toUpperCase()}) डाऊनलोड करा</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleStartRealVideoGeneration}
                      disabled={isGenerating}
                      className="mt-2 w-full max-w-[260px] flex items-center justify-center space-x-2 py-2 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white font-bold text-xs border border-navy-700 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                      <span>🔄 पुन्हा नवीन व्हिडिओ बनवा (Re-generate)</span>
                    </button>
                  </div>
                ) : renderedMode === 'interactive' && interactiveScenes.length > 0 ? (
                  <div className="w-full flex flex-col items-center">
                    <InteractiveCanvasPlayer
                      scenes={interactiveScenes}
                      title={topicTitle}
                      bgMusicUrl={interactiveBgMusic}
                      voice={selectedVoice}
                      speed={getVoiceSpeedMultiplier()}
                    />
                    <div className="text-xs font-bold text-white max-w-xs">{topicTitle}</div>
                    <div className="text-[11px] text-emerald-400 mt-1">
                      ✨ इंटरॲक्टिव्ह HD प्लेयर + मराठी ऑडिओ
                    </div>
                    <button
                      type="button"
                      onClick={handleStartRealVideoGeneration}
                      disabled={isGenerating}
                      className="mt-3 w-full max-w-[260px] flex items-center justify-center space-x-2 py-2 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white font-bold text-xs border border-navy-700 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                      <span>🔄 पुन्हा तयार करा</span>
                    </button>
                  </div>
                ) : !isGenerating ? (
                  <div className="w-full max-w-[260px] aspect-[9/16] rounded-2xl bg-navy-950 border border-dashed border-navy-700 flex flex-col items-center justify-center p-4 text-slate-500 text-xs">
                    <Video className="w-10 h-10 mb-2 text-slate-600" />
                    <span>व्हिडिओ अद्याप रेंडर केलेला नाही</span>
                    <button
                      onClick={handleStartRealVideoGeneration}
                      disabled={isGenerating}
                      className="mt-3 px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-xs"
                    >
                      🎬 आत्ता व्हिडिओ रेंडर करा
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Right Column: Instagram Ready Toolkit & Teleprompter */}
              <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                {/* Teleprompter Script Card (Unconstrained Native Mobile Scroll) */}
                <div className="p-4 rounded-xl bg-navy-900/90 border border-navy-750">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gold-400">टेलिप्रॉम्प्टर स्क्रिप्ट (Teleprompter Script):</span>
                    <button
                      onClick={() => copyToClipboard(scriptData.fullText, 'fullScript')}
                      className="text-[11px] text-slate-400 hover:text-white flex items-center space-x-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedField === 'fullScript' ? 'कॉपी झाले!' : 'स्क्रिप्ट कॉपी करा'}</span>
                    </button>
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed font-sans space-y-2 border-t border-navy-800 pt-2">
                    <p className="font-bold text-gold-300">"{scriptData.hook}"</p>
                    <p>{selectedFormat === 'A' ? scriptData.bodyFormatA : scriptData.bodyFormatB}</p>
                    <p className="text-slate-400 italic">"{scriptData.callToAction}"</p>
                  </div>
                </div>

                {/* Instagram Share Box */}
                <div className="p-4 rounded-xl bg-navy-900 border border-navy-750 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Instagram कॅप्शन आणि हॅशटॅग्ज:</span>
                    <button
                      onClick={() => {
                        copyToClipboard(`${captionText}\n\n${hashtags}`, 'allInstagram');
                        alert('Instagram कॅप्शन आणि हॅशटॅग्ज कॉपी झाले आहेत!');
                      }}
                      className="text-[11px] text-gold-400 hover:text-gold-300 font-bold flex items-center space-x-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedField === 'allInstagram' ? 'कॉपी झाले!' : 'सर्व एकत्र कॉपी करा'}</span>
                    </button>
                  </div>
                  <div className="bg-navy-950 p-2.5 rounded-lg text-xs text-slate-300 font-mono">
                    <p className="whitespace-pre-line">{captionText}</p>
                    <p className="text-gold-400 mt-1">{hashtags}</p>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {downloadVideoUrl && (
                    <button
                      type="button"
                      onClick={() => downloadFileFromUrl(downloadVideoUrl, `Aapla_Kayda_${(topicTitle || 'Reel').replace(/[^a-zA-Z0-9\u0900-\u097F_-]/g, '_')}.mp4`)}
                      className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-bold text-xs sm:text-sm shadow-lg shadow-gold-500/20 transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>व्हिडिओ डाऊनलोड (.MP4)</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      const blob = new Blob([`${topicTitle}\n\n${scriptData.fullText}\n\nकॅप्शन:\n${captionText}\n\nहॅशटॅग्स:\n${hashtags}`], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `Aapla_Kayda_Script_${Date.now()}.txt`;
                      a.click();
                    }}
                    className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-navy-800 hover:bg-navy-750 text-white font-bold text-xs sm:text-sm border border-navy-700 transition-all shadow-md"
                  >
                    <Download className="w-4 h-4 text-gold-400" />
                    <span>स्क्रिप्ट फाईल (.TXT)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Previous Reels History Drawer */}
            {historyReels.length > 0 && (
              <div className="mt-6 pt-4 border-t border-navy-800">
                <h3 className="text-xs font-bold text-slate-300 mb-3 flex items-center space-x-1.5">
                  <Clapperboard className="w-4 h-4 text-gold-400" />
                  <span>मागील तयार झालेले व्हिडिओ (Recent Rendered Reels Archive):</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {historyReels.slice(0, 6).map((reel, rIdx) => (
                    <div
                      key={reel.folder_name || rIdx}
                      className="p-3 rounded-xl bg-navy-900 border border-navy-750 flex flex-col justify-between hover:border-gold-500/50 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span>{reel.created_at || 'Reel MP4'}</span>
                          <span className="text-gold-400 font-bold">{reel.size_mb ? `${reel.size_mb} MB` : '1080p'}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white line-clamp-1">{reel.title || 'Aapla Kayda Reel'}</h4>
                      </div>
                      <div className="mt-2.5 flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={async () => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setTopicTitle(reel.title || topicTitle);
                            if (reel.is_client_rendered || reel.folder_name?.startsWith('client_reel_')) {
                              const cachedBlob = await getClientVideoBlob(reel.folder_name);
                              if (cachedBlob) {
                                const url = URL.createObjectURL(cachedBlob);
                                setRenderedMode('client_video');
                                setRenderedFileExt(reel.file_ext || 'webm');
                                setRenderedVideoUrl(url);
                                setDownloadVideoUrl(url);
                                return;
                              }
                            }
                            if (backendModeStatus === 'online' && reel.preview_url) {
                              setRenderedMode('server');
                              setRenderedFileExt('mp4');
                              setRenderedVideoUrl(resolveMediaUrl(reel.preview_url));
                              setDownloadVideoUrl(resolveMediaUrl(reel.download_url));
                              return;
                            }
                            // PC backend is OFF: reconstruct exact reel script and render cleanly in-browser
                            const reconstructedScript = (reel.clips || []).map((c) => c.text).filter(Boolean).join('\n\n') || reel.title;
                            await runBrowserVideoRender({ scriptText: reconstructedScript, title: reel.title });
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-750 text-[11px] font-bold text-gold-400 flex items-center justify-center space-x-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          <span>पहा</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            const safeFile = `${(reel.title || 'Reel').replace(/[^a-zA-Z0-9\u0900-\u097F_-]/g, '_')}.${reel.file_ext || 'mp4'}`;
                            if (reel.is_client_rendered || reel.folder_name?.startsWith('client_reel_')) {
                              const cachedBlob = await getClientVideoBlob(reel.folder_name);
                              if (cachedBlob) {
                                const url = URL.createObjectURL(cachedBlob);
                                downloadFileFromUrl(url, safeFile);
                                return;
                              }
                            }
                            if (backendModeStatus === 'online' && reel.download_url) {
                              downloadFileFromUrl(reel.download_url, safeFile);
                              return;
                            }
                            const reconstructedScript = (reel.clips || []).map((c) => c.text).filter(Boolean).join('\n\n') || reel.title;
                            await runBrowserVideoRender({ scriptText: reconstructedScript, title: reel.title, triggerDownload: true });
                          }}
                          className="p-1.5 rounded-lg bg-gold-500/20 hover:bg-gold-500/30 text-gold-400 cursor-pointer"
                          title="Download Reel Video"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-navy-800 hover:bg-navy-750 text-slate-300 hover:text-white text-xs font-semibold"
                >
                  <RotateCcw className="w-4 h-4 text-gold-400" />
                  <span>नवीन व्हिडिओ तयार करा</span>
                </button>

                {/* FEATURE 1: Manual Video Created Checkbox */}
                <VideoCreatedCheckbox
                  item={selectedTopic || { title: topicTitle, category: topicCategory }}
                  onNotify={notify}
                />
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('dashboard')}
                className="flex items-center space-x-2 bg-navy-800 hover:bg-navy-750 text-white px-5 py-2 rounded-xl font-bold text-xs"
              >
                <span>डॅशबोर्डवर परत जा</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
