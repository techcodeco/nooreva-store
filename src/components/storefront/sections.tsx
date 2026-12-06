import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types';
import { ProductCard } from './product-card';
export function EditorialIntro({ locale }: { locale: 'fa'|'en' }) {
  const fa = locale === 'fa';
  return <section className="editorial-intro section-wrap"><div className="section-kicker">NOORÉVA / OUR POINT OF VIEW</div><div className="editorial-content"><h2>{fa?<>زیبایی در جزئیات است؛<br/><em>در فرمی که با تو می‌ماند.</em></>:<>Beauty lives in the details.<br/><em>In a frame that feels like you.</em></>}</h2><p>{fa?'هر فریم، ترکیبی از تناسب، متریال و شخصیت است. مجموعه نوروا با نگاهی دقیق به طراحی و کیفیت انتخاب شده تا پیدا کردن عینک مناسب، به تجربه‌ای لذت‌بخش تبدیل شود.':'Every frame is a study in proportion, material and character. Our edit is shaped around considered design and the pleasure of finding what feels right.'}</p><Link href={`/${locale}/journal`} className="text-link">{fa?'روایت نوروا':'The NOORÉVA journal'} <ArrowUpLeft size={16}/></Link></div></section>;
}
export function CategoryTiles({ locale }: { locale: 'fa'|'en' }) {
  const fa=locale==='fa';
  const tiles=[{title:fa?'عینک آفتابی':'Sunglasses',desc:fa?'فرم‌هایی برای نور و حرکت':'Frames made for light',href:`/${locale}/eyewear`,image:'/images/products/nooreva-gold-round.webp',size:'large'},{title:fa?'لنزهای تماسی':'Contact lenses',desc:fa?'رنگ و وضوح در انتخاب تو':'Color and clarity',href:`/${locale}/contact-lenses`,image:'/images/campaign/nooreva-sunlight-editorial.webp',size:''},{title:fa?'اکسسوری و مراقبت':'Accessories & care',desc:fa?'جزئیاتی برای هر روز':'Details for everyday',href:`/${locale}/accessories`,image:'/images/boutique/nooreva-interior.webp',size:''}];
  return <section className="category-section section-wrap"><div className="section-heading"><div><span className="section-kicker">THE COLLECTION</span><h2>{fa?'دنیای نوروا را کشف کن':'Discover the NOORÉVA world'}</h2></div><Link href={`/${locale}/eyewear`} className="text-link">{fa?'مشاهده همه':'View all'} <ArrowUpLeft size={16}/></Link></div><div className="category-tiles">{tiles.map((tile)=> <Link href={tile.href} key={tile.title} className={`category-tile ${tile.size}`}><Image src={tile.image} alt={tile.title} fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="tile-shade"/><div className="category-tile-copy"><span>{tile.desc}</span><h3>{tile.title}</h3><i><ArrowUpLeft size={17}/></i></div></Link>)}</div></section>;
}
export function FeaturedProducts({ locale, products }: { locale: 'fa'|'en'; products: Product[] }) {
  const fa=locale==='fa';
  return <section className="featured-section section-wrap"><div className="section-heading"><div><span className="section-kicker">CURATED FOR YOU</span><h2>{fa?'انتخاب‌های این فصل':'The considered edit'}</h2></div><Link href={`/${locale}/eyewear`} className="text-link">{fa?'تمام محصولات':'All products'} <ArrowUpLeft size={16}/></Link></div><div className="product-grid">{products.slice(0,4).map((product)=><ProductCard key={product.id} product={product} locale={locale}/>)}</div></section>;
}
export function FinderBanner({ locale }: { locale: 'fa'|'en' }) {
 const fa=locale==='fa';
 return (
  <section className={`finder-banner section-wrap${fa ? ' is-fa' : ' is-en'}`} aria-labelledby="finder-banner-title">
   <div className="finder-image">
    <Image
     src="/images/editorial/nooreva-model.webp"
     alt={fa ? 'مدلی با عینک آفتابی مشکی در عکاسی ادیتوریال نوروا' : 'Editorial portrait wearing black NOORÉVA eyewear'}
     fill
     sizes="(max-width: 700px) 100vw, (max-width: 1024px) 100vw, 50vw"
    />
    <span className="finder-image-frame" aria-hidden="true" />
    <span className="finder-image-index" dir="ltr">NOORÉVA / FACE STUDY</span>
    <span className="finder-image-caption">{fa ? 'شناخت فرم چهره · انتخاب شخصی' : 'FACE SHAPE · PERSONAL STYLE'}</span>
   </div>
   <div className="finder-copy">
    <div className="finder-copy-inner">
     <span className="section-kicker" dir="ltr"><i aria-hidden="true" />A FRAME THAT FEELS LIKE YOU</span>
     <h2 id="finder-banner-title">{fa?<>فریم مناسب چهره‌ات<br/><em>را پیدا کن.</em></>:<>Find the frame<br/><em>that feels like you.</em></>}</h2>
     <p>{fa?'با یک تجربه کوتاه تحلیل فرم صورت، پیشنهادهایی متناسب با استایل خودت را کشف کن.':'Explore a considered selection through a face-shape styling experience.'}</p>
     <Link href={`/${locale}/find-your-frame`} className="button button-dark finder-cta">
      <span>{fa?'شروع تحلیل چهره':'Start face analysis'}</span>
      <ArrowUpLeft size={17} aria-hidden="true" />
     </Link>
     <span className="finder-copy-foot">{fa ? 'یک تجربه کوتاه · انتخابی نزدیک‌تر به تو' : 'A SHORT JOURNEY · A MORE PERSONAL FIT'}</span>
    </div>
   </div>
  </section>
 );
}
export function JournalTeaser({ locale }: { locale: 'fa'|'en' }) {
 const fa=locale==='fa';
 return <section className="journal-teaser section-wrap"><div className="journal-teaser-image"><Image src="/images/products/nooreva-black-cat-eye.webp" alt="Eyewear editorial still life" fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="journal-teaser-copy"><span className="section-kicker">THE JOURNAL / 01</span><h2>{fa?<>نگاهی نزدیک‌تر<br/><em>به دنیای عینک.</em></>:<>A closer look<br/><em>at the world of eyewear.</em></>}</h2><p>{fa?'روایت‌هایی درباره فرم، متریال، برندها و انتخابی که با شخصیت تو هماهنگ است.':'Stories on shape, material, makers and the details that define a personal point of view.'}</p><Link href={`/${locale}/journal`} className="text-link">{fa?'خواندن مجله':'Read the journal'} <ArrowUpRight size={16}/></Link></div></section>;
}
