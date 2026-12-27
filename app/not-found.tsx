import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import Navbar from './components/navbar/navbar';
import Footer from './components/Footer/footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-lg w-full text-center rounded-2xl border border-[#C9A24D]/20 bg-[#111114] p-10">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C9A24D]/30 bg-[#18181C] text-[#C9A24D]">
            <Compass className="h-6 w-6" />
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D]">
            Error 404
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F2EB]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-[#9C968B] leading-relaxed">
            The route you requested does not exist or has moved. Explore our software platforms, UGC advertising studio, or return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="btn-gold rounded-xl px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/ugc-ads"
              className="btn-outline-gold rounded-xl px-5 py-3 text-xs sm:text-sm"
            >
              UGC Ads Studio
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
