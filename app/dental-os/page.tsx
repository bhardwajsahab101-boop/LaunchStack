import type { Metadata } from 'next';
import DentalOSClient from './DentalOSClient';

export const metadata: Metadata = {
  title: 'DentalOS — Dental Clinic ERP & Practice Management Software',
  description:
    'DentalOS manages patient records, doctor appointment schedules, tooth-wise treatment charting, staff roles, and itemized billing for modern dental clinics.',
  alternates: {
    canonical: '/dental-os',
  },
  openGraph: {
    title: 'DentalOS — Dental Practice Management Software | LaunchStack',
    description:
      'Unified dental practice ERP for tooth charting, chair queues, WhatsApp reminders, and clinic invoicing.',
    url: 'https://launchstack.in/dental-os',
    type: 'website',
  },
};

export default function DentalOSPage() {
  return <DentalOSClient />;
}
