import type { Metadata } from 'next';
import SchoolOSClient from '@/app/school-os/SchoolOSClient';

export const metadata: Metadata = {
  title: 'SchoolOS — School Administration & Parent Portal Software',
  description:
    'SchoolOS unifies student rosters, daily attendance roll-calls, tuition fee ledgers, report cards, and a phone-based parent portal.',
  alternates: {
    canonical: '/school-os',
  },
};

export default function ProductsSchoolOSRoute() {
  return <SchoolOSClient />;
}
