import type { Metadata } from 'next';
import UgcAdsClient from './UgcAdsClient';

export const metadata: Metadata = {
  title: 'LumeFlow Creative by LaunchStack | AI-Assisted UGC Video Ads',
  description:
    'LumeFlow Creative by LaunchStack produces human-directed AI UGC video ads for skincare, beauty, and pet brands. Starter Pack: $200 for 5 ads, 3 creative hooks, 48–72h delivery.',
  alternates: {
    canonical: '/ugc-ads',
  },
  openGraph: {
    title: 'LumeFlow Creative by LaunchStack | UGC Video Ads ($200 Starter)',
    description:
      '5 vertical 9:16 video ads across 3 creative hooks in 48–72 hours for $200. Directed and reviewed by LumeFlow Creative by LaunchStack.',
    url: 'https://launchstack.in/ugc-ads',
    type: 'website',
  },
};

export default function UgcAdsPage() {
  return <UgcAdsClient />;
}
