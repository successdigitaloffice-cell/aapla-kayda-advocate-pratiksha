import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { drawReelFrame, speakMarathiScript, stopMarathiSpeech } from '../utils/clientVideoEngine';

/**
 * Interactive 9:16 Canvas Reel Player:
 * - Used if browser doesn't support MediaRecorder video encoding (e.g. restricted iOS in-app WebView)
 * - Plays smooth Ken Burns scenes, kinetic Marathi typography, music & speech narration live!
 */
export default function InteractiveCanvasPlayer({ scenes = [], title = '', bgMusicUrl = null, voice = 'aarohi', speed = 1.05 }) {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const imageCacheRef = useRef({});

  const totalSec = Math.max(8, scenes.reduce((acc, s) => acc + (s.duration || 4), 0));

  useEffect(() => {
    let mounted = true;
    const loadAll = async () => {
      for (const s of scenes) {
        if (!s.visualUrl || imageCacheRef.current[s.visualUrl]) continue;
        await new Promise((res) => {
          const img = new Image();
          img.onload = () => {
            imageCacheRef.current[s.visualUrl] = img;
            res();
          };
          img.onerror = () => res();
          img.src = s.visualUrl;
        });
      }
      if (mounted && canvasRef.current && scenes.length > 0) {
        const ctx = canvasRef.current.getContext('2d');
        drawReelFrame(ctx, 720, 1280, {
          scene: scenes[0],
          sceneIdx: 0,
          totalScenes: scenes.length,
          sceneProgress: 0.15,
          totalProgress: 0.02,
          title,
          image: imageCacheRef.current[scenes[0].visualUrl]
        });
      }
    };
    loadAll();
    return () => {
      mounted = false;
      stopMarathiSpeech();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [scenes, title]);

  useEffect(() => {
    if (!isPlaying || scenes.length === 0) return;

    const startTime = performance.now() - progress * totalSec * 1000;
    const fullText = scenes.map((s) => s.text).join('. ');

    if (!muted) {
      speakMarathiScript(fullText, { voice, speed });
      if (bgMusicUrl && !audioRef.current) {
        const a = new Audio(bgMusicUrl);
        a.loop = true;
        a.volume = 0.22;
        audioRef.current = a;
      }
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    }

    let rafId;
    const renderLoop = () => {
      const elapsedSec = (performance.now() - startTime) / 1000;
      const totalProg = Math.min(1, elapsedSec / totalSec);
      setProgress(totalProg);

      let acc = 0;
      let idx = 0;
      for (let i = 0; i < scenes.length; i++) {
        if (elapsedSec <= acc + scenes[i].duration || i === scenes.length - 1) {
          idx = i;
          break;
        }
        acc += scenes[i].duration;
      }
      const cur = scenes[idx];
      const sceneProg = Math.min(1, Math.max(0, (elapsedSec - acc) / (cur.duration || 4)));

      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        drawReelFrame(ctx, 720, 1280, {
          scene: cur,
          sceneIdx: idx,
          totalScenes: scenes.length,
          sceneProgress: sceneProg,
          totalProgress: totalProg,
          title,
          image: imageCacheRef.current[cur.visualUrl]
        });
      }

      if (totalProg >= 1) {
        setIsPlaying(false);
        setProgress(0);
        if (audioRef.current) audioRef.current.pause();
        stopMarathiSpeech();
        return;
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      if (audioRef.current) audioRef.current.pause();
      stopMarathiSpeech();
    };
  }, [isPlaying, muted]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const resetPlayer = () => {
    setIsPlaying(false);
    setProgress(0);
    stopMarathiSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div
        className="relative w-full max-w-[240px] sm:max-w-[260px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-gold-500/50 shadow-2xl bg-black mb-3 mx-auto"
        style={{ touchAction: 'pan-y' }}
      >
        <canvas ref={canvasRef} width={720} height={1280} className="w-full h-full object-contain block" />
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-black/75 backdrop-blur-sm rounded-xl px-2.5 py-1.5 border border-gold-500/30">
          <button
            type="button"
            onClick={togglePlay}
            className="p-1.5 rounded-lg bg-gold-500 text-navy-950 font-bold"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <div className="flex-1 mx-2 h-1.5 bg-navy-800 rounded-full overflow-hidden">
            <div className="h-full bg-gold-400 transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <button
            type="button"
            onClick={() => setMuted(!muted)}
            className="p-1 text-slate-300 hover:text-gold-400"
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={resetPlayer}
            className="p-1 text-slate-300 hover:text-gold-400 ml-1"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
