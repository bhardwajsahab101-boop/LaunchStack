import type { Metadata } from 'next';
import DentalOSClient from '@/app/dental-os/DentalOSClient';

export const metadata: Metadata = {
  title: 'DentalOS — Dental Clinic ERP & Practice Management Software',
  description:
    'DentalOS manages patient records, doctor appointment schedules, tooth-wise treatment charting, staff roles, and itemized billing for modern dental clinics.',
  alternates: {
    canonical: '/dental-os',
  },
};

export default function ProductsDentalOSRoute() {
  return <DentalOSClient />;
}
