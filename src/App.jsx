import React, { useEffect, useRef, useState } from 'react';
import TimerDisplay from './components/TimerDisplay';
import ModeSelector from './components/ModeSelector';
import Controls from './components/Controls';
import Settings from './components/Settings';
import { getModeMinutes, formatMMSS } from './Helpers.js';

const DEFAULTS = { focus: 25, short: 5, long: 15, longEvery: 4 };

export default function App() {
  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem('pm-settings')) || {}) };
    } catch {
      return DEFAULTS;
    }
  });
  const [mode, setMode] = useState('focus');

  // 🔹 Cycle reset on refresh 
  const [cycle, setCycle] = useState(0);

  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(() => settings.focus * 60);
  const intervalRef = useRef(null);

  // 🔹 AudioContext setup
  const audioCtxRef = useRef(null);
  useEffect(() => {
    const initAudio = () => {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
    };
    window.addEventListener("click", initAudio, { once: true });
    return () => window.removeEventListener("click", initAudio);
  }, []);

  // Persistence effects (settings only)
  useEffect(() => localStorage.setItem('pm-settings', JSON.stringify(settings)), [settings]);

  // Timer logic
  useEffect(() => {
    if (!isRunning) return;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  // Sync seconds with mode changes
  useEffect(() => {
    if (!isRunning) {
      setSeconds(getModeMinutes(mode, settings) * 60);
    }
  }, [mode, settings.focus, settings.short, settings.long]);

  // Notifications permission
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }
  }, []);

  const onComplete = () => {
    beep();
    notify(
      mode === 'focus' ? 'Focus done!' : 'Break over!',
      mode === 'focus' ? 'Time for a break.' : 'Back to focus.'
    );

    if (mode === 'focus') {
      const nextCycle = cycle + 1;
      const useLong = nextCycle % settings.longEvery === 0;
      setCycle(nextCycle);
      const nextMode = useLong ? 'long' : 'short';
      setMode(nextMode);
      setSeconds(getModeMinutes(nextMode, settings) * 60);
      setIsRunning(true);
    } else {
      setMode('focus');
      setSeconds(settings.focus * 60);
      setIsRunning(true);
    }
  };

  const startPause = () => setIsRunning(r => !r);
  const reset = () => {
    setIsRunning(false);
    setSeconds(getModeMinutes(mode, settings) * 60);
  };
  const skip = () => {
    setIsRunning(false);
    onComplete();
  };

  const notify = (title, body) => {
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body });
      }
      const old = document.title;
      document.title = title + ' • Pomodoro';
      setTimeout(() => (document.title = old), 2000);
    } catch {}
  };

  // 🔔 Bell-like beep
  const beep = () => {
    try {
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();

      // Oscillator 1 (main bell tone)
      const o1 = ctx.createOscillator();
      const g1 = ctx.createGain();

      // Oscillator 2 (harmonic overtone)
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();

      // Frequencies like a bell chord
      o1.frequency.value = 880;   // base tone
      o2.frequency.value = 1320;  // overtone

      // Fade out like a ringing bell
      g1.gain.setValueAtTime(0.4, ctx.currentTime);
      g1.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.0);

      g2.gain.setValueAtTime(0.2, ctx.currentTime);
      g2.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.0);

      o1.connect(g1);
      g1.connect(ctx.destination);

      o2.connect(g2);
      g2.connect(ctx.destination);

      o1.start();
      o2.start();
      o1.stop(ctx.currentTime + 2.0);
      o2.stop(ctx.currentTime + 2.0);
    } catch {}
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = e => {
      if (e.code === 'Space') {
        e.preventDefault();
        startPause();
      } else if (e.key.toLowerCase() === 'r') {
        reset();
      } else if (e.key.toLowerCase() === 's') {
        skip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, settings]);

  const totalSecs = getModeMinutes(mode, settings) * 60;
  const progress = 1 - seconds / Math.max(1, totalSecs);
  const [mm, ss] = formatMMSS(seconds);

  return (
    <div className="bg-gray-950 min-h-screen text-gray-200 flex items-center justify-center font-sans p-4">
      <div className="bg-gray-900 rounded-lg shadow-xl p-6 w-full max-w-sm">
        <header className="flex justify-between items-baseline mb-3">
          <h1 className="text-3xl font-bold">Pomodoro</h1>
          <small className="text-sm opacity-70">Cycles: {cycle}</small>
        </header>
        <ModeSelector
          mode={mode}
          setMode={setMode}
          setIsRunning={setIsRunning}
          setSeconds={setSeconds}
          settings={settings}
        />
        <TimerDisplay mm={mm} ss={ss} progress={progress} isRunning={isRunning} mode={mode} />
        <Controls isRunning={isRunning} startPause={startPause} reset={reset} skip={skip} />
        <Settings
          settings={settings}
          setSettings={setSettings}
          setSeconds={setSeconds}
          mode={mode}
          reset={reset}
          DEFAULTS={DEFAULTS}
        />
      </div>
    </div>
  );
}
