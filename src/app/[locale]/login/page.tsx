import { getLocale } from 'next-intl/server'; import type { Metadata } from 'next'; import { AuthPanel } from '@/components/storefront/auth-panel'; import { privatePageMetadata } from '@/lib/metadata';
export async function generateMetadata(): Promise<Metadata> { const locale = (await getLocale()) as 'fa'|'en'; return privatePageMetadata(locale, 'ورود به حساب', 'Sign in'); }
export default async function LoginPage(){const locale=(await getLocale()) as 'fa'|'en';return <div className="auth-page page-wrap"><AuthPanel locale={locale} mode="login"/></div>}
