import { getLocale } from 'next-intl/server'; import { BrandsAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminCategoriesPage(){const locale=(await getLocale()) as 'fa'|'en';return <BrandsAdmin locale={locale} kind="categories"/>}
