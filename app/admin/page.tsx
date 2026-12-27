import { redirect } from 'next/navigation';
import { checkAdminEnvConfig, getAdminSession } from '@/lib/adminAuth';
import AdminLogin from '../sections/AdminLogin';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin/data');
  }

  const envStatus = checkAdminEnvConfig();

  return <AdminLogin isConfigured={envStatus.configured} />;
}
