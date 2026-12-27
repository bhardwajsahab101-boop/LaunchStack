import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import AdminDataClient from './AdminDataClient';

export const dynamic = 'force-dynamic';

export default async function AdminDataPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin');
  }

  return <AdminDataClient adminEmail={session.email} />;
}
