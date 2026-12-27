import type { Metadata } from 'next';
import CreativeServicesClient from './CreativeServicesClient';

export const metadata: Metadata = {
  title: 'LumeFlow Creative Studio | AI-Assisted Video Advertising',
  description:
    'Explore LumeFlow Creative concept video demonstrations, 4-step production workflow, and human-directed AI video ad services from LaunchStack.',
  alternates: {
    canonical: '/creative-services',
  },
  openGraph: {
    title: 'LumeFlow Creative Studio | LaunchStack',
    description:
      'AI-assisted creator-style video advertising with human art direction for skincare, beauty, and pet brands.',
    url: 'https://launchstack.in/creative-services',
    type: 'website',
  },
};

export default function CreativeServicesPage() {
  return <CreativeServicesClient />;
}
