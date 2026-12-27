"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Send,
  ShieldCheck,
  Volume2,
  VolumeX,
  AlertCircle,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

type SampleAd = {
  id: string;
  niche: "Skincare" | "Beauty" | "Pet Products";
  title: string;
  headline: string;
  hookQuote: string;
  description: string;
  storyboard: { phase: string; detail: string }[];
  videoUrl: string;
  fallbackVideoUrl: string;
  posterUrl: string;
  drivePreviewUrl: string;
};

const sampleAds: SampleAd[] = [
  {
    id: "ugc-skincare-sample",
    niche: "Skincare",
    title: "Barrier Hydration Routine",
    headline: "Texture & Daily Moisture Hook",
    hookQuote: '"Does your skin still feel tight ten minutes after moisturizing?"',
    description:
      "Creator-style vanity demonstration paced for Meta & TikTok feeds—opening on a relatable hydration pain point before showing lightweight absorption.",
    storyboard: [
      { phase: "00–03s Hook", detail: "Direct-to-camera mirror check with bold problem caption." },
      { phase: "03–09s Demo", detail: "Close-up texture glide showing fast, non-greasy finish." },
      { phase: "09–15s Proof", detail: "Natural daylight skin check + clean ingredient callout." },
      { phase: "15–18s CTA", detail: "Bundle prompt styled as native platform recommendation." },
    ],
    videoUrl: "/videos/skincare-moisturizer.mp4",
    fallbackVideoUrl: "/videos/skincare-hydration.mp4",
    posterUrl: "/media/poster_skincare_moisturizer.png",
    drivePreviewUrl: "https://drive.google.com/file/d/1bb8ElEkykhny5fU8VX_bfafqDZKCIIFA/preview",
  },
  {
    id: "ugc-beauty-sample",
    niche: "Beauty",
    title: "Everyday Liquid Blush Glow",
    headline: "10-Second Cheek Revival Angle",
    hookQuote: '"When my midday makeup looks flat, one drop fixes everything."',
    description:
      "High-energy beauty demonstration built around fast fingertip blending, pigment payoff, and natural lighting shifts for US DTC cosmetics brands.",
    storyboard: [
      { phase: "00–03s Hook", detail: "Holding applicator next to bare cheek in natural light." },
      { phase: "03–08s Application", detail: "Single dab and seamless blend showing buildable pigment." },
      { phase: "08–14s Reveal", detail: "Side-by-side daylight angle showing dewy finish." },
      { phase: "14–18s CTA", detail: "Shade selection callout without over-produced ad graphics." },
    ],
    videoUrl: "/videos/makeup-blush.mp4",
    fallbackVideoUrl: "/videos/makeup-pop-of-color.mp4",
    posterUrl: "/media/poster_makeup_blush.png",
    drivePreviewUrl: "https://drive.google.com/file/d/1Nin9XvdxevJagr9M8xRSu7sAhyiqUiSn/preview",
  },
  {
    id: "ugc-pet-sample",
    niche: "Pet Products",
    title: "Durable Playtime Bone Toy",
    headline: "Puppy Engagement & Durability Hook",
    hookQuote: '"We finally found a plush toy that survives heavy puppy chewing."',
    description:
      "Emotion-led pet parent creative showcasing excited tail-wagging anticipation, reinforced stitching close-ups, and living-room playtime.",
    storyboard: [
      { phase: "00–03s Hook", detail: "Attentive puppy locked onto toy before release." },
      { phase: "03–09s Action", detail: "Active tug and chew footage proving soft-but-tough build." },
      { phase: "09–14s Detail", detail: "Reinforced seam highlight and pet-safe material note." },
      { phase: "14–18s CTA", detail: "First-order offer overlay for US pet-owner feeds." },
    ],
    videoUrl: "/videos/pet-dog-toy.mp4",
    fallbackVideoUrl: "/videos/pet-playtime.mp4",
    posterUrl: "/media/poster_pet_toy.png",
    drivePreviewUrl: "https://drive.google.com/file/d/12UW9881gmjqgQJ514MPEWODcWjxjHYoe/preview",
  },
];

function SampleVideoPlayer({ sample }: { sample: SampleAd }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().then(() => setIsPlaying(true)).catch(() => setVideoError(true));
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <article className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center text-left">
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="video-frame-vertical">
          <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#09090B]/85 text-[#E5C883] border border-[#C9A24D]/35">
              Sample Ad &bull; {sample.niche}
            </span>
            <span className="text-[10px] font-mono text-[#F5F2EB] px-2 py-0.5 rounded bg-black/70">
              9:16
            </span>
          </div>

          {!videoError ? (
            <video
              ref={videoRef}
              src={sample.videoUrl}
              poster={sample.posterUrl}
              preload="metadata"
              playsInline
              loop
              muted={isMuted}
              onError={() => {
                if (videoRef.current && videoRef.current.getAttribute("src") !== sample.fallbackVideoUrl) {
                  videoRef.current.src = sample.fallbackVideoUrl;
                } else {
                  setVideoError(true);
                }
              }}
              onClick={togglePlay}
              className="w-full h-full object-cover cursor-pointer"
            />
          ) : (
            <div className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center bg-[#09090B]">
              <Image
                src={sample.posterUrl}
                alt={sample.title}
                fill
                sizes="300px"
                className="object-cover opacity-35"
              />
              <div className="relative z-10 space-y-3">
                <p className="text-xs font-medium text-[#F5F2EB]">{sample.headline}</p>
                <a
                  href={sample.drivePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                >
                  <span>Open Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between px-3 py-2 rounded-xl bg-[#09090B]/85 backdrop-blur-md border border-white/10">
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F2EB] hover:text-[#E5C883]"
              aria-label={isPlaying ? `Pause ${sample.title}` : `Play ${sample.title}`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#C9A24D]" />}
              <span>{isPlaying ? "Pause" : "Play Sample"}</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="p-1 text-[#9C968B] hover:text-[#F5F2EB]"
              aria-label={isMuted ? `Unmute ${sample.title}` : `Mute ${sample.title}`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C9A24D]" />}
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#C9A24D]">
            {sample.niche} &bull; {sample.headline}
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2EB] mt-1.5 mb-3">
            {sample.title}
          </h3>
          <p className="text-sm text-[#9C968B] leading-relaxed">{sample.description}</p>
        </div>

        <div className="rounded-xl border border-[#C9A24D]/25 bg-[#09090B] p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A24D] block mb-1">
            Opening Hook
          </span>
          <p className="text-xs sm:text-sm italic text-[#F5F2EB]">{sample.hookQuote}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {sample.storyboard.map((step) => (
            <div key={step.phase} className="rounded-xl border border-white/[0.07] bg-[#09090B] p-3.5">
              <span className="text-[11px] font-mono text-[#E5C883] block mb-1">{step.phase}</span>
              <p className="text-xs text-[#9C968B] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

const ugcFaqs = [
  {
    q: "Do we need to ship physical products to you?",
    a: "No physical shipping is required. We work from your product page, high-resolution product imagery, ingredient/feature sheets, and brand guidelines.",
  },
  {
    q: "What does the $200 Starter Pack include?",
    a: "The Starter Pack includes 5 complete vertical 9:16 video advertisements built around 3 distinct creative hooks, human creative direction and quality review, captions and licensed background audio, delivered in 48–72 hours with 1 revision round.",
  },
  {
    q: "How do payments work?",
    a: "After you submit your brief below, our creative lead reviews your product fit and confirms timeline within 24 hours. We then issue an invoice payable via Wise or PayPal (we do not automatically charge cards on this website).",
  },
  {
    q: "What is covered by the 1 revision round?",
    a: "Your revision round covers caption text updates, pacing adjustments, hook swap edits, or voiceover/audio balance refinements on the delivered cuts.",
  },
  {
    q: "Are the videos ready for Meta, TikTok, and YouTube Shorts?",
    a: "Yes. Final exports are delivered as clean 9:16 MP4 files sized for TikTok Ads Manager, Instagram Reels, Facebook Feeds/Reels, and YouTube Shorts.",
  },
];

export default function UgcAdsClient() {
  const [formData, setFormData] = useState({
    brandName: "",
    contactName: "",
    email: "",
    website: "",
    niche: "Skincare",
    packageSelected: "UGC Starter Pack ($200 — 5 Ads / 3 Hooks)",
    productDetails: "",
    targetAudience: "",
    creativeRequirements: "",
    referenceLinks: "",
    advertisingPreferences: "TikTok & Meta Reels (9:16)",
    paymentPreference: "Wise",
    website_hp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (formData.brandName.trim().length < 2) errs.brandName = "Please enter your brand name.";
    if (formData.contactName.trim().length < 2) errs.contactName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid work email address.";
    }
    if (!formData.website.trim().includes(".") || formData.website.trim().length < 4) {
      errs.website = "Please enter your brand store or product URL.";
    }
    if (formData.productDetails.trim().length < 15) {
      errs.productDetails = "Please describe your product and core benefits (min 15 characters).";
    }
    if (formData.targetAudience.trim().length < 10) {
      errs.targetAudience = "Please describe your target customer audience (min 10 characters).";
    }
    if (formData.creativeRequirements.trim().length < 10) {
      errs.creativeRequirements = "Please describe your desired hooks, tone, or angles.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/ugc-ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        briefId?: string;
        error?: string;
        details?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.details) setErrors(data.details);
        throw new Error(data.error || "Unable to submit your UGC brief. Please try again.");
      }

      setSubmittedId(data.briefId || "RECEIVED");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Unexpected submission error.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-20 atelier-grid">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 text-left">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-4">
              LumeFlow Creative by LaunchStack &bull; Skincare &bull; Beauty &bull; Pet Brands
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.06] max-w-4xl mb-6"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              AI-Assisted UGC Video Ads Directed and Reviewed by Humans
            </h1>
            <p className="text-base sm:text-lg text-[#9C968B] max-w-2xl leading-relaxed mb-8">
              Test fresh paid-social angles in 48–72 hours without creator shipping delays or agency retainers. Every ad combines generative video workflows with human creative direction, pacing control, and quality review.
            </p>

            <div className="flex flex-wrap gap-3.5 mb-10">
              <Link href="#brief-form" className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2">
                <span>Order $200 Starter Pack</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#samples" className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm">
                Watch Sample Ads
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 max-w-3xl text-xs">
              {[
                { label: "Starter Pack", val: "$200 Flat" },
                { label: "Deliverables", val: "5 Ads / 3 Hooks" },
                { label: "Turnaround", val: "48–72 Hours" },
                { label: "Revisions", val: "1 Round Included" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/[0.07] bg-[#111114] p-3.5">
                  <span className="text-[10px] font-mono uppercase text-[#9C968B] block">{stat.label}</span>
                  <span className="text-sm font-semibold text-[#E5C883] mt-0.5 block">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Explanation */}
        <section className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                title: "Built for US DTC Niches",
                desc: "Tailored creative pacing for skincare routines, beauty/cosmetics shade demos, and pet-parent product hooks where visual demonstration drives thumb-stop rates.",
              },
              {
                title: "Human Direction, Not Raw AI Slop",
                desc: "Scripts, hooks, visual transitions, captions, and audio mixes are directed and reviewed by a human creative specialist before delivery.",
              },
              {
                title: "Zero Shipping Friction",
                desc: "Send your store URL, product photos, and angle priorities. No physical inventory shipping or multi-week creator outreach required.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-card rounded-2xl p-6">
                <h2 className="text-base font-semibold text-[#F5F2EB] mb-2">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Sample Advertisement Showcases */}
        <section id="samples" className="py-20 border-t border-white/[0.08] bg-[#09090B]">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-12">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Demonstrated Output
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Sample Ad Showcases
              </h2>
              <p className="text-sm text-[#9C968B]">
                Working 9:16 sample video advertisements produced to demonstrate hook pacing, visual clarity, and niche storytelling across skincare, beauty, and pet products.
              </p>
            </div>

            <div className="space-y-8">
              {sampleAds.map((sample) => (
                <SampleVideoPlayer key={sample.id} sample={sample} />
              ))}
            </div>
          </div>
        </section>

        {/* Production Workflow */}
        <section className="py-20 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="text-left mb-12">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                48–72 Hour Pipeline
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                How Your Pack Moves From Brief to Ad Account
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
              {[
                {
                  step: "01",
                  title: "Product & Angle Intake",
                  desc: "Submit your brand URL, product benefits, target demographic, and reference links via the brief form.",
                },
                {
                  step: "02",
                  title: "Hook Scripting",
                  desc: "We craft 3 distinct scroll-stopping hook angles and structured visual beats around your primary customer objections.",
                },
                {
                  step: "03",
                  title: "Production & Human QA",
                  desc: "AI-assisted generation combined with human editing, native captioning, sound design, and visual quality control.",
                },
                {
                  step: "04",
                  title: "Delivery & Revision",
                  desc: "Receive 5 ready-to-launch 9:16 MP4 files within 48–72 hours of invoice confirmation, plus 1 revision round.",
                },
              ].map((s) => (
                <div key={s.step} className="surface-card rounded-2xl p-6">
                  <span className="text-sm font-mono text-[#C9A24D] font-semibold block mb-3">{s.step}</span>
                  <h3 className="text-base font-semibold text-[#F5F2EB] mb-2">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing + Delivery & Revision Policy */}
        <section id="pricing" className="py-20 border-t border-white/[0.08] bg-[#09090B]">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 grid lg:grid-cols-12 gap-8 items-stretch text-left">
            {/* Starter Pack Card */}
            <div className="lg:col-span-7 rounded-2xl border border-[#C9A24D]/45 bg-[#111114] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-6 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C9A24D] block mb-1">
                      US E-Commerce Offer
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                      UGC Starter Pack
                    </h2>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold text-[#E5C883]">$200</span>
                    <span className="text-xs font-mono text-[#9C968B]">USD / pack</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 text-sm text-[#F5F2EB]/90">
                  {[
                    "5 complete creator-style 9:16 video advertisements (MP4)",
                    "3 distinct creative hooks to test multiple paid-social angles",
                    "48–72-hour delivery turnaround upon invoice confirmation",
                    "1 revision round included (captions, pacing, or hook refinements)",
                    "Human art direction, sound balancing, and platform-native captions",
                    "Commercial-safe audio and clean exports for Meta, TikTok & Shorts",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="#brief-form"
                className="w-full btn-gold py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Submit Brief for $200 Starter Pack</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Delivery, Revision & Payment Policy */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-[#C9A24D] mb-2">
                  <Clock className="w-4 h-4" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">
                    Delivery Timeline
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">
                  First cuts for all 5 advertisements are delivered via a private download link within <strong className="text-[#F5F2EB]">48–72 hours</strong> after your brief is approved and payment is confirmed.
                </p>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-[#C9A24D] mb-2">
                  <RefreshCw className="w-4 h-4" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">
                    Revision Policy
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">
                  Every Starter Pack includes <strong className="text-[#F5F2EB]">1 structured revision round</strong> covering text overlays, hook phrasing, pacing trims, or audio balancing—delivered within 24 hours of feedback.
                </p>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-[#C9A24D] mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">
                    Supported Payment Methods
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">
                  No automated card checkout is processed on this site. After brief review, we send an official <strong className="text-[#F5F2EB]">LumeFlow Creative by LaunchStack</strong> invoice payable via <strong className="text-[#F5F2EB]">Wise</strong> or <strong className="text-[#F5F2EB]">PayPal</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Order / Production Brief Form */}
        <section id="brief-form" className="py-20 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="mx-auto max-w-4xl px-6 sm:px-8 text-left">
            <div className="mb-10">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Production Intake
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Submit Your UGC Production Brief
              </h2>
              <p className="text-sm text-[#9C968B]">
                Provide your product details and ad preferences below. We review every brief within 24 hours and send your LumeFlow Creative by LaunchStack invoice via Wise or PayPal before production starts.
              </p>
            </div>

            <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-6 sm:p-10">
              {submittedId ? (
                <div className="py-8 text-center space-y-5">
                  <div className="mx-auto w-14 h-14 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#F5F2EB]">Production Brief Received</h3>
                  <p className="text-sm text-[#9C968B] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#F5F2EB]">{formData.contactName}</strong>. Your brief for{" "}
                    <strong className="text-[#F5F2EB]">{formData.brandName}</strong> is saved (Reference:{" "}
                    <code className="text-[#E5C883] font-mono">{submittedId}</code>). We will reply within 24 hours with creative confirmation and your{" "}
                    <strong className="text-[#F5F2EB]">{formData.paymentPreference}</strong> invoice.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="btn-outline-gold px-5 py-2.5 rounded-xl text-xs"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="ugc-website-hp">Leave blank</label>
                    <input
                      id="ugc-website-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website_hp}
                      onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                    />
                  </div>

                  {serverError && (
                    <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200 flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ugc-brand" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Brand Name *
                      </label>
                      <input
                        id="ugc-brand"
                        type="text"
                        required
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        placeholder="e.g. GlowDerm Labs"
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      />
                      {errors.brandName && <p className="text-[11px] text-rose-400 mt-1">{errors.brandName}</p>}
                    </div>

                    <div>
                      <label htmlFor="ugc-contact" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Contact Name *
                      </label>
                      <input
                        id="ugc-contact"
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        placeholder="e.g. Jordan Miller"
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      />
                      {errors.contactName && <p className="text-[11px] text-rose-400 mt-1">{errors.contactName}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ugc-email" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="ugc-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="founder@yourbrand.com"
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      />
                      {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="ugc-website" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Store or Product Website *
                      </label>
                      <input
                        id="ugc-website"
                        type="text"
                        required
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://yourbrand.com/products/hero"
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      />
                      {errors.website && <p className="text-[11px] text-rose-400 mt-1">{errors.website}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="ugc-niche" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Product Niche
                      </label>
                      <select
                        id="ugc-niche"
                        value={formData.niche}
                        onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-3.5 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      >
                        <option value="Skincare">Skincare</option>
                        <option value="Beauty">Beauty &amp; Cosmetics</option>
                        <option value="Pet Products">Pet Products</option>
                        <option value="Wellness & DTC">Wellness &amp; Other DTC</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="ugc-ad-pref" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Advertising Preferences
                      </label>
                      <select
                        id="ugc-ad-pref"
                        value={formData.advertisingPreferences}
                        onChange={(e) => setFormData({ ...formData, advertisingPreferences: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-3.5 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      >
                        <option value="TikTok & Meta Reels (9:16)">TikTok &amp; Meta Reels (9:16)</option>
                        <option value="Meta Direct-Response Focus">Meta Direct-Response Focus</option>
                        <option value="TikTok Spark-Style Native">TikTok Native / Spark Style</option>
                        <option value="YouTube Shorts + Reels Mix">YouTube Shorts + Reels Mix</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="ugc-payment" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Preferred Invoice Method
                      </label>
                      <select
                        id="ugc-payment"
                        value={formData.paymentPreference}
                        onChange={(e) => setFormData({ ...formData, paymentPreference: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-[#09090B] px-3.5 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                      >
                        <option value="Wise">Wise (USD Transfer / Invoice)</option>
                        <option value="PayPal">PayPal Invoice</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ugc-product-details" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                      Product Details &amp; Key Selling Points *
                    </label>
                    <textarea
                      id="ugc-product-details"
                      rows={3}
                      required
                      value={formData.productDetails}
                      onChange={(e) => setFormData({ ...formData, productDetails: e.target.value })}
                      placeholder="Describe the SKU(s), core ingredients or materials, pricing, and main objections you want addressed..."
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                    />
                    {errors.productDetails && <p className="text-[11px] text-rose-400 mt-1">{errors.productDetails}</p>}
                  </div>

                  <div>
                    <label htmlFor="ugc-audience" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                      Target Audience *
                    </label>
                    <textarea
                      id="ugc-audience"
                      rows={2}
                      required
                      value={formData.targetAudience}
                      onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                      placeholder="e.g. US women 24–42 with sensitive skin looking for fragrance-free daily hydration..."
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                    />
                    {errors.targetAudience && <p className="text-[11px] text-rose-400 mt-1">{errors.targetAudience}</p>}
                  </div>

                  <div>
                    <label htmlFor="ugc-creative-req" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                      Creative Requirements &amp; Hooks *
                    </label>
                    <textarea
                      id="ugc-creative-req"
                      rows={3}
                      required
                      value={formData.creativeRequirements}
                      onChange={(e) => setFormData({ ...formData, creativeRequirements: e.target.value })}
                      placeholder="Share desired tone, problem/solution angles, offers/CTA text, or do-not-say compliance rules..."
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                    />
                    {errors.creativeRequirements && (
                      <p className="text-[11px] text-rose-400 mt-1">{errors.creativeRequirements}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ugc-refs" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                      Reference Links / Asset Folder (Optional)
                    </label>
                    <input
                      id="ugc-refs"
                      type="text"
                      value={formData.referenceLinks}
                      onChange={(e) => setFormData({ ...formData, referenceLinks: e.target.value })}
                      placeholder="Google Drive / Dropbox brand assets or TikTok reference URLs"
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:border-[#C9A24D] focus:outline-none"
                    />
                  </div>

                  <p className="text-xs text-[#9C968B] rounded-xl border border-white/[0.06] bg-[#09090B] p-3.5">
                    <strong className="text-[#E5C883]">Payment Note:</strong> Submitting this brief does not charge a card. Once we confirm scope, we send a <strong className="text-[#F5F2EB]">LumeFlow Creative by LaunchStack</strong> invoice payable via <strong className="text-[#F5F2EB]">Wise</strong> or <strong className="text-[#F5F2EB]">PayPal</strong>.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-gold py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit UGC Production Brief</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-t border-white/[0.08] bg-[#09090B]">
          <div className="mx-auto max-w-4xl px-6 sm:px-8 text-left">
            <h2
              className="text-3xl font-semibold text-[#F5F2EB] mb-8"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              UGC Ads FAQ
            </h2>
            <div className="space-y-4">
              {ugcFaqs.map((item) => (
                <div key={item.q} className="surface-card rounded-2xl p-6">
                  <h3 className="text-sm sm:text-base font-semibold text-[#F5F2EB] mb-2">{item.q}</h3>
                  <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center">
            <h2
              className="text-2xl sm:text-4xl font-semibold text-[#F5F2EB] mb-4"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Ready to Test 3 New Creative Angles This Week?
            </h2>
            <p className="text-sm text-[#9C968B] mb-8 max-w-xl mx-auto">
              Start with the $200 Starter Pack (5 video ads, 48–72h turnaround) or email our creative team directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link href="#brief-form" className="btn-gold px-7 py-3.5 rounded-xl text-sm">
                Start UGC Brief ($200)
              </Link>
              <a
                href="mailto:official.launchstack@gmail.com"
                className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm"
              >
                official.launchstack@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
