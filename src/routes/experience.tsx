import { createFileRoute, Link } from '@tanstack/react-router';
import { AudioLines } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MixPlayer } from '@/components/mix-player';
import { MixUploader } from '@/components/mix-uploader';
import original from '@/assets/original.asset.json';
import processed from '@/assets/processed.asset.json';

export const Route = createFileRoute('/experience')({
  head: () => ({ meta: [
    { title: 'SOUND MIX — שומעים את ההבדל' },
    { name: 'description', content: 'סאונד מקצועי לתוכן שלך, בלי איש סאונד. שומעים לפני ואחרי ומוסיפים סרטון או אודיו.' },
    { property: 'og:title', content: 'SOUND MIX — התוכן שלך בולט. עכשיו גם הסאונד.' },
    { property: 'og:description', content: 'שומעים את ההבדל. ואז מעלים את שלכם.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <div className="experience-app" dir="rtl">
      <header className="experience-header">
        <Link to="/" className="experience-wordmark" aria-label="SOUND MIX — לעמוד הקיים" dir="ltr"><AudioLines /><span>SOUND</span><strong>MIX</strong></Link>
        <Button asChild variant="ghost" className="experience-header-cta"><a href="#your-mix">להתנסות</a></Button>
      </header>

      <main className="experience-main">
        <section className="experience-hero" aria-labelledby="experience-title">
          <p className="experience-kicker"><span className="status-dot" />ליוצרי תוכן ובעלי עסקים</p>
          <h1 id="experience-title">התוכן שלך בולט.<br /><span>עכשיו גם הסאונד.</span></h1>
          <p className="experience-lead">שומעים את ההבדל. ואז מעלים את שלכם.</p>
        </section>

        <MixPlayer originalUrl={original.url} mixUrl={processed.url} compact />

        <section className="experience-create" id="your-mix" aria-label="התנסות עם התוכן שלכם">
          <MixUploader compact />
        </section>
      </main>

      <footer className="experience-footer">
        <span dir="ltr">SOUND MIX © {new Date().getFullYear()}</span>
        <Link to="/" className="back-to-current">לעמוד הקיים</Link>
      </footer>
    </div>
  );
}
