import type { Metadata } from 'next';
import SchoolOSClient from './SchoolOSClient';

export const metadata: Metadata = {
  title: 'SchoolOS — School Administration & Parent Portal Software',
  description:
    'SchoolOS unifies student rosters, daily attendance roll-calls, tuition fee ledgers, report cards, and a phone-based parent portal for educational institutions.',
  alternates: {
    canonical: '/school-os',
  },
  openGraph: {
    title: 'SchoolOS — Institutional Administration Software | LaunchStack',
    description:
      'Complete K-12 school management system with parent portal, attendance tracking, and fee ledgers.',
    url: 'https://launchstack.in/school-os',
    type: 'website',
  },
};

export default function SchoolOSPage() {
  return <SchoolOSClient />;
}
