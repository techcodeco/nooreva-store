import { getLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Admin studio', robots: { index: false, follow: false } };
import { AdminShell } from '@/components/admin/admin-shell';
export default async function AdminLayout({children}:{children:ReactNode}){const locale=(await getLocale()) as 'fa'|'en';return <AdminShell locale={locale}>{children}</AdminShell>}
