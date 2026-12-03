import { getLocale } from 'next-intl/server'; import { ReviewsAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminReviewsPage(){const locale=(await getLocale()) as 'fa'|'en';return <ReviewsAdmin locale={locale}/>}
