import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpLeft } from 'lucide-react';
export function HomeHero({ locale }: { locale: 'fa'|'en' }) {
  const fa = locale === 'fa';
  return <section className="hero-section">
    <div className="hero-backdrop"/>
    <div className="hero-copy">
      <span className="eyebrow"><i/> {fa?'فراتر از یک انتخاب؛ تجربه‌ای از دیدن':'BEYOND A CHOICE. AN EXPERIENCE OF SEEING.'}</span>
      <h1>{fa?<>نگاهت را<br/><em>با ظرافت</em> تعریف کن.</>:<>Define your<br/><em>point of view.</em></>}</h1>
      <p>{fa?'مجموعه‌ای منتخب از عینک‌ها و اکسسوری‌های چشم‌نواز؛ در تجربه‌ای به ظرافت یک بوتیک واقعی.':'A considered edit of eyewear and essentials, curated with the feeling of a real boutique.'}</p>
      <div className="hero-actions"><Link href={`/${locale}/explore`} className="button button-dark">{fa?'کشف مجموعه':'Discover the collection'} <ArrowUpLeft size={17}/></Link><Link href={`/${locale}/virtual-store`} className="text-link">{fa?'ورود به بوتیک':'Enter the boutique'}</Link></div>
    </div>
    <div className="hero-scene"><div className="hero-arch arch-one"/><div className="hero-arch arch-two"/><div className="hero-pedestal"><Image src="/images/products/nooreva-studio.webp" alt={fa?'عینک آفتابی منتخب نوروا':'NOORÉVA featured sunglasses'} fill sizes="(max-width: 700px) 58vw, 30vw" priority/></div><div className="hero-caption"><span>01 / THE NEW EDIT</span><span>{fa?'فرم، نور، شخصیت':'FORM · LIGHT · CHARACTER'}</span></div></div>
    <div className="hero-scroll"><span>{fa?'برای ورود اسکرول کنید':'SCROLL TO ENTER'}</span><ArrowDown size={15}/></div>
  </section>;
}
