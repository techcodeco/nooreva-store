import { getLocale } from 'next-intl/server'; import { ContentManager } from '@/components/admin/content-manager';
export default async function AdminServicesPage(){const locale=(await getLocale()) as 'fa'|'en';return <ContentManager kind="services" locale={locale}/>}
