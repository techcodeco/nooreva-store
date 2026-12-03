import { getLocale } from 'next-intl/server'; import { ProductEditor } from '@/components/admin/product-editor';
export default async function EditProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const locale=(await getLocale()) as 'fa'|'en';return <ProductEditor locale={locale} productId={id}/>}
