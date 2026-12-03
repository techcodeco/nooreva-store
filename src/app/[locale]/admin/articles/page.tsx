import { getLocale } from 'next-intl/server'; import { ContentManager } from '@/components/admin/content-manager';
export default async function AdminArticlesPage(){const locale=(await getLocale()) as 'fa'|'en';return <ContentManager kind="articles" locale={locale}/>}
