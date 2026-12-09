import { useRef, useState } from 'react';
import { ArrowUpLeft, AudioLines, Check, FileAudio, Link2, Sparkles, Upload, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROCESSING_AVAILABLE, validateFile, validateLink, type ProcessingMode } from '@/lib/mix-input';

export function MixUploader({ compact = false }: { compact?: boolean }) {
  const [source, setSource] = useState<'file' | 'link'>('file');
  const [mode, setMode] = useState<ProcessingMode>('quick');
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectFile = (next: File | undefined) => {
    setNotice(false);
    if (!next) return;
    const invalid = validateFile(next);
    setError(invalid);
    if (!invalid) setFile(next);
  };
  const submit = () => {
    const invalid = source === 'link' ? validateLink(link) : file ? validateFile(file) : 'קודם בוחרים קובץ או מוסיפים קישור.';
    setError(invalid);
    setNotice(!invalid && !PROCESSING_AVAILABLE);
  };

  return (
    <section className="upload-tool" id="create" aria-labelledby="upload-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="upload-title" className="text-2xl font-bold">מה מכניסים למיקס?</h2>
        <span className="mono-label text-muted-foreground" dir="ltr">YOUR NEXT BIG THING</span>
      </div>
      <div className="source-tabs" role="group" aria-label="מקור התוכן">
        <Button variant="ghost" aria-pressed={source === 'file'} className={source === 'file' ? 'source-tab active' : 'source-tab'} onClick={() => { setSource('file'); setError(null); setNotice(false); }}><Upload />קובץ אודיו / וידאו</Button>
        <Button variant="ghost" aria-pressed={source === 'link'} className={source === 'link' ? 'source-tab active' : 'source-tab'} onClick={() => { setSource('link'); setError(null); setNotice(false); }}><Link2 />קישור לסרטון</Button>
      </div>
      {source === 'file' ? (
        <div className={`drop-zone ${dragging ? 'dragging' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files[0]); }}>
          <input ref={inputRef} type="file" className="sr-only" accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.mp4,.mov,.webm" aria-label="בחירת קובץ" onChange={(event) => { selectFile(event.target.files?.[0]); event.target.value = ''; }} />
          {file ? <><div className="upload-icon"><FileAudio /></div><p className="file-name" dir="auto">{file.name}</p><div className="flex items-center justify-center gap-2"><span className="text-xs text-muted-foreground" dir="ltr">{(file.size / 1024 / 1024).toFixed(2)} MB</span><Button variant="ghost" size="sm" onClick={() => inputRef.current?.click()}>החלפה</Button><Button variant="ghost" size="icon" aria-label="הסרת קובץ" title="הסרת קובץ" onClick={() => { setFile(null); setNotice(false); }}><X /></Button></div></> : <><div className="upload-icon"><Upload /></div><Button variant="link" className="upload-prompt" onClick={() => inputRef.current?.click()}>בוחרים קובץ. מתחילים משהו טוב.</Button><p className="text-sm text-muted-foreground">או גוררים אותו לכאן</p><span className="file-formats" dir="ltr">MP3 · WAV · M4A · MP4 · MOV</span></>}
        </div>
      ) : (
        <div className="link-zone"><Link2 className="text-primary" /><label htmlFor="video-link" className="text-sm">הקישור לסרטון שלך</label><input id="video-link" type="url" dir="ltr" maxLength={2048} placeholder="https://…" value={link} onChange={(event) => { setLink(event.target.value); setNotice(false); setError(null); }} className="link-input" /><p className="text-xs text-muted-foreground">YouTube · Instagram · TikTok</p></div>
      )}
      <div className="mode-heading"><span>בוחרים את הווייב</span><span className="mono-label text-muted-foreground" dir="ltr">MAKE IT YOURS</span></div>
      <div className="mode-options" role="group" aria-label="סוג העיבוד">
        <Button variant="ghost" className={`mode-option ${mode === 'quick' ? 'selected' : ''}`} aria-pressed={mode === 'quick'} onClick={() => setMode('quick')}><Zap /><span><strong>עיבוד מהיר</strong><small>פחות רעש. יותר אתה.</small></span>{mode === 'quick' && <Check className="mode-check" />}</Button>
        <Button variant="ghost" className={`mode-option color-mode ${mode === 'color' ? 'selected' : ''}`} aria-pressed={mode === 'color'} onClick={() => setMode('color')}><Sparkles /><span><strong>עיבוד צבע</strong><small>אותו קול. אופי אחר.</small></span>{mode === 'color' && <Check className="mode-check" />}</Button>
      </div>
      {error && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}
      <Button size="lg" className="mix-submit" onClick={submit}><AudioLines />תנו לי MIX<ArrowUpLeft className="submit-arrow" /></Button>
      <p className="service-note">עיבוד קבצים אישיים יהיה זמין לאחר חיבור שירות העיבוד.</p>
      {notice && <div className="service-notice" role="status">התוכן שלך נבחר. שירות העיבוד עדיין לא מחובר, לכן לא נוצרה תוצאה ולא נשלח קובץ. בינתיים אפשר להאזין לדוגמת לפני ואחרי.</div>}
    </section>
  );
}