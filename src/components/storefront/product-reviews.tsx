'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { MessageSquare, Star, ImagePlus, BadgeCheck } from 'lucide-react';

const sampleReviews = [
  { id: 'rv-01', name: 'آرزو م.', date: '۱۴۰۵/۰۸/۲۸', rating: 5, title: 'کیفیت و ظرافت عالی', body: 'فریم از نزدیک هم بسیار ظریف و خوش‌ساخت است. وزن آن برای استفاده روزانه مناسب است.', verified: true },
  { id: 'rv-02', name: 'م. رضایی', date: '۱۴۰۵/۰۸/۱۷', rating: 4, title: 'طراحی زیبا و راحت', body: 'طراحی جذابی دارد و روی صورت خوب می‌نشیند. بسته‌بندی هم مرتب بود.', verified: true },
  { id: 'rv-03', name: 'سارا ک.', date: '۱۴۰۵/۰۸/۰۹', rating: 5, title: 'انتخاب مورد علاقه‌ام', body: 'جزئیات فلزی و رنگ لنز دقیقاً همان چیزی بود که دنبالش بودم.', verified: true },
];

export function ProductReviews({ locale, rating, reviewCount }: { locale: 'fa' | 'en'; rating: number; reviewCount: number }) {
  const fa = locale === 'fa';
  const [reviews, setReviews] = useState(sampleReviews);
  const [ratingValue, setRatingValue] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const average = useMemo(() => reviews.reduce((sum, item) => sum + item.rating, 0) / Math.max(reviews.length, 1), [reviews]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setReviews((items) => [{ id: `rv-${Date.now()}`, name: fa ? 'کاربر نمایشی' : 'Demo customer', date: fa ? 'امروز' : 'Today', rating: ratingValue, title, body, verified: false }, ...items]);
    setTitle(''); setBody(''); setRatingValue(5);
  };
  return <section className="product-reviews-section" id="reviews">
    <div className="section-heading"><div><span className="section-kicker">CLIENT NOTES / REVIEWS</span><h2>{fa ? 'تجربه خریداران' : 'Client notes'}</h2><p>{fa ? 'دیدگاه‌هایی درباره کیفیت، تناسب و تجربه استفاده.' : 'Notes on quality, fit and everyday experience.'}</p></div></div>
    <div className="reviews-overview"><div className="reviews-score"><strong>{(reviewCount ? rating : average).toFixed(1)}</strong><span className="review-stars" aria-label={`${rating} out of 5`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill={index < Math.round(reviewCount ? rating : average) ? 'currentColor' : 'none'}/>)}</span><small>{reviewCount} {fa ? 'نظر ثبت‌شده در داده نمونه' : 'sample reviews'}</small></div><form className="review-form" onSubmit={submit}><strong>{fa ? 'دیدگاه خودت را بنویس' : 'Share your experience'}</strong><div className="review-rating-picker" aria-label={fa ? 'امتیاز' : 'Rating'}>{[1,2,3,4,5].map((value) => <button type="button" key={value} onClick={() => setRatingValue(value)} aria-label={`${value} stars`}><Star size={17} fill={value <= ratingValue ? 'currentColor' : 'none'}/></button>)}</div><input required value={title} onChange={(event) => setTitle(event.target.value)} placeholder={fa ? 'عنوان دیدگاه' : 'Review title'}/><textarea required rows={3} value={body} onChange={(event) => setBody(event.target.value)} placeholder={fa ? 'تجربه‌ات از این محصول...' : 'Your experience with this product...'}/><div className="review-form-bottom"><span><ImagePlus size={14}/>{fa ? 'افزودن تصویر در نسخه نمایشی غیرفعال است' : 'Photo uploads are not enabled in this demo'}</span><button className="button button-dark" type="submit">{fa ? 'ثبت دیدگاه نمایشی' : 'Add demo review'}</button></div></form></div>
    <div className="review-list">{reviews.map((review) => <article className="review-card" key={review.id}><div className="review-card-top"><div><strong>{review.name}</strong><small>{review.date}</small></div><span className="review-stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={13} fill={index < review.rating ? 'currentColor' : 'none'}/>)}</span></div><h3>{review.title}</h3><p>{review.body}</p>{review.verified && <span className="verified-review"><BadgeCheck size={13}/>{fa ? 'خرید تأییدشده (نمونه)' : 'Verified purchase (sample)'}</span>}</article>)}</div>
    <p className="muted small"><MessageSquare size={13}/> {fa ? 'این نظرات و ارسال دیدگاه فقط در رابط نمایشی هستند و ذخیره دائمی نمی‌شوند.' : 'Reviews and submissions are demo-only and are not persisted.'}</p>
  </section>;
}
