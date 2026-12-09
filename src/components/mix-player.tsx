import { useEffect, useRef, useState } from 'react';
import { ArrowDownLeft, Headphones, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/lib/mix-input';

type Version = 'original' | 'mix';

export function MixPlayer({ originalUrl, mixUrl, compact = false }: { originalUrl: string; mixUrl: string; compact?: boolean }) {
  const original = useRef<HTMLAudioElement>(null);
  const mix = useRef<HTMLAudioElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const [version, setVersion] = useState<Version>('mix');
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => () => { void audioContext.current?.close(); }, []);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    let frame = 0;
    const styles = getComputedStyle(surface);
    const lime = styles.getPropertyValue('--primary').trim();
    const cyan = styles.getPropertyValue('--signal').trim();
    const grid = styles.getPropertyValue('--border').trim();
    const samples = new Uint8Array(256);
    const draw = () => {
      const rect = surface.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      if (surface.width !== Math.round(rect.width * dpr) || surface.height !== Math.round(rect.height * dpr)) {
        surface.width = Math.round(rect.width * dpr);
        surface.height = Math.round(rect.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = grid;
      ctx.lineWidth = 0.5;
      for (let y = 0; y <= h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (let x = 0; x <= w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      if (playing && analyser.current) analyser.current.getByteFrequencyData(samples);
      const count = Math.floor(w / 5);
      for (let i = 0; i < count; i++) {
        const position = i / count;
        const envelope = Math.pow(Math.sin(position * Math.PI), 0.8);
        const idle = (Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.27)) * 0.7 + Math.abs(Math.sin(i * 0.11)) * 0.3);
        const amplitude = playing && analyser.current ? (samples[Math.floor(position * 180)] ?? 0) / 255 : idle;
        const height = Math.max(3, amplitude * envelope * h * 0.82);
        ctx.fillStyle = position < 0.43 ? cyan : lime;
        ctx.shadowColor = position < 0.43 ? cyan : lime;
        ctx.shadowBlur = 5;
        ctx.globalAlpha = version === 'original' && position >= 0.43 ? 0.4 : 0.85;
        ctx.fillRect(i * 5, (h - height) / 2, 2, height);
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [playing, version]);

  const prepareAudio = async () => {
    if (!audioContext.current && original.current && mix.current) {
      const context = new AudioContext();
      const node = context.createAnalyser();
      node.fftSize = 512;
      context.createMediaElementSource(original.current).connect(node);
      context.createMediaElementSource(mix.current).connect(node);
      node.connect(context.destination);
      audioContext.current = context;
      analyser.current = node;
    }
    await audioContext.current?.resume();
  };
  const toggle = async () => {
    const active = version === 'original' ? original.current : mix.current;
    if (!active) return;
    if (playing) { active.pause(); setPlaying(false); return; }
    try {
      await prepareAudio();
      await active.play();
      setError('');
      setPlaying(true);
    } catch { setError('לא הצלחנו להשמיע את הדוגמה. נסו שוב.'); setPlaying(false); }
  };
  const switchVersion = async (next: Version) => {
    if (next === version) return;
    const previous = version === 'original' ? original.current : mix.current;
    const active = next === 'original' ? original.current : mix.current;
    if (!previous || !active) return;
    const position = previous.currentTime;
    previous.pause();
    active.currentTime = position;
    setVersion(next);
    setTime(position);
    if (playing) {
      try { await active.play(); } catch { setPlaying(false); setError('לא הצלחנו להחליף את הדוגמה. נסו שוב.'); }
    }
  };
  const seek = (value: number) => {
    if (original.current) original.current.currentTime = value;
    if (mix.current) mix.current.currentTime = value;
    setTime(value);
  };

  return (
    <section className="demo-section" id="listen" aria-labelledby="demo-title">
      <div className="demo-heading"><span className="eyebrow"><span className="status-dot" />THE SOUND CHECK</span><span className="demo-badge">דוגמת שמע</span></div>
      <h2 id="demo-title">אל תאמינו למילים.<br /><span className="text-primary">תקשיבו להבדל.</span><ArrowDownLeft className="demo-arrow" /></h2>
      <div className="player-shell">
      <div className="comparison-tabs" role="group" aria-label="גרסת השמע">
        <Button variant="ghost" aria-pressed={version === 'original'} onClick={() => void switchVersion('original')} className={version === 'original' ? 'comparison-tab original active' : 'comparison-tab original'}><span>לפני</span><span className="mono-label">RAW</span></Button>
        <Button variant="ghost" aria-pressed={version === 'mix'} onClick={() => void switchVersion('mix')} className={version === 'mix' ? 'comparison-tab processed active' : 'comparison-tab processed'}><span>אחרי</span><span className="mono-label">THE MIX ✦</span></Button>
      </div>
      <div className="waveform-stage" dir="ltr"><div className="wave-label"><span>LESS NOISE</span><span>MORE YOU.</span></div><canvas ref={canvas} aria-label="המחשת גל שמע, מגיבה לצליל בזמן השמעה" /><div className="wave-scale"><span>−∞</span><span>−12</span><span>−6</span><span>0 dB</span></div></div>
      <div className="player-controls" dir="ltr">
        <Button className="play-button" size="icon" onClick={() => void toggle()} aria-label={playing ? 'השהיה' : 'השמעת דוגמה'} title={playing ? 'השהיה' : 'השמעת דוגמה'}>{playing ? <Pause /> : <Play />}</Button>
        <Button variant="ghost" size="icon" onClick={() => seek(0)} aria-label="חזרה להתחלה" title="חזרה להתחלה"><RotateCcw /></Button>
        <span className="player-time" data-testid="playback-time">{formatTime(time)}</span>
        <input type="range" min={0} max={duration || 1} step={0.01} value={Math.min(time, duration || 1)} onChange={(event) => seek(Number(event.target.value))} aria-label="מיקום ההשמעה" className="seek-slider" />
        <span className="player-time text-muted-foreground">{formatTime(duration)}</span>
        <Button variant="ghost" size="icon" onClick={() => setMuted(!muted)} aria-label={muted ? 'ביטול השתקה' : 'השתקה'} title={muted ? 'ביטול השתקה' : 'השתקה'}>{muted ? <VolumeX /> : <Volume2 />}</Button>
      </div>
      </div>
      <div className="demo-caption"><Headphones /><span>אותו קטע. אותה עוצמת האזנה. אופי אחר.</span></div>
      <p className="demo-disclosure">הדגמה בקול שנוצר ב־AI, עם רעש שנוסף ועיבוד לדוגמה. אינה תוצאה של הקובץ שלכם.</p>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <audio ref={original} src={originalUrl} crossOrigin="anonymous" preload="metadata" muted={muted} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => { if (version === 'original') setTime(event.currentTarget.currentTime); }} onEnded={() => setPlaying(false)} />
      <audio ref={mix} src={mixUrl} crossOrigin="anonymous" preload="metadata" muted={muted} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => { if (version === 'mix') setTime(event.currentTarget.currentTime); }} onEnded={() => setPlaying(false)} />
    </section>
  );
}