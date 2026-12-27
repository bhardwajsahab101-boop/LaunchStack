import type { Metadata } from 'next';
import UgcAdsClient from './UgcAdsClient';

export const metadata: Metadata = {
  title: 'AI-Assisted UGC Video Ads for US E-Commerce Brands',
  description:
    'LaunchStack produces human-directed AI UGC video ads for skincare, beauty, and pet brands. Starter Pack: $200 for 5 ads, 3 creative hooks, 48–72h delivery.',
  alternates: {
    canonical: '/ugc-ads',
  },
  openGraph: {
    title: 'UGC Video Ads for US E-Commerce Brands | LaunchStack',
    description:
      '5 vertical 9:16 video ads across 3 creative hooks in 48–72 hours for $200. Human creative direction and review.',
    url: 'https://launchstack.in/ugc-ads',
    type: 'website',
  },
};

export default function UgcAdsPage() {
  return <UgcAdsClient />;
}
