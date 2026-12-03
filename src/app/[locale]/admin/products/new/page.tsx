import { getLocale } from 'next-intl/server'; import { ProductEditor } from '@/components/admin/product-editor';
export default async function NewProductPage(){const locale=(await getLocale()) as 'fa'|'en';return <ProductEditor locale={locale}/>}
