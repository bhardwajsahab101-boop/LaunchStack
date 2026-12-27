import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Software Products — DentalOS & SchoolOS',
  description:
    'Explore LaunchStack vertical SaaS platforms: DentalOS for dental clinics and SchoolOS for educational institutions.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Software Products — DentalOS & SchoolOS | LaunchStack',
    description:
      'Production vertical SaaS platforms built by LaunchStack for dental practices and schools.',
    url: 'https://launchstack.in/products',
    type: 'website',
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
