import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About LaunchStack — Software Engineering & AI Creative Studio',
  description:
    'Learn about LaunchStack: an independent engineering studio building DentalOS, SchoolOS, custom SaaS applications, and AI-assisted UGC video ads.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About LaunchStack',
    description:
      'Independent software engineering company and AI creative studio behind DentalOS, SchoolOS, and LumeFlow Creative by LaunchStack.',
    url: 'https://launchstack.in/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
