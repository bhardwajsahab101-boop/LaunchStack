"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Info,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

type SpecProject = {
  id: string;
  category: "Skincare" | "Makeup & Beauty" | "Pet Products";
  title: string;
  badge: "Concept Demo";
  conceptHeadline: string;
  description: string;
  visualHook: string;
  storyboard: { phase: string; description: string; duration: string }[];
  videoUrl: string;
  fallbackVideoUrl: string;
  imagePoster: string;
  drivePreviewUrl: string;
  creatorHandle: string;
  audioTrack: string;
};

const specProjects: SpecProject[] = [
  {
    id: "concept-skincare-hydration",
    category: "Skincare",
    title: "Barrier Hydration Routine",
    badge: "Concept Demo",
    conceptHeadline: "Daily Moisture Barrier & Deep Hydration Demo",
    description:
      "A conversational UGC-style vanity demonstration highlighting lightweight texture absorption and clean moisture finish without greasy residue.",
    visualHook: '"Does your skin ever feel dry even after moisturizing?" — Candid mirror check with instant hydration payoff',
    storyboard: [
      { phase: "00–03s Hook", description: "Candid mirror check showing bare morning skin; creator asks relatable hydration question.", duration: "3s" },
      { phase: "03–08s Texture Demo", description: "Smooth moisturizer application, demonstrating water-light texture absorption.", duration: "5s" },
      { phase: "08–13s Routine Context", description: "Creator gently massages moisturizer in, smiling naturally under bathroom lighting.", duration: "5s" },
      { phase: "13–18s Call to Action", description: "Calm, hydrated skin held next to product with subtle non-intrusive bundle prompt.", duration: "5s" },
    ],
    videoUrl: "/videos/skincare-moisturizer.mp4",
    fallbackVideoUrl: "/videos/skincare-hydration.mp4",
    imagePoster: "/media/poster_skincare_moisturizer.png",
    drivePreviewUrl: "https://drive.google.com/file/d/1bb8ElEkykhny5fU8VX_bfafqDZKCIIFA/preview",
    creatorHandle: "@maya.skinroutine",
    audioTrack: "Clean Lo-Fi Bedroom Pop (Commercial Licensable)",
  },
  {
    id: "concept-makeup-blush",
    category: "Makeup & Beauty",
    title: "Everyday Pop of Color",
    badge: "Concept Demo",
    conceptHeadline: "Effortless Liquid Blush Glow & Quick Cheek Revival",
    description:
      "A vibrant creator beauty showcase demonstrating how a single drop of liquid blush revives dull makeup with an effortless, radiant flush.",
    visualHook: '"When my makeup feels a little dull..." — Holding the blush bottle with instant cheek dab',
    storyboard: [
      { phase: "00–03s Hook", description: "Creator smiles into camera: 'When my makeup feels a little dull, this is my secret pop of color.'", duration: "3s" },
      { phase: "03–08s Application", description: "Gentle dotting onto cheek apples with fingertip tap and seamless blending.", duration: "5s" },
      { phase: "08–13s Glow Payoff", description: "Natural light angle shift revealing radiant, sun-kissed flush that blends with skin.", duration: "5s" },
      { phase: "13–18s Call to Action", description: "Side-by-side cheek finish comparison with seasonal shade collection callout.", duration: "5s" },
    ],
    videoUrl: "/videos/makeup-blush.mp4",
    fallbackVideoUrl: "/videos/makeup-pop-of-color.mp4",
    imagePoster: "/media/poster_makeup_blush.png",
    drivePreviewUrl: "https://drive.google.com/file/d/1Nin9XvdxevJagr9M8xRSu7sAhyiqUiSn/preview",
    creatorHandle: "@chloe.beautyblend",
    audioTrack: "Upbeat Lo-Fi Summer Groove (Commercial Licensable)",
  },
  {
    id: "concept-pet-toy",
    category: "Pet Products",
    title: "Made for Playtime",
    badge: "Concept Demo",
    conceptHeadline: "Puppy-Tested Durable Bone Toy Living Room Engagement",
    description:
      "An engaging pet-parent demonstration showing an active golden retriever puppy excitedly interacting with a durable, plush floral bone toy.",
    visualHook: "Puppy locked eyes on the floral bone toy ready to pounce and play",
    storyboard: [
      { phase: "00–03s Hook", description: "Owner holds floral bone toy in front of attentive pup wagging tail with anticipation.", duration: "3s" },
      { phase: "03–09s Play Demo", description: "Puppy gleefully grabbing the bone toy, demonstrating texture chew resistance.", duration: "6s" },
      { phase: "09–14s Quality", description: "Close-up of durable reinforced stitching and pet-safe eco-friendly materials.", duration: "5s" },
      { phase: "14–18s Call to Action", description: "Content pup cuddling with toy on living room rug with first-order discount prompt.", duration: "4s" },
    ],
    videoUrl: "/videos/pet-dog-toy.mp4",
    fallbackVideoUrl: "/videos/pet-playtime.mp4",
    imagePoster: "/media/poster_pet_toy.png",
    drivePreviewUrl: "https://drive.google.com/file/d/12UW9881gmjqgQJ514MPEWODcWjxjHYoe/preview",
    creatorHandle: "@barkandbones",
    audioTrack: "Playful Acoustic Melody (Commercial Licensable)",
  },
];

function VideoCard({ project }: { project: SpecProject }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setVideoError(true));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start text-left">
      <div className="lg:col-span-5 w-full flex flex-col items-center">
        <div className="video-frame-vertical">
          <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#09090B]/85 text-[#E5C883] border border-[#C9A24D]/35">
              {project.badge}
            </span>
            <span className="text-[9px] font-mono text-[#F5F2EB] px-2 py-0.5 rounded bg-black/70">
              9:16
            </span>
          </div>

          {!videoError ? (
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.imagePoster}
              preload="metadata"
              playsInline
              loop
              muted={isMuted}
              onError={() => {
                if (videoRef.current && videoRef.current.getAttribute("src") !== project.fallbackVideoUrl) {
                  videoRef.current.src = project.fallbackVideoUrl;
                } else {
                  setVideoError(true);
                }
              }}
              className="w-full h-full object-cover cursor-pointer"
              onClick={togglePlay}
            />
          ) : (
            <div className="w-full h-full relative bg-[#09090B] flex flex-col items-center justify-center p-6 text-center">
              <Image
                src={project.imagePoster}
                alt={project.title}
                fill
                sizes="300px"
                className="object-cover opacity-40"
              />
              <div className="relative z-10 space-y-3">
                <p className="text-xs text-[#F5F2EB] font-semibold">{project.conceptHeadline}</p>
                <a
                  href={project.drivePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
                >
                  <span>Watch Google Drive Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between px-3 py-2 rounded-xl bg-[#09090B]/85 backdrop-blur-md border border-white/10 text-[#F5F2EB]">
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-center gap-1.5 text-xs font-semibold hover:text-[#E5C883] transition"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#C9A24D]" />}
              <span>{isPlaying ? "Pause" : "Play Concept Ad"}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="text-[#9C968B] hover:text-[#F5F2EB] transition p-1"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C9A24D]" />}
            </button>
          </div>
        </div>

        <p className="text-[11px] text-[#9C968B] font-mono text-center mt-3">
          Speculative concept demo &bull; {project.creatorHandle}
        </p>
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#C9A24D] font-semibold">
              {project.category}
            </span>
            <span className="text-[#9C968B]">&bull;</span>
            <span className="text-xs text-[#9C968B]">9:16 Vertical Video</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2EB] mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-[#E5C883] font-medium mb-4">
            {project.conceptHeadline}
          </p>

          <p className="text-sm text-[#9C968B] leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="p-4 rounded-xl bg-[#09090B] border border-[#C9A24D]/25 mb-6">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A24D] block mb-1">
              Visual Hook Strategy
            </span>
            <p className="text-xs text-[#F5F2EB] italic">{project.visualHook}</p>
          </div>

          <div className="space-y-2 mb-6">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9C968B] block">
              Storyboard Breakdown
            </span>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {project.storyboard.map((step) => (
                <div
                  key={step.phase}
                  className="p-3 rounded-lg bg-[#09090B] border border-white/[0.06] text-xs"
                >
                  <div className="flex items-center justify-between text-[#E5C883] font-mono font-semibold mb-1">
                    <span>{step.phase}</span>
                    <span className="text-[10px] text-[#9C968B]">{step.duration}</span>
                  </div>
                  <p className="text-[#9C968B] text-[11px] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#9C968B]">
            <span className="font-semibold text-[#F5F2EB]">Audio:</span> {project.audioTrack}
          </div>
          <Link
            href={`/contact?service=lumeflow-creative&project=${project.id}`}
            className="btn-gold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
          >
            <span>Discuss This Style</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CreativeServicesClient() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-20 max-w-6xl mx-auto px-6 sm:px-8 text-left atelier-grid">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-4">
            LumeFlow Creative &bull; LaunchStack Creative Division
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] mb-6 leading-[1.08] max-w-4xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            LumeFlow Creative: AI-Assisted Video Ads with Human Art Direction
          </h1>

          <p className="text-base sm:text-lg text-[#9C968B] max-w-2xl mb-9 leading-relaxed">
            We produce creator-style short-form video ads for direct-to-consumer e-commerce brands. Every video combines generative visual workflows with human creative review—allowing you to test fresh hooks without booking live production sets.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link href="/ugc-ads" className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2">
              <span>View US DTC UGC Ads ($200 Starter)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#spec-demos" className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm">
              Watch Concept Demos
            </Link>
          </div>

          <div className="mt-10 max-w-2xl p-4 rounded-xl bg-[#111114] border border-[#C9A24D]/30 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
            <p className="text-xs text-[#9C968B] leading-relaxed">
              <strong className="text-[#F5F2EB]">Transparent Creative Practice:</strong> Video examples on this page are clearly labeled as <em>Concept Demos</em> to demonstrate hook pacing and visual storytelling. We do not present speculative demos as commissioned client campaigns.
            </p>
          </div>
        </section>

        <section id="spec-demos" className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <div className="text-left mb-12">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Demonstrated Capability
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Working Concept Video Showcase
              </h2>
              <p className="text-[#9C968B] text-sm max-w-xl">
                Explore our spec video ads developed for skincare, makeup, and pet products.
              </p>
            </div>

            <div className="space-y-10">
              {specProjects.map((proj) => (
                <VideoCard key={proj.id} project={proj} />
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="py-20 max-w-6xl mx-auto px-6 sm:px-8 border-t border-white/[0.08]">
          <div className="text-left mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
              Workflow &amp; Delivery
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              4-Step Production Framework
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {[
              {
                step: "01",
                title: "Discover",
                deliverable: "Creative Direction Alignment",
                details: "We analyze your product link, core features, customer objections, and target buyer profile.",
              },
              {
                step: "02",
                title: "Develop",
                deliverable: "Script & Concept Deck",
                details: "We prepare 3 tailored hook angles and second-by-second scripts before visual generation begins.",
              },
              {
                step: "03",
                title: "Produce",
                deliverable: "Draft Video Cuts",
                details: "Generative workflows guided by human art directors, complete with sound design and captions.",
              },
              {
                step: "04",
                title: "Review & Deliver",
                deliverable: "High-Resolution 9:16 MP4s",
                details: "We apply your revision round, finalize audio levels, and deliver ad-ready vertical MP4s.",
              },
            ].map((st) => (
              <div key={st.step} className="surface-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-sm font-mono text-[#C9A24D] font-semibold block mb-3">{st.step}</span>
                  <h3 className="text-lg font-semibold text-[#F5F2EB] mb-2">{st.title}</h3>
                  <p className="text-xs text-[#9C968B] leading-relaxed mb-4">{st.details}</p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-[11px] font-mono text-[#E5C883]">
                  Deliverable: {st.deliverable}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="py-20 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-4xl mx-auto px-6 sm:px-8">
            <div className="rounded-2xl border border-[#C9A24D]/45 bg-[#111114] p-8 sm:p-10 text-left">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#C9A24D] block mb-1">
                    Commercial Flagship Package
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                    UGC Starter Pack
                  </h2>
                  <p className="text-xs text-[#9C968B] mt-1">5 Video Ads &bull; 3 Creative Hooks &bull; 48–72h Delivery</p>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold text-[#E5C883]">$200</span>
                  <span className="text-xs text-[#9C968B] font-mono">USD</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {[
                  "5 creator-style 9:16 vertical video ads",
                  "3 distinct hook angles for split testing",
                  "48–72-hour delivery upon invoice confirmation",
                  "1 structured revision round included",
                  "Human art director review & native captions",
                  "Wise & PayPal invoicing supported",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F2EB]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5">
                <Link href="/ugc-ads#brief-form" className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2">
                  <span>Order on UGC Ads Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact?service=lumeflow-creative" className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm">
                  General Creative Inquiry
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
