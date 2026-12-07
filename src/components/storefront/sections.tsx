import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
export function FinderBanner({ locale }: { locale: 'fa'|'en' }) {
 const fa=locale==='fa';
 return (
  <section className={`face-guide section-wrap${fa ? ' is-fa' : ' is-en'}`} aria-labelledby="face-guide-title">
   <div className="face-guide-visual" data-scroll-parallax>
    <Image
     src="/images/editorial/nooreva-face-finder.webp"
     alt={fa ? 'پرترهٔ ادیتوریال با فریم عینک برای راهنمای انتخاب متناسب با فرم چهره' : 'Editorial portrait in NOORÉVA eyewear for the personal frame guide'}
     fill
     sizes="(max-width: 720px) 100vw, (max-width: 1100px) 44vw, 520px"
     quality={78}
     loading="lazy"
    />
    <span className="face-guide-visual-shade" aria-hidden="true" />
    <span className="face-guide-frame" aria-hidden="true" />
    <span className="face-guide-edition" dir="ltr">NOORÉVA / FACE STUDY</span>
    <span className="face-guide-index" dir="ltr"><b>01</b><i />03</span>
   </div>
   <div className="face-guide-content" dir={fa ? 'rtl' : 'ltr'}>
    <span className="face-guide-kicker"><i aria-hidden="true" />{fa ? 'راهنمای انتخاب فریم' : 'YOUR PERSONAL FRAME GUIDE'}</span>
    <h2 id="face-guide-title">{fa ? <>فریم مناسب چهره‌ات<br/><em>را پیدا کن.</em></> : <>Find the frame<br/><em>that feels like you.</em></>}</h2>
    <p>{fa ? 'با یک تجربهٔ کوتاه تحلیل فرم صورت، پیشنهادهایی متناسب با استایل خودت را کشف کن.' : 'Explore a considered selection through a short face-shape styling experience.'}</p>
    <div className="face-guide-details">
     <span>{fa ? 'تحلیل فرم چهره' : 'Face-shape insight'}</span>
     <span>{fa ? 'پیشنهاد شخصی' : 'Personal suggestions'}</span>
     <span>{fa ? 'انتخاب آگاهانه‌تر' : 'A more considered fit'}</span>
    </div>
    <div className="face-guide-action">
     <Link href={`/${locale}/find-your-frame`} className="button button-dark face-guide-cta">
      <span>{fa ? 'شروع تحلیل چهره' : 'Start face analysis'}</span>
      <ArrowUpLeft size={17} aria-hidden="true" />
     </Link>
     <span className="face-guide-foot">{fa ? 'یک تجربه کوتاه · انتخابی نزدیک‌تر به تو' : 'A SHORT JOURNEY · A MORE PERSONAL FIT'}</span>
    </div>
   </div>
  </section>
 );
}

export function JournalTeaser({ locale }: { locale: 'fa'|'en' }) {
 const fa=locale==='fa';
 return (
  <section className="face-guide section-wrap journal-guide" aria-labelledby="journal-guide-title">
   <div className="face-guide-visual" data-scroll-parallax>
    <Image
     src="/images/editorial/nooreva-editorial-charcoal.webp"
     alt={fa ? 'پرترهٔ ادیتوریال نوروا برای معرفی مجلهٔ عینک' : 'NOORÉVA editorial portrait for the eyewear journal'}
     fill
     sizes="(max-width: 720px) 100vw, (max-width: 1100px) 44vw, 520px"
     quality={78}
     loading="lazy"
    />
    <span className="face-guide-visual-shade" aria-hidden="true" />
    <span className="face-guide-frame" aria-hidden="true" />
    <span className="face-guide-edition" dir="ltr">NOORÉVA / THE JOURNAL</span>
    <span className="face-guide-index" dir="ltr"><b>02</b><i />03</span>
   </div>
   <div className="face-guide-content" dir={fa ? 'rtl' : 'ltr'}>
    <span className="face-guide-kicker"><i aria-hidden="true" />{fa ? 'THE JOURNAL / 01' : 'THE NOORÉVA JOURNAL'}</span>
    <h2 id="journal-guide-title">{fa ? <>نگاهی نزدیک‌تر<br/><em>به دنیای عینک.</em></> : <>A closer look<br/><em>at the world of eyewear.</em></>}</h2>
    <p>{fa ? 'روایت‌هایی درباره فرم، متریال، برندها و انتخابی که با شخصیت تو هماهنگ است.' : 'Stories on shape, material, makers and the details that define a personal point of view.'}</p>
    <div className="face-guide-details">
     <span>{fa ? 'فرم و تناسب' : 'Shape & proportion'}</span>
     <span>{fa ? 'متریال و کیفیت' : 'Material & craft'}</span>
     <span>{fa ? 'نگاهی به برندها' : 'The makers behind frames'}</span>
    </div>
    <div className="face-guide-action">
     <Link href={`/${locale}/journal`} className="button button-dark face-guide-cta">
      <span>{fa ? 'خواندن مجله' : 'Read the journal'}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
     </Link>
     <span className="face-guide-foot">{fa ? 'هر نگاه، روایتی دارد' : 'EVERY LOOK HAS A STORY'}</span>
    </div>
   </div>
  </section>
 );
}
