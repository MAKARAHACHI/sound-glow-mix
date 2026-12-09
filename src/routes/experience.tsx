import type { CSSProperties } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowLeft, ArrowUpLeft, AudioLines, BriefcaseBusiness, Check, Link2, Play, Sparkles, Upload, WandSparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MixPlayer } from '@/components/mix-player';
import { MixUploader } from '@/components/mix-uploader';
import original from '@/assets/original.asset.json';
import processed from '@/assets/processed.asset.json';

export const Route = createFileRoute('/experience')({
  head: () => ({ meta: [
    { title: 'SOUND MIX Experience — הסאונד שמבליט את התוכן שלך' },
    { name: 'description', content: 'גלה איך סאונד נקי, מאוזן ובעל אופי יכול להבליט את התוכן שלך. האזינו ללפני ואחרי ובחרו את הווייב שלכם.' },
    { property: 'og:title', content: 'SOUND MIX — יש לך מה להגיד. שישמעו אותך.' },
    { property: 'og:description', content: 'חוויית סאונד ליוצרים ולבעלי עסקים: שומעים את ההבדל, מבינים את התועלת ובוחרים אופי.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ExperiencePage,
});

const bars = Array.from({ length: 54 }, (_, index) => ({
  id: index,
  height: 12 + Math.abs(Math.sin(index * 0.51) * 66) + Math.abs(Math.cos(index * 0.19) * 22),
  delay: -(index % 13) * 0.11,
}));

function SoundSignature() {
  return (
    <div className="sound-signature" aria-hidden="true" dir="ltr">
      <div className="signature-halo" />
      <div className="signature-orbit orbit-one" />
      <div className="signature-orbit orbit-two" />
      <span className="signature-note note-before">RAW <i /> לפני</span>
      <span className="signature-note note-after">אחרי <i /> MIX</span>
      <div className="signature-bars">
        {bars.map((bar) => <i key={bar.id} style={{ height: `${bar.height}%`, animationDelay: `${bar.delay}s` }} />)}
      </div>
      <div className="signature-core"><span>SOUND</span><strong>MIX</strong><Sparkles /></div>
    </div>
  );
}

function ExperiencePage() {
  return (
    <div className="experience-app" dir="rtl">
      <div className="experience-ambient ambient-one" aria-hidden="true" />
      <div className="experience-ambient ambient-two" aria-hidden="true" />
      <header className="experience-header">
        <Link to="/" className="experience-wordmark" aria-label="SOUND MIX — לעמוד הנוכחי" dir="ltr"><AudioLines /><span>SOUND</span><strong>MIX</strong></Link>
        <span className="experience-header-note"><span className="status-dot" />סאונד שמרגיש כמוך</span>
        <Button asChild variant="ghost" className="experience-header-cta"><a href="#your-mix">רוצים לנסות?<ArrowUpLeft /></a></Button>
      </header>

      <main>
        <section className="experience-hero" aria-labelledby="experience-title">
          <div className="experience-hero-copy">
            <div className="experience-kicker hero-reveal reveal-one"><span className="status-dot" />ליוצרי תוכן ובעלי עסקים<span dir="ltr">VOL. 02</span></div>
            <h1 id="experience-title" className="hero-reveal reveal-two">יש לך מה להגיד.<br /><span>שישמעו אותך.</span></h1>
            <p className="experience-lead hero-reveal reveal-three">הדרך הפשוטה לתת לתוכן שלך סאונד נקי, מאוזן ומלא נוכחות — בלי איש סאונד ובלי להבין באודיו.</p>
            <div className="experience-actions hero-reveal reveal-four">
              <Button asChild size="lg" className="experience-primary-cta"><a href="#experience-demo"><Play />קודם שומעים את ההבדל<ArrowDown /></a></Button>
              <Button asChild variant="link" className="experience-text-link"><a href="#why-sound">רגע, מה זה נותן לי?<ArrowLeft /></a></Button>
            </div>
            <div className="experience-assurances hero-reveal reveal-five"><span><Check />בלי מונחים מקצועיים</span><span><Check />בוחרים אופי בקליק</span></div>
          </div>
          <div className="experience-visual hero-reveal reveal-three"><SoundSignature /><p><span>אותו תוכן.</span> נוכחות חדשה.</p></div>
          <span className="hero-side-note" dir="ltr">YOUR VOICE / ONLY MORE YOU</span>
        </section>

        <section className="experience-benefits" id="why-sound" aria-labelledby="benefits-title">
          <div className="experience-section-heading"><span className="experience-index" dir="ltr">01 / WHY IT MATTERS</span><h2 id="benefits-title">לא צריך להבין בסאונד.<br /><span>צריך להרגיש את ההבדל.</span></h2><p>המיקס לא מחליף את הקול שלך. הוא עוזר לו להגיע ברור, נעים ומדויק יותר.</p></div>
          <div className="benefit-grid">
            <article><span className="benefit-number" dir="ltr">01</span><AudioLines /><h3>פחות רעש. יותר אתה.</h3><p>עיבוד מהיר נועד לצמצם הסחות סביב הדיבור, כדי שהמסר שלך יישאר במרכז.</p></article>
            <article><span className="benefit-number" dir="ltr">02</span><WandSparkles /><h3>נוכחות שמרגישה מקצועית.</h3><p>איזון ונוכחות עוזרים לקול להישמע ברור ונעים — גם מהטלפון של הלקוחות שלך.</p></article>
            <article><span className="benefit-number" dir="ltr">03</span><Sparkles /><h3>אופי שלא נשמע כמו כולם.</h3><p>עיבוד צבע נותן לסאונד אופי משלו, בלי לשנות את מי שאתה או את התוכן שיצרת.</p></article>
          </div>
        </section>

        <section className="experience-demo" id="experience-demo" aria-label="השוואת לפני ואחרי">
          <div className="demo-intro">
            <span className="experience-index" dir="ltr">02 / THE MOMENT OF PROOF</span>
            <p className="demo-intro-large">רגע אחד של האזנה שווה יותר מעמוד שלם של הסברים.</p>
            <div className="listening-instruction"><span><Play /></span><p><strong>איך שומעים?</strong>לוחצים על ההשמעה ועוברים בין ״לפני״ ל״אחרי״ באותה נקודה. ההבדל הוא בעיבוד, לא בעוצמת ההאזנה.</p></div>
          </div>
          <MixPlayer originalUrl={original.url} mixUrl={processed.url} />
        </section>

        <section className="experience-process" aria-labelledby="process-title">
          <div className="process-title-wrap"><span className="experience-index" dir="ltr">03 / ZERO SOUND GUY NEEDED</span><h2 id="process-title">מהתוכן שלך.<br /><span>לסאונד שלך.</span></h2></div>
          <ol className="process-steps">
            <li><span className="step-icon"><Upload /></span><div><small dir="ltr">STEP 01</small><h3>מוסיפים תוכן</h3><p>קובץ וידאו או אודיו, או קישור לסרטון שכבר יצרת.</p></div></li>
            <li><span className="step-icon"><Sparkles /></span><div><small dir="ltr">STEP 02</small><h3>בוחרים ווייב</h3><p>ניקוי ואיזון מהירים, או עיבוד צבע שמוסיף אופי לקול.</p></div></li>
            <li><span className="step-icon"><AudioLines /></span><div><small dir="ltr">STEP 03</small><h3>שומעים לפני שמחליטים</h3><p>ההשוואה בין מקור לתוצאה תופיע כאן כאשר שירות העיבוד יחובר.</p></div></li>
          </ol>
        </section>

        <section className="experience-create" id="your-mix" aria-labelledby="create-title">
          <div className="create-intro"><span className="experience-index" dir="ltr">04 / YOUR TURN</span><h2 id="create-title">התוכן הבא שלך<br />יכול להישמע <span>אחרת.</span></h2><p>בלי להתקין תוכנה. בלי ללמוד עריכה. מתחילים מהתוכן שכבר יש לך.</p><div className="create-audience"><span><BriefcaseBusiness />לבעלי עסקים</span><span><Link2 />ליוצרי תוכן</span></div><p className="create-honesty">בחירת התוכן זמינה כבר עכשיו. עיבוד אישי והורדת תוצאה יופעלו רק לאחר חיבור שירות העיבוד.</p></div>
          <MixUploader />
        </section>

        <section className="experience-closing" aria-label="SOUND MIX"><span className="closing-orbit" aria-hidden="true"><AudioLines /></span><p dir="ltr">DON'T JUST POST IT.</p><h2>תנו לקול שלכם <span>מקום בפריים.</span></h2><Button asChild variant="link"><a href="#experience-demo">שומעים שוב את ההבדל<ArrowUpLeft /></a></Button></section>
      </main>
      <footer className="experience-footer"><Link to="/" className="experience-wordmark" dir="ltr"><AudioLines /><span>SOUND</span><strong>MIX</strong></Link><span>נבנה ליוצרים. מכוון לעסקים. מדבר בקול שלך.</span><Link to="/" className="back-to-current">לעמוד הנוכחי<ArrowLeft /></Link></footer>
    </div>
  );
}
