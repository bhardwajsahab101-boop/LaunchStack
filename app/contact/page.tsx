import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact LaunchStack — Start a Project or Request a Demo',
  description:
    'Contact LaunchStack at official.launchstack@gmail.com to schedule a DentalOS or SchoolOS demo, scope custom SaaS engineering, or discuss creative production.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact LaunchStack',
    description:
      'Submit a software engineering inquiry or request a live product walkthrough.',
    url: 'https://launchstack.in/contact',
    type: 'website',
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; service?: string; package?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <ContactClient
      initialProduct={resolved.product ?? null}
      initialService={resolved.service ?? null}
      initialPackage={resolved.package ?? null}
    />
  );
}
