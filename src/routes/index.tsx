import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, AudioLines, Headphones, MoveUpRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MixPlayer } from '@/components/mix-player';
import { MixUploader } from '@/components/mix-uploader';
import original from '@/assets/original.asset.json';
import processed from '@/assets/processed.asset.json';

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: 'SOUND MIX — התוכן שלך בולט. עכשיו גם הסאונד.' },
    { name: 'description', content: 'האולפן של יוצרי התוכן. השוו לפני ואחרי ובחרו את האופי של הסאונד שלכם ב־SOUND MIX.' },
    { property: 'og:title', content: 'SOUND MIX — תנו לסאונד שלכם מקום בפריים' },
    { property: 'og:description', content: 'אותו קול. אופי אחר. חוויית מיקס ליוצרי תוכן עם השוואת שמע לפני ואחרי.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Index() {
  return (
    <div className="soundmix-app" dir="rtl">
      <header className="site-header">
        <a href="#" className="small-wordmark" aria-label="SOUND MIX — ראש העמוד" dir="ltr"><AudioLines />SOUND<span>MIX</span><span className="logo-period">®</span></a>
        <nav aria-label="ניווט ראשי" className="header-nav"><Button variant="ghost" asChild><a href="#listen">שומעים את ההבדל</a></Button><Button variant="ghost" asChild><a href="#create">המיקס שלכם</a></Button></nav>
        <span className="studio-label"><span className="status-dot" />האולפן של יוצרי התוכן</span>
      </header>
      <main className="main-content">
        <section className="intro" aria-labelledby="brand-title">
          <div className="intro-eyebrow"><span className="eyebrow" dir="ltr">NOT JUST LOUDER. BETTER.</span><span className="edition-label" dir="ltr">VOL. 01 / CREATOR EDITION</span></div>
          <h1 id="brand-title" className="hero-wordmark" dir="ltr"><span className="sound-word">SOUND</span><span className="mix-bridge" aria-hidden="true"><i /><i /><i /><i /><i /></span><span className="mix-word"><span>M</span><span>I</span><span>X</span><Sparkles className="mix-spark" aria-hidden="true" /></span></h1>
          <div className="intro-bottom"><div className="intro-copy"><h2>התוכן שלך בולט.<br className="mobile-break" /> <span>עכשיו גם הסאונד.</span></h2><p>מריל ועד פודקאסט — תן לסאונד שלך מקום בפריים.</p></div><div className="creator-stamp" dir="ltr"><Headphones /><span>NO SOUND GUY.<br /><strong>NO PROBLEM.</strong></span><MoveUpRight /></div></div>
        </section>
        <div className="workspace"><MixUploader /><MixPlayer originalUrl={original.url} mixUrl={processed.url} /></div>
        <section className="closing-line" aria-label="הסאונד שלך"><span className="closing-asterisk" aria-hidden="true">✳</span><p>לא עוד סאונד ברקע.<br /><strong>סאונד שמשאיר חותם.</strong></p><Button asChild variant="ghost" className="closing-cta"><a href="#create">המיקס הבא הוא שלך<ArrowUpLeft /></a></Button><span className="closing-english" dir="ltr">SAME YOU.<br />NEW FREQUENCY.</span></section>
      </main>
      <footer className="site-footer"><span dir="ltr">SOUND MIX © {new Date().getFullYear()}</span><span>נוצר בשביל הקול שלך.</span><AudioLines aria-hidden="true" /></footer>
    </div>
  );
}
