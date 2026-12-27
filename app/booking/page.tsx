import type { Metadata } from 'next';
import Booking from '../sections/Booking';

export const metadata: Metadata = {
  title: 'Book an Engineering Consultation',
  description:
    'Schedule a software architecture consultation or vertical SaaS product walkthrough with the LaunchStack engineering team.',
  alternates: {
    canonical: '/booking',
  },
  openGraph: {
    title: 'Book an Engineering Consultation | LaunchStack',
    description:
      'Discuss your SaaS architecture, MVP timeline, or product demo directly with LaunchStack engineering leadership.',
    url: 'https://launchstack.in/booking',
    type: 'website',
  },
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const resolved = await searchParams;
  return <Booking initialProjectParam={resolved.project ?? null} />;
}
