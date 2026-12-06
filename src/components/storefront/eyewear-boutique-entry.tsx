'use client';

import { useEffect, useRef } from 'react';
import { Handshake, UserRound } from 'lucide-react';

type BoutiqueEntryCategory = 'eyewear' | 'contact-lenses' | 'accessories' | 'brands' | 'stands' | 'journal' | 'service' | 'dashboard';

type ServiceEntranceContent = {
  eyebrow: string;
  title: string;
  welcome: string;
  headline: string;
  description: string;
};

type EyewearBoutiqueEntryProps = {
  locale: 'fa' | 'en';
  category?: BoutiqueEntryCategory;
  serviceContent?: ServiceEntranceContent;
};

function ContactLensRevealArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--contact-lenses"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'سه لنز تماسی شفاف با رنگ‌های طبیعی' : 'Three translucent contact lenses in natural tones'}
    >
      <defs>
        <radialGradient id="contact-lens-hazel" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f4ead6" stopOpacity=".13" />
          <stop offset=".55" stopColor="#c8a878" stopOpacity=".2" />
          <stop offset=".82" stopColor="#a47b4d" stopOpacity=".34" />
          <stop offset=".96" stopColor="#ead7b4" stopOpacity=".58" />
          <stop offset="1" stopColor="#f5e8ce" stopOpacity=".18" />
        </radialGradient>
        <radialGradient id="contact-lens-blue" cx="46%" cy="34%" r="70%">
          <stop offset="0" stopColor="#e6f0ed" stopOpacity=".12" />
          <stop offset=".58" stopColor="#9db9b8" stopOpacity=".2" />
          <stop offset=".86" stopColor="#668c8d" stopOpacity=".4" />
          <stop offset=".97" stopColor="#d9e8e2" stopOpacity=".62" />
          <stop offset="1" stopColor="#dcebe5" stopOpacity=".16" />
        </radialGradient>
        <radialGradient id="contact-lens-gray" cx="44%" cy="32%" r="72%">
          <stop offset="0" stopColor="#f0eee7" stopOpacity=".1" />
          <stop offset=".62" stopColor="#bdc6bf" stopOpacity=".2" />
          <stop offset=".88" stopColor="#87948e" stopOpacity=".36" />
          <stop offset=".97" stopColor="#e5e5d9" stopOpacity=".58" />
          <stop offset="1" stopColor="#eef0e8" stopOpacity=".15" />
        </radialGradient>
        <linearGradient id="contact-lens-rim" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff5df" stopOpacity=".92" />
          <stop offset=".5" stopColor="#d6bc8d" stopOpacity=".64" />
          <stop offset="1" stopColor="#8f7550" stopOpacity=".48" />
        </linearGradient>
        <filter id="contact-lens-shadow" x="-45%" y="-55%" width="190%" height="220%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <filter id="contact-lens-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <g className="contact-lens-orbit" opacity=".8">
        <ellipse cx="360" cy="270" rx="264" ry="150" transform="rotate(-8 360 270)" />
        <path d="M120 328c53 97 161 153 274 137 81-11 149-56 190-124" />
        <circle cx="111" cy="318" r="3" />
        <circle cx="604" cy="347" r="3" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-hazel" transform="translate(208 270) rotate(-22)">
        <ellipse className="contact-lens-shadow" cx="0" cy="16" rx="104" ry="70" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="104" ry="72" fill="url(#contact-lens-hazel)" stroke="url(#contact-lens-rim)" strokeWidth="2.2" />
        <ellipse className="contact-lens-inner-rim" rx="91" ry="61" stroke="#f7ead0" strokeOpacity=".47" strokeWidth="1.2" />
        <path className="contact-lens-highlight" d="M-68-28c28-34 83-42 119-18" />
        <path className="contact-lens-lower-highlight" d="M-56 47c35 17 81 13 111-8" />
        <circle cx="-72" cy="-39" r="3" fill="#fff7e8" fillOpacity=".65" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-blue" transform="translate(368 218) rotate(4)">
        <ellipse className="contact-lens-shadow" cx="0" cy="18" rx="116" ry="80" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="116" ry="80" fill="url(#contact-lens-blue)" stroke="url(#contact-lens-rim)" strokeWidth="2.4" />
        <ellipse className="contact-lens-inner-rim" rx="101" ry="67" stroke="#e9f2ec" strokeOpacity=".52" strokeWidth="1.25" />
        <path className="contact-lens-highlight" d="M-73-37c33-37 92-41 133-14" />
        <path className="contact-lens-lower-highlight" d="M-62 56c41 18 91 10 124-14" />
        <circle cx="-78" cy="-46" r="3.5" fill="#fff" fillOpacity=".72" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-gray" transform="translate(526 292) rotate(23)">
        <ellipse className="contact-lens-shadow" cx="0" cy="16" rx="101" ry="69" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="101" ry="69" fill="url(#contact-lens-gray)" stroke="url(#contact-lens-rim)" strokeWidth="2.1" />
        <ellipse className="contact-lens-inner-rim" rx="88" ry="58" stroke="#eff2e9" strokeOpacity=".47" strokeWidth="1.2" />
        <path className="contact-lens-highlight" d="M-64-31c29-32 81-38 116-15" />
        <path className="contact-lens-lower-highlight" d="M-53 45c35 16 79 11 109-8" />
        <circle cx="-70" cy="-38" r="3" fill="#fff" fillOpacity=".64" />
      </g>

      <g className="contact-lens-light-points">
        <circle cx="360" cy="106" r="4" />
        <circle cx="142" cy="420" r="3" />
        <circle cx="578" cy="430" r="3" />
      </g>
    </svg>
  );
}


function AccessoryRevealArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--accessories"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'جعبه نگهداری لوکس عینک با دستمال تمیزکننده' : 'A premium eyewear case with a lens-cleaning cloth'}
    >
      <defs>
        <linearGradient id="accessory-case-shell" x1="170" y1="280" x2="555" y2="460" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e8ddc8" />
          <stop offset=".42" stopColor="#b6a487" />
          <stop offset=".72" stopColor="#786b58" />
          <stop offset="1" stopColor="#d9c9aa" />
        </linearGradient>
        <linearGradient id="accessory-case-interior" x1="250" y1="165" x2="480" y2="315" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f2e6cd" />
          <stop offset=".55" stopColor="#bdab8d" />
          <stop offset="1" stopColor="#7c705e" />
        </linearGradient>
        <linearGradient id="accessory-case-lid" x1="230" y1="115" x2="490" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0e4cc" />
          <stop offset=".48" stopColor="#c9b896" />
          <stop offset="1" stopColor="#8e8069" />
        </linearGradient>
        <linearGradient id="accessory-brass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff0c9" />
          <stop offset=".5" stopColor="#c6a66f" />
          <stop offset="1" stopColor="#80623d" />
        </linearGradient>
        <linearGradient id="accessory-cloth" x1="500" y1="285" x2="604" y2="386" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4efe4" />
          <stop offset="1" stopColor="#b9b9a9" />
        </linearGradient>
        <filter id="accessory-case-shadow" x="70" y="70" width="610" height="470" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="19" />
        </filter>
        <filter id="accessory-case-glow" x="100" y="60" width="520" height="430" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <ellipse cx="365" cy="430" rx="218" ry="37" fill="#090f0b" fillOpacity=".5" filter="url(#accessory-case-shadow)" />
      <ellipse cx="363" cy="405" rx="230" ry="85" fill="#c9aa73" fillOpacity=".14" filter="url(#accessory-case-glow)" />

      <g className="accessory-case-lid" transform="translate(0 2)">
        <path d="M222 286 245 171c8-39 42-67 82-67h88c38 0 72 26 82 63l31 119-75 50H294l-72-50Z" fill="url(#accessory-case-lid)" stroke="url(#accessory-brass)" strokeWidth="2.6" />
        <path d="m246 278 22-100c6-28 31-48 60-48h84c28 0 53 18 61 45l27 103-58 35H303l-57-35Z" fill="url(#accessory-case-interior)" stroke="#f2e4c6" strokeOpacity=".7" strokeWidth="1.5" />
        <path d="M277 190c49-36 122-48 190-16" stroke="#fff7e7" strokeOpacity=".56" strokeWidth="4" strokeLinecap="round" />
        <path d="M264 273c60 30 142 34 218 0" stroke="#665b4d" strokeOpacity=".32" strokeWidth="2" />
      </g>

      <g className="accessory-case-base">
        <path d="M179 302c0-23 28-42 62-42h242c34 0 62 19 62 42v61c0 49-42 88-94 88H273c-52 0-94-39-94-88v-61Z" fill="url(#accessory-case-shell)" stroke="url(#accessory-brass)" strokeWidth="2.8" />
        <path d="M190 314c23-23 53-30 92-30h154c43 0 75 8 99 31" stroke="#fff5df" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
        <path d="M190 357c63 24 275 28 341-2" stroke="#554a3d" strokeOpacity=".35" strokeWidth="2" />
        <path d="M220 386c16 24 39 37 72 37h138c29 0 52-9 69-31" stroke="#f4e5c8" strokeOpacity=".34" strokeWidth="2" strokeLinecap="round" />
        <rect x="340" y="295" width="42" height="12" rx="6" fill="url(#accessory-brass)" />
        <path d="M351 301h20" stroke="#5c4a32" strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g className="accessory-cleaning-cloth" transform="translate(494 315) rotate(15)">
        <path d="M0 18 54 0l77 28-15 74-94 14L0 18Z" fill="url(#accessory-cloth)" stroke="#eadfc8" strokeWidth="2" />
        <path d="m13 27 45-15m-36 31 72-23m-64 41 72-21m-64 39 53-16" stroke="#8f988c" strokeOpacity=".5" strokeWidth="1.2" strokeLinecap="round" />
        <path d="m54 0 6 28 56 0" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" />
      </g>

      <g className="accessory-detail-orbit" stroke="#d8c49a" strokeOpacity=".56" fill="none">
        <ellipse cx="364" cy="280" rx="274" ry="166" transform="rotate(-8 364 280)" strokeDasharray="3 10" />
        <circle cx="112" cy="348" r="3" fill="#e8d5ad" stroke="none" />
        <circle cx="598" cy="198" r="3" fill="#e8d5ad" stroke="none" />
      </g>
    </svg>
  );
}



function JournalRevealArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  return (
    <svg className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--journal" viewBox="0 0 720 560" fill="none" role="img" aria-label={fa ? 'کتابی باز با جلدی الهام‌گرفته از عینک، درون گنبد ویترین نوروا' : 'An open eyewear-inspired book displayed inside the NOORÉVA dome'}>
      <defs>
        <linearGradient id="journal-cover" x1="220" y1="250" x2="510" y2="450" gradientUnits="userSpaceOnUse"><stop stopColor="#52695b"/><stop offset=".48" stopColor="#1d352a"/><stop offset="1" stopColor="#101f18"/></linearGradient>
        <linearGradient id="journal-page" x1="230" y1="270" x2="490" y2="420" gradientUnits="userSpaceOnUse"><stop stopColor="#fff4df"/><stop offset=".55" stopColor="#decda9"/><stop offset="1" stopColor="#ac9874"/></linearGradient>
        <linearGradient id="journal-gilt" x1="220" y1="310" x2="500" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#fff0c8"/><stop offset=".35" stopColor="#b8955b"/><stop offset=".68" stopColor="#f3d9a3"/><stop offset="1" stopColor="#8b6a3f"/></linearGradient>
        <radialGradient id="journal-halo" cx="50%" cy="50%" r="50%"><stop stopColor="#e5c992" stopOpacity=".28"/><stop offset="1" stopColor="#e5c992" stopOpacity="0"/></radialGradient>
        <filter id="journal-shadow" x="110" y="200" width="500" height="330" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="17"/></filter>
      </defs>
      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224"/>
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220"/>
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30"/>
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428"/>
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30"/>
      <ellipse cx="360" cy="438" rx="218" ry="34" fill="#030805" fillOpacity=".58" filter="url(#journal-shadow)"/>
      <ellipse cx="360" cy="415" rx="228" ry="68" fill="url(#journal-halo)"/>
      <g className="journal-book-object">
        <path d="M172 315c55-33 121-38 188-12 67-26 133-21 188 12l-16 106c-52-28-109-29-172 1-63-30-120-29-172-1l-16-106Z" fill="url(#journal-cover)" stroke="url(#journal-gilt)" strokeWidth="4"/>
        <path d="M190 312c55-29 110-28 170-2v99c-61-27-119-26-180 4l10-101Z" fill="url(#journal-page)" stroke="#f8e9ca" strokeWidth="2"/>
        <path d="M530 312c-55-29-110-28-170-2v99c61-27 119-26 180 4l-10-101Z" fill="url(#journal-page)" stroke="#f8e9ca" strokeWidth="2"/>
        <path d="M360 300v109" stroke="url(#journal-gilt)" strokeWidth="4"/>
        <path d="M205 322c45-19 91-17 137 0m-128 15c43-15 84-13 128 3m-118 13c40-11 78-8 118 5" stroke="#8d7858" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M515 322c-45-19-91-17-137 0m128 15c-43-15-84-13-128 3m118 13c-40-11-78-8-118 5" stroke="#8d7858" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M292 370c17-12 41-15 68-7m0 0c27-8 51-5 68 7" stroke="#9b835c" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M306 260h108" stroke="url(#journal-gilt)" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M310 243h100" stroke="#f0d7a7" strokeOpacity=".65" strokeWidth="1"/>
        <g transform="translate(360 275) scale(.5)" stroke="url(#journal-gilt)" strokeWidth="4" fill="none">
          <path d="M-85-7h62c10 0 17 7 19 17l5 31c2 14-7 24-21 24h-43c-15 0-23-9-26-24l-6-31c-2-10 2-17 10-17Zm170 0H23C13-7 6 0 4 10l-5 31c-2 14 7 24 21 24h43c15 0 23-9 26-24l6-31c2-10-2-17-10-17Z"/>
          <path d="M-1 5c10-9 22-9 34 0M-112-2l-29-17m253 17 29-17" strokeLinecap="round"/>
        </g>
        <path d="M184 425c51-24 112-28 176-3 64-25 125-21 176 3" stroke="url(#journal-gilt)" strokeWidth="2" strokeOpacity=".8"/>
        <path d="M211 434h298" stroke="#fff0cf" strokeOpacity=".28"/>
      </g>
      <g stroke="#e7d2a7" strokeOpacity=".55" fill="none"><ellipse cx="360" cy="342" rx="275" ry="156" strokeDasharray="2 10"/><circle cx="128" cy="360" r="3" fill="#e7d2a7" stroke="none"/><circle cx="590" cy="225" r="3" fill="#e7d2a7" stroke="none"/></g>
    </svg>
  );
}

function StaticCylindricalEyewearStandArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--stands"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'استند استوانه‌ای ثابت و لوکس با فریم‌های عینک' : 'A premium fixed cylindrical eyewear display with curated frames'}
    >
      <defs>
        <linearGradient id="stand-metal" x1="236" y1="112" x2="486" y2="450" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff0cf" />
          <stop offset=".22" stopColor="#d9bd87" />
          <stop offset=".52" stopColor="#896d47" />
          <stop offset=".78" stopColor="#e5d0a6" />
          <stop offset="1" stopColor="#9b7a4d" />
        </linearGradient>
        <linearGradient id="stand-column" x1="285" y1="132" x2="435" y2="438" gradientUnits="userSpaceOnUse">
          <stop stopColor="#657568" />
          <stop offset=".18" stopColor="#263b30" />
          <stop offset=".55" stopColor="#17271f" />
          <stop offset=".82" stopColor="#34483b" />
          <stop offset="1" stopColor="#19271f" />
        </linearGradient>
        <linearGradient id="stand-glass" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f8edcf" stopOpacity=".38" />
          <stop offset=".52" stopColor="#d7e4d7" stopOpacity=".16" />
          <stop offset="1" stopColor="#a9b9a9" stopOpacity=".06" />
        </linearGradient>
        <linearGradient id="stand-plinth" x1="210" y1="390" x2="505" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f2e1bb" />
          <stop offset=".2" stopColor="#a88959" />
          <stop offset=".48" stopColor="#f2dfb6" />
          <stop offset=".76" stopColor="#80613c" />
          <stop offset="1" stopColor="#e5cea0" />
        </linearGradient>
        <radialGradient id="stand-halo" cx="50%" cy="50%" r="50%">
          <stop stopColor="#e4c995" stopOpacity=".35" />
          <stop offset="1" stopColor="#e4c995" stopOpacity="0" />
        </radialGradient>
        <filter id="stand-soft-shadow" x="90" y="60" width="540" height="470" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <filter id="stand-glass-shadow" x="150" y="100" width="420" height="360" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <ellipse cx="360" cy="448" rx="208" ry="29" fill="#030805" fillOpacity=".62" filter="url(#stand-soft-shadow)" />
      <ellipse cx="360" cy="426" rx="214" ry="58" fill="url(#stand-halo)" />

      {/* One architectural cylinder: fixed tiers, polished metal and a glass-like body. */}
      <g className="stand-fixed-display">
        <path d="M276 160c0-25 38-45 84-45s84 20 84 45v240c0 25-38 45-84 45s-84-20-84-45V160Z" fill="url(#stand-column)" stroke="url(#stand-metal)" strokeWidth="2.2" />
        <ellipse cx="360" cy="160" rx="84" ry="30" fill="#829083" fillOpacity=".44" stroke="#ead6ad" strokeWidth="2" />
        <ellipse cx="360" cy="160" rx="68" ry="21" fill="#1e3328" fillOpacity=".6" stroke="#f1dfba" strokeOpacity=".38" />
        <path d="M292 164v232m136-232v232" stroke="#fff0cc" strokeOpacity=".3" strokeWidth="2" />
        <path d="M306 175v203m108-203v203" stroke="#0d1a13" strokeOpacity=".58" strokeWidth="5" />
        <path d="M318 171v207m84-207v207" stroke="#d7c092" strokeOpacity=".15" strokeWidth="1" />

        {/* Fixed circular display ledges, integrated into the single column. */}
        <g className="stand-fixed-tier stand-fixed-tier-top">
          <ellipse cx="360" cy="205" rx="168" ry="37" fill="#17261f" fillOpacity=".34" filter="url(#stand-glass-shadow)" />
          <path d="M192 190c0-18 75-33 168-33s168 15 168 33v10c0 19-75 34-168 34s-168-15-168-34v-10Z" fill="url(#stand-glass)" stroke="url(#stand-metal)" strokeWidth="3" />
          <ellipse cx="360" cy="190" rx="168" ry="34" fill="#f2e2c3" fillOpacity=".1" stroke="#f5e5c4" strokeOpacity=".76" strokeWidth="1.5" />
          <path d="M198 197c28 17 89 27 162 27s134-10 162-27" stroke="#fff0cf" strokeOpacity=".48" strokeWidth="1.5" />
          <path d="M218 188h54m176 0h54" stroke="#f8e9c9" strokeOpacity=".68" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="stand-fixed-tier stand-fixed-tier-middle">
          <ellipse cx="360" cy="293" rx="190" ry="41" fill="#101a14" fillOpacity=".34" filter="url(#stand-glass-shadow)" />
          <path d="M170 277c0-22 85-40 190-40s190 18 190 40v12c0 22-85 40-190 40s-190-18-190-40v-12Z" fill="url(#stand-glass)" stroke="url(#stand-metal)" strokeWidth="3.2" />
          <ellipse cx="360" cy="277" rx="190" ry="39" fill="#f2e2c3" fillOpacity=".09" stroke="#f5e5c4" strokeOpacity=".8" strokeWidth="1.5" />
          <path d="M178 286c32 19 102 30 182 30s150-11 182-30" stroke="#fff0cf" strokeOpacity=".54" strokeWidth="1.6" />
          <path d="M198 274h64m196 0h64" stroke="#f8e9c9" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="stand-fixed-tier stand-fixed-tier-bottom">
          <ellipse cx="360" cy="380" rx="168" ry="37" fill="#101a14" fillOpacity=".34" filter="url(#stand-glass-shadow)" />
          <path d="M192 365c0-18 75-33 168-33s168 15 168 33v10c0 19-75 34-168 34s-168-15-168-34v-10Z" fill="url(#stand-glass)" stroke="url(#stand-metal)" strokeWidth="3" />
          <ellipse cx="360" cy="365" rx="168" ry="34" fill="#f2e2c3" fillOpacity=".1" stroke="#f5e5c4" strokeOpacity=".76" strokeWidth="1.5" />
          <path d="M198 372c28 17 89 27 162 27s134-10 162-27" stroke="#fff0cf" strokeOpacity=".48" strokeWidth="1.5" />
          <path d="M218 363h54m176 0h54" stroke="#f8e9c9" strokeOpacity=".68" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Eyewear stays mounted in place on the fixed display. */}
        <g className="stand-fixed-frame" transform="translate(360 178) scale(.72)">
          <path d="M-54-14h40c9 0 14 5 16 13l3 18c2 10-5 18-15 18h-27c-12 0-19-7-21-19l-4-18c-1-7 2-12 8-12Zm108 0H14C5-14 0-9-2-1l-3 18c-2 10 5 18 15 18h27c12 0 19-7 21-19l4-18c1-7-2-12-8-12Z" fill="#d7e1d6" fillOpacity=".2" stroke="#f5e3bd" strokeWidth="3.5" />
          <path d="M-5-3c5-5 15-5 20 0M-67-11l-20-10m154 10 20-10" stroke="#f3dfb7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-43-4c12-8 26-9 37-3m20-1c11-6 25-5 37 3" stroke="#fff" strokeOpacity=".52" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g className="stand-fixed-frame" transform="translate(360 265) scale(.86)">
          <path d="M-54-14h40c9 0 14 5 16 13l3 18c2 10-5 18-15 18h-27c-12 0-19-7-21-19l-4-18c-1-7 2-12 8-12Zm108 0H14C5-14 0-9-2-1l-3 18c-2 10 5 18 15 18h27c12 0 19-7 21-19l4-18c1-7-2-12-8-12Z" fill="#d7e1d6" fillOpacity=".19" stroke="#f5e3bd" strokeWidth="3.5" />
          <path d="M-5-3c5-5 15-5 20 0M-67-11l-20-10m154 10 20-10" stroke="#f3dfb7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-43-4c12-8 26-9 37-3m20-1c11-6 25-5 37 3" stroke="#fff" strokeOpacity=".52" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g className="stand-fixed-frame" transform="translate(360 353) scale(.72)">
          <path d="M-54-14h40c9 0 14 5 16 13l3 18c2 10-5 18-15 18h-27c-12 0-19-7-21-19l-4-18c-1-7 2-12 8-12Zm108 0H14C5-14 0-9-2-1l-3 18c-2 10 5 18 15 18h27c12 0 19-7 21-19l4-18c1-7-2-12-8-12Z" fill="#d7e1d6" fillOpacity=".2" stroke="#f5e3bd" strokeWidth="3.5" />
          <path d="M-5-3c5-5 15-5 20 0M-67-11l-20-10m154 10 20-10" stroke="#f3dfb7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-43-4c12-8 26-9 37-3m20-1c11-6 25-5 37 3" stroke="#fff" strokeOpacity=".52" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        <path d="M290 407c0 18 31 33 70 33s70-15 70-33" stroke="#eddbb6" strokeOpacity=".5" strokeWidth="1.4" />
        <ellipse cx="360" cy="400" rx="84" ry="28" fill="#16271f" fillOpacity=".56" stroke="#d8c092" strokeWidth="1.8" />
        <ellipse cx="360" cy="400" rx="66" ry="19" stroke="#f4e3c2" strokeOpacity=".42" strokeWidth="1.2" />
        <path d="M302 151c15-12 36-19 58-19m58 19c-15-12-36-19-58-19" stroke="#fff3d4" strokeOpacity=".42" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* A broad, weighted circular plinth anchors the fixed display. */}
      <g className="stand-fixed-plinth">
        <path d="M190 416c0-18 76-33 170-33s170 15 170 33v17c0 19-76 35-170 35s-170-16-170-35v-17Z" fill="url(#stand-plinth)" stroke="#f0dfbb" strokeWidth="1.6" />
        <ellipse cx="360" cy="416" rx="170" ry="33" fill="#ddc89e" stroke="#f8e9c9" strokeWidth="2" />
        <ellipse cx="360" cy="416" rx="151" ry="25" fill="#29382e" fillOpacity=".92" stroke="#bda477" strokeWidth="1.2" />
        <ellipse cx="360" cy="416" rx="132" ry="19" stroke="#f0ddb8" strokeOpacity=".48" strokeWidth="1" />
        <path d="M226 427c38 17 92 25 134 25s96-8 134-25" stroke="#fff0cf" strokeOpacity=".55" strokeWidth="1.5" />
        <text x="360" y="421" fill="#ebdbb9" fillOpacity=".86" fontSize="8" fontFamily="Georgia,serif" letterSpacing="3" textAnchor="middle">NOORÉVA</text>
      </g>
    </svg>
  );
}

function BrandSelectionArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--brands"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'نماد انتزاعی سه خانه و نشان معماری برای مجموعه برندهای اپتیک' : 'An abstract architectural emblem representing a curated collection of optical brands'}
    >
      <defs>
        <linearGradient id="brand-portal-gold" x1="160" y1="170" x2="560" y2="450" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4e5c5" stopOpacity=".09" />
          <stop offset=".48" stopColor="#d3b477" stopOpacity=".18" />
          <stop offset="1" stopColor="#8c7046" stopOpacity=".035" />
        </linearGradient>
        <linearGradient id="brand-emblem-metal" x1="316" y1="190" x2="408" y2="366" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff3d5" />
          <stop offset=".48" stopColor="#d7b77e" />
          <stop offset="1" stopColor="#98764a" />
        </linearGradient>
        <radialGradient id="brand-emblem-halo" cx="50%" cy="45%" r="58%">
          <stop stopColor="#d9bd89" stopOpacity=".2" />
          <stop offset="1" stopColor="#d9bd89" stopOpacity="0" />
        </radialGradient>
        <filter id="brand-emblem-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="brand-emblem-shadow" x="-50%" y="-30%" width="200%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* The same double-line domed vitrine used by the eyewear, lens and accessory entries. */}
      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <ellipse className="brand-emblem-shadow" cx="360" cy="427" rx="182" ry="27" fill="#070c08" fillOpacity=".55" filter="url(#brand-emblem-shadow)" />
      <ellipse cx="360" cy="286" rx="236" ry="148" fill="url(#brand-emblem-halo)" />
      <g className="brand-emblem-orbit">
        <path d="M128 338c50-100 137-154 232-154s182 54 232 154" />
        <path d="M153 362c57 65 128 98 207 98s150-33 207-98" />
        <path d="M164 254c54-58 121-88 196-88s142 30 196 88" strokeDasharray="2 10" />
      </g>

      {/* Three distinct architectural portals: a visual shorthand for several brand houses. */}
      <g className="brand-portal brand-portal-side brand-portal-left">
        <path d="M156 426V325c0-63 39-104 91-104s91 41 91 104v101Z" fill="url(#brand-portal-gold)" />
        <path d="M174 426V326c0-50 29-83 73-83s73 33 73 83v100" />
        <path d="M194 426V329c0-37 20-62 53-62s53 25 53 62v97" />
        <path d="M216 296c9-8 20-12 31-12s22 4 31 12" />
      </g>
      <g className="brand-portal brand-portal-side brand-portal-right">
        <path d="M382 426V325c0-63 39-104 91-104s91 41 91 104v101Z" fill="url(#brand-portal-gold)" />
        <path d="M400 426V326c0-50 29-83 73-83s73 33 73 83v100" />
        <path d="M420 426V329c0-37 20-62 53-62s53 25 53 62v97" />
        <path d="M442 296c9-8 20-12 31-12s22 4 31 12" />
      </g>
      <g className="brand-portal brand-portal-main">
        <path d="M250 426V257c0-91 45-146 110-146s110 55 110 146v169Z" fill="url(#brand-portal-gold)" />
        <path d="M270 426V259c0-75 35-122 90-122s90 47 90 122v167" />
        <path d="M291 426V263c0-59 26-97 69-97s69 38 69 97v163" />
        <path d="M314 426V270c0-43 18-71 46-71s46 28 46 71v156" />
      </g>

      {/* A bespoke abstract brand seal — geometric, not a logo belonging to any label. */}
      <g className="brand-emblem-mark">
        <path className="brand-emblem-mark-glow" d="m360 216 57 48-57 48-57-48 57-48Z" stroke="#d9b77c" strokeWidth="13" filter="url(#brand-emblem-glow)" />
        <path d="m360 218 49 46-49 46-49-46 49-46Z" fill="#18251d" fillOpacity=".38" stroke="url(#brand-emblem-metal)" strokeWidth="2.2" />
        <path d="m360 232 34 32-34 32-34-32 34-32Z" stroke="url(#brand-emblem-metal)" strokeWidth="1.5" />
        <path d="M360 244v40m-20-20h40" stroke="url(#brand-emblem-metal)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="m360 251 13 13-13 13-13-13 13-13Z" fill="url(#brand-emblem-metal)" fillOpacity=".78" />
      </g>

      <g className="brand-emblem-plinths">
        <path d="M178 426h116l-13 15H191l-13-15Z" fill="#c3a371" fillOpacity=".16" stroke="#d8bf91" strokeOpacity=".52" />
        <path d="M426 426h116l-13 15H439l-13-15Z" fill="#c3a371" fillOpacity=".16" stroke="#d8bf91" strokeOpacity=".52" />
        <path d="M284 426h152l-18 19h-116l-18-19Z" fill="#d6b981" fillOpacity=".2" stroke="#e6cea0" strokeOpacity=".7" />
        <path d="M313 445h94" stroke="#f1dfb9" strokeOpacity=".55" strokeWidth="1.2" />
      </g>
      <g className="brand-emblem-light-points">
        <path d="M360 91v17m-8.5-8.5h17M188 190v12m-6-6h12M532 190v12m-6-6h12" />
        <circle cx="148" cy="382" r="2.5" />
        <circle cx="572" cy="382" r="2.5" />
      </g>
    </svg>
  );
}

export function EyewearBoutiqueEntry({ locale, category = 'eyewear', serviceContent }: EyewearBoutiqueEntryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fa = locale === 'fa';
  const isContactLenses = category === 'contact-lenses';
  const isAccessories = category === 'accessories';
  const isBrands = category === 'brands';
  const isStands = category === 'stands';
  const isJournal = category === 'journal';
  const isService = category === 'service';
  const isDashboard = category === 'dashboard';
  const titleId = isDashboard ? 'dashboard-entry-title' : isService ? 'service-entry-title' : isContactLenses ? 'contact-lens-entry-title' : isBrands ? 'brands-entry-title' : isAccessories ? 'accessories-entry-title' : isStands ? 'stands-entry-title' : isJournal ? 'journal-entry-title' : 'eyewear-entry-title';
  const scrollCueText = isDashboard
    ? (fa ? 'برای ورود به فضای شخصی، اسکرول کن' : 'SCROLL TO ENTER YOUR PRIVATE SPACE')
    : isService
    ? (fa ? 'برای کشف جزئیات این خدمت، اسکرول کن' : 'SCROLL TO EXPLORE THIS SERVICE')
    : isJournal
    ? (fa ? 'برای خواندن روایت‌های نوروا، اسکرول کن' : 'SCROLL TO EXPLORE THE JOURNAL')
    : isBrands
    ? (fa ? 'برای دیدن برندهای منتخب، اسکرول کن' : 'SCROLL TO DISCOVER SELECTED BRANDS')
    : isStands
      ? (fa ? 'برای دیدن استندهای منتخب، اسکرول کن' : 'SCROLL TO DISCOVER THE CURATED STANDS')
      : (fa ? 'برای دیدن محصولات، اسکرول کن' : 'SCROLL TO EXPLORE THE COLLECTION');

  useEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>('.eyewear-entry-stage');
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      section.dataset.reducedMotion = 'true';
      section.style.setProperty('--entry-progress', '1');
      section.style.setProperty('--entry-content-reveal', '1');
      section.dataset.entered = 'true';
      return;
    }

    let frame = 0;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));

    const updateProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
        const sectionTop = section.getBoundingClientRect().top;
        const scrollDistance = Math.max(1, section.offsetHeight - stage.offsetHeight);
        const progress = clamp((stickyTop - sectionTop) / scrollDistance);
        const reveal = clamp((progress - 0.16) / 0.48);

        section.style.setProperty('--entry-progress', progress.toFixed(3));
        section.style.setProperty('--entry-content-reveal', reveal.toFixed(3));
        section.dataset.entered = progress >= 0.12 ? 'true' : 'false';
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const introClass = `eyewear-entry${fa ? ' is-fa' : ' is-en'}${isService ? ' is-service eyewear-entry--service' : isDashboard ? ' is-dashboard eyewear-entry--dashboard' : isContactLenses ? ' is-contact-lenses eyewear-entry--contact-lenses' : isAccessories ? ' is-accessories eyewear-entry--accessories' : isBrands ? ' is-brands eyewear-entry--brands' : isStands ? ' is-stands eyewear-entry--stands' : isJournal ? ' is-journal eyewear-entry--journal' : ' is-eyewear'}`;
  const categoryDoorTitle = isDashboard
    ? (fa ? 'داشبورد کاربری' : 'MY DASHBOARD')
    : isService
    ? (serviceContent?.title || (fa ? 'خدمات اختصاصی' : 'PERSONAL SERVICES'))
    : isJournal
    ? (fa ? 'مجله' : 'JOURNAL')
    : isContactLenses
    ? (fa ? 'لنزها' : 'CONTACT LENSES')
    : isStands
      ? (fa ? 'استند منتخب' : 'THE CURATED STAND')
      : isAccessories
        ? (fa ? 'اکسسوری‌ها' : 'ACCESSORIES')
        : isBrands
          ? (fa ? 'برندهای منتخب' : 'SELECTED BRANDS')
          : (fa ? 'عینک‌ها' : 'EYEWEAR');
  const welcome = isDashboard
    ? (fa ? 'به فضای شخصی نوروا خوش آمدی' : 'WELCOME TO YOUR NOORÉVA SPACE')
    : isService
    ? (serviceContent?.welcome || (fa ? 'به تجربهٔ همراهی نوروا خوش آمدی' : 'WELCOME TO THE NOORÉVA SERVICE EXPERIENCE'))
    : isJournal
    ? (fa ? 'به دنیای روایت‌های نوروا خوش آمدی' : 'WELCOME TO THE NOORÉVA JOURNAL')
    : isContactLenses
    ? (fa ? 'به دنیای لنزهای تماسی خوش آمدی' : 'WELCOME TO CONTACT LENSES')
    : isStands
      ? (fa ? 'به ویترین استندهای نوروا خوش آمدی' : 'WELCOME TO THE NOORÉVA STAND EDIT')
      : isBrands
        ? (fa ? 'به مجموعه برندهای منتخب NOORÉVA خوش آمدی' : 'WELCOME TO THE SELECTED BRANDS')
        : isAccessories
          ? (fa ? 'به دنیای اکسسوری‌های NOORÉVA خوش آمدی' : 'WELCOME TO NOORÉVA ACCESSORIES')
          : (fa ? 'به فروشگاه NOORÉVA خوش آمدی' : 'WELCOME TO THE NOORÉVA STORE');
  const interiorLine = isDashboard
    ? (fa ? 'همهٔ انتخاب‌هایت، در یک فضای شخصی.' : 'Everything you choose, in one considered space.')
    : isService
    ? (serviceContent?.headline || (fa ? 'با همراهی دقیق، انتخابی بهتر بساز.' : 'Make a better choice with thoughtful guidance.'))
    : isJournal
    ? (fa ? 'هر فریم، فصلی از یک داستان' : 'EVERY FRAME OPENS A STORY')
    : isContactLenses
    ? (fa ? 'رنگ و شفافیت را با نگاهی تازه تجربه کن.' : 'Discover a clearer, more colourful point of view.')
    : isStands
      ? (fa ? 'فریم‌هایی با امضای ماندگار' : 'Frames with a lasting signature.')
      : isBrands
        ? (fa ? 'محبوب‌ترین برندها' : 'THE MOST LOVED BRANDS')
        : isAccessories
          ? (fa ? 'جزئیات کوچک، همراهی ماندگار.' : 'Thoughtful details, made to stay with you.')
          : (fa ? 'اینجا، هر انتخاب پنجره‌ای‌ست به نگاهی تازه.' : 'Where every choice opens a new view.');

  return (
    <section
      ref={sectionRef}
      className={introClass}
      aria-labelledby={titleId}
      data-entered="false"
    >
      <div className="eyewear-entry-stage">
        <div className="eyewear-entry-atmosphere" aria-hidden="true" />
        <div className="eyewear-entry-grid" aria-hidden="true" />

        <div className="eyewear-entry-architecture" aria-hidden="true">
          <span className="eyewear-entry-arch-line eyewear-entry-arch-line-a" />
          <span className="eyewear-entry-arch-line eyewear-entry-arch-line-b" />
          <span className="eyewear-entry-floor-line" />
          <span className="eyewear-entry-light eyewear-entry-light-a" />
          <span className="eyewear-entry-light eyewear-entry-light-b" />
          {isDashboard ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--dashboard">
              <svg className="service-gesture-arch" viewBox="0 0 680 520" fill="none" aria-hidden="true">
                <path className="service-arch-outer" d="M82 474V235C82 113 181 28 340 28s258 85 258 207v239" />
                <path className="service-arch-inner" d="M112 474V238c0-105 83-180 228-180s228 75 228 180v236" />
                <path className="service-arch-crown" d="M245 72c27-16 59-24 95-24s68 8 95 24" />
                <path className="service-arch-shelf" d="M138 430h404M112 474h456" />
                <path className="service-arch-support" d="M164 430v44m352-44v44" />
                <path className="service-arch-detail" d="M145 260v112m390-112v112M274 90c20-9 42-14 66-14s46 5 66 14" />
                <circle className="service-arch-accent" cx="340" cy="108" r="3.5" />
                <circle className="service-arch-accent" cx="143" cy="430" r="2.5" />
                <circle className="service-arch-accent" cx="537" cy="430" r="2.5" />
              </svg>
              <span className="service-gesture-ambient" aria-hidden="true" />
              <div className="service-gesture-icon" aria-hidden="true"><UserRound size={154} strokeWidth={1.05}/></div>
              <span className="service-gesture-caption">{fa ? 'مشتری ویژه · فضای شخصی' : 'PRIVATE CLIENT · PERSONAL SPACE'}</span>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : isService ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--service">
              <svg className="service-gesture-arch" viewBox="0 0 680 520" fill="none" aria-hidden="true">
                <path className="service-arch-outer" d="M82 474V235C82 113 181 28 340 28s258 85 258 207v239" />
                <path className="service-arch-inner" d="M112 474V238c0-105 83-180 228-180s228 75 228 180v236" />
                <path className="service-arch-crown" d="M245 72c27-16 59-24 95-24s68 8 95 24" />
                <path className="service-arch-shelf" d="M138 430h404M112 474h456" />
                <path className="service-arch-support" d="M164 430v44m352-44v44" />
                <path className="service-arch-detail" d="M145 260v112m390-112v112M274 90c20-9 42-14 66-14s46 5 66 14" />
                <circle className="service-arch-accent" cx="340" cy="108" r="3.5" />
                <circle className="service-arch-accent" cx="143" cy="430" r="2.5" />
                <circle className="service-arch-accent" cx="537" cy="430" r="2.5" />
              </svg>
              <span className="service-gesture-ambient" aria-hidden="true" />
              <div className="service-gesture-icon" aria-hidden="true"><Handshake size={154} strokeWidth={1.05}/></div>
              <span className="service-gesture-caption">{serviceContent?.eyebrow || 'TRUST · CARE · CONNECTION'}</span>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : isContactLenses ? (
            <>
              <div className="eyewear-entry-vitrine eyewear-entry-vitrine--contact-lenses">
                <ContactLensRevealArtwork locale={locale} />
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">
                  {fa ? 'دنیای لنزهای تماسی' : 'CONTACT LENS STUDIO'}
                </div>
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">
                  {fa ? 'رنگ و شفافیت، به سبک تو' : 'A CLEARER WAY TO EXPRESS YOU'}
                </div>
                <span className="eyewear-entry-vitrine-glow" />
              </div>
            </>
          ) : isStands ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--stands">
              <StaticCylindricalEyewearStandArtwork locale={locale} />
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : isJournal ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--journal">
              <JournalRevealArtwork locale={locale} />
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">{fa ? 'کتابخانهٔ روایت‌های اپتیک' : 'THE OPTICAL STORY LIBRARY'}</div>
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">{fa ? 'نگاه · طراحی · فرهنگ' : 'VISION · DESIGN · CULTURE'}</div>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : isBrands ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--brands">
              <BrandSelectionArtwork locale={locale} />
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">
                {fa ? 'گزیده‌ای از خانه‌های برتر اپتیک' : 'A CURATED WORLD OF OPTICAL BRANDS'}
              </div>
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">
                {fa ? 'نام‌های ماندگار · امضاهای متفاوت' : 'DISTINCTIVE NAMES · INDIVIDUAL SIGNATURES'}
              </div>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : isAccessories ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--accessories">
              <AccessoryRevealArtwork locale={locale} />
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">
                {fa ? 'همراه همیشگی فریم تو' : 'MADE FOR YOUR EVERYDAY FRAMES'}
              </div>
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">
                {fa ? 'جعبه نگهداری و مراقبت' : 'THE ART OF FRAME CARE'}
              </div>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : (
            <>
              <div className="eyewear-entry-vitrine">
                <svg className="eyewear-entry-vitrine-art" viewBox="0 0 680 520" fill="none">
                  <path className="entry-arch-outer" d="M82 474V235C82 113 181 28 340 28s258 85 258 207v239" />
                  <path className="entry-arch-inner" d="M112 474V238c0-105 83-180 228-180s228 75 228 180v236" />
                  <path className="entry-arch-crown" d="M245 72c27-16 59-24 95-24s68 8 95 24" />
                  <path className="entry-vitrine-shelf" d="M138 330h404M116 405h448M92 474h496" />
                  <path className="entry-vitrine-support" d="M164 330v74m352-74v74M143 405v69m394-69v69" />
                  <path className="entry-orbit" d="M197 212c24-47 76-78 143-78s119 31 143 78" />
                  <path className="entry-orbit entry-orbit-soft" d="M218 238c25 37 66 59 122 59s97-22 122-59" />
                  <path className="entry-glasses" d="M174 204h91c12 0 20 8 22 19l8 35c3 15-8 28-23 28h-65c-18 0-31-12-35-29l-9-37c-2-9 2-16 11-16Zm332 0h-91c-12 0-20 8-22 19l-8 35c-3 15 8 28 23 28h65c18 0 31-12 35-29l9-37c2-9-2-16-11-16ZM295 221c15-12 26-14 45-14s30 2 45 14" />
                  <path className="entry-glasses-highlight" d="M188 218h61m242 0h-61" />
                  <circle className="entry-orbit-dot" cx="340" cy="107" r="4" />
                  <circle className="entry-orbit-dot" cx="143" cy="330" r="3" />
                  <circle className="entry-orbit-dot" cx="537" cy="330" r="3" />
                </svg>
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">01 — OPTICAL ATELIER</div>
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">FORM FOLLOWS YOU</div>
                <span className="eyewear-entry-vitrine-glow" />
              </div>
            </>
          )}
        </div>

        <div className="eyewear-entry-interior-message" aria-live="polite">
          <span className="eyewear-entry-welcome" dir={fa ? 'rtl' : 'ltr'}>{welcome}</span>
          <h2 id={titleId}>{interiorLine}</h2>
          {(isBrands || isJournal) && (
            <p className={isJournal ? 'eyewear-entry-journal-description' : 'eyewear-entry-brands-description'}>
              {isJournal
                ? (fa ? 'از شناخت فریم و متریال تا الهام‌های استایل؛ روایت‌هایی برای نگاه دقیق‌تر.' : 'From frame design and materials to personal style, stories for a more considered point of view.')
                : (fa ? 'از نام‌های شناخته‌شده تا نگاه‌های تازه؛ جهان متنوع برندهای اپتیک را کشف کن.' : 'From established names to fresh perspectives, discover a considered world of optical design.')}
            </p>
          )}
        </div>

        <div className="eyewear-entry-door eyewear-entry-door-left">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          <div className="eyewear-entry-door-copy eyewear-entry-door-copy-left">
            <h1 id={!isBrands && !isJournal && !isService ? titleId : undefined}>NOORÉVA</h1>
            <span>{fa ? 'هر نگاه، روایت تازه‌ای از توست.' : 'Every glance tells a story that is yours.'}</span>
            <i />
          </div>
        </div>
        <div className="eyewear-entry-door eyewear-entry-door-right">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          <div className="eyewear-entry-door-category" dir={fa ? 'rtl' : 'ltr'}>{categoryDoorTitle}</div>
          <div className="eyewear-entry-door-copy eyewear-entry-door-copy-right">
            <span>{isDashboard
              ? (fa ? 'مدیریت فضای شخصی' : 'YOUR PRIVATE SPACE')
              : isService
              ? (fa ? 'همراهی در مسیر انتخاب' : 'GUIDANCE FOR A CONSIDERED CHOICE')
              : isJournal
              ? (fa ? 'روایت‌هایی از دنیای دیدن' : 'STORIES FROM THE WORLD OF SEEING')
              : isContactLenses
              ? (fa ? 'رنگ نگاهت را کشف کن' : 'DISCOVER A NEW SHADE OF YOU')
              : isStands
                ? (fa ? 'ویترینی برای انتخاب‌های خاص تو' : 'A DISPLAY OF DISTINCTIVE FRAMES')
                : isBrands
                ? (fa ? 'امضای هر برند، روایتی مستقل' : 'EVERY BRAND HAS A SIGNATURE')
              : isAccessories
                ? (fa ? 'جزئیاتی برای همراهی هر روز' : 'DETAILS FOR EVERY DAY')
                : (fa ? 'نگاهت را زندگی کن' : 'DISCOVER YOUR POINT OF VIEW')}</span>
            <p>{isDashboard
              ? (fa ? 'سفارش‌ها، کیف پول، آدرس‌ها و انتخاب‌های محبوبت را یک‌جا مدیریت کن.' : 'Manage orders, wallet, addresses and favourite pieces in one place.')
              : isService
              ? (serviceContent?.description || (fa ? 'با همراهی دقیق‌تر، مسیر انتخابی آگاهانه‌تر را تجربه کن.' : 'Discover a more considered way to choose, with thoughtful guidance.'))
              : isJournal
              ? (fa ? 'مقاله‌ها، راهنماها و نگاهی عمیق‌تر به عینک، لنز و فرهنگ اپتیک.' : 'Articles, guides and a closer look at eyewear, lenses and optical culture.')
              : isContactLenses
              ? (fa
                ? 'با لنزهایی آشنا شو که جلوه‌ای تازه به نگاهت می‌بخشند.'
                : 'Explore contact lenses that bring a fresh expression to your eyes.')
              : isStands
                ? (fa
                  ? 'از میان فریم‌های روی استند، عینک موردعلاقه‌ات را پیدا کن و با جزئیاتش از نزدیک آشنا شو.'
                  : 'Find your favourite frame on the display and take a closer look at its details.')
                : isBrands
                ? (fa
                  ? 'از میان نام‌های منتخب دنیای اپتیک، برند و سبک مورد علاقه‌ات را پیدا کن.'
                  : 'Discover a considered selection of names from the world of eyewear and optical design.')
              : isAccessories
                ? (fa
                  ? 'از جعبه نگهداری تا جزئیات مراقبت؛ همراهی کامل‌تری برای فریم‌هایت انتخاب کن.'
                  : 'From considered cases to care essentials, discover thoughtful companions for your frames.')
                : (fa
                  ? 'از میان فرم‌ها، رنگ‌ها و جزئیاتی عبور کن که نگاه تو را تعریف می‌کنند.'
                  : 'Move through the shapes, colours and details that express your style.')}</p>
            <i />
          </div>
        </div>

        <div className="eyewear-entry-scroll-cue" aria-label={scrollCueText}>
          <span className="eyewear-entry-scroll-text">{scrollCueText}</span>
          <span className="eyewear-entry-scroll-icon" aria-hidden="true">
            <svg viewBox="0 0 24 34" fill="none"><path d="M12 2v25M5.5 20 12 27l6.5-7" /></svg>
          </span>
        </div>

        <div className="eyewear-entry-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
