"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown, Stethoscope, GraduationCap } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
  badge?: string;
  children?: {
    label: string;
    href: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "DentalOS",
        href: "/dental-os",
        description: "Clinic management, charting, schedules & itemized billing.",
        icon: Stethoscope,
      },
      {
        label: "SchoolOS",
        href: "/school-os",
        description: "Institutional administration, parent portal & fee ledgers.",
        icon: GraduationCap,
      },
    ],
  },
  {
    label: "UGC Ads",
    href: "/ugc-ads",
    badge: "US DTC",
  },
  {
    label: "LumeFlow Creative",
    href: "/creative-services",
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const open = openPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-4">
      <nav
        aria-label="Main navigation"
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-[#C9A24D]/25 bg-[#09090B]/92 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "border-white/[0.08] bg-[#111114]/80 backdrop-blur-md"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 sm:px-6">
          {/* Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F5F2EB] group"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#C9A24D]/45 bg-[#18181C]">
              <span className="h-2 w-2 rounded-xs bg-[#C9A24D] transition-transform duration-300 group-hover:rotate-45" />
            </span>
            <span className="tracking-[-0.02em]">
              Launch<span className="text-[#C9A24D]">Stack</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:gap-1.5 md:flex">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs lg:text-sm font-medium transition-colors ${
                        active
                          ? "text-[#F5F2EB] bg-[#18181C] border border-[#C9A24D]/25"
                          : "text-[#9C968B] hover:text-[#F5F2EB] hover:bg-white/[0.04]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          productsOpen ? "rotate-180 text-[#C9A24D]" : "text-[#9C968B]"
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full left-0 mt-2 w-80 rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-3 shadow-2xl z-50"
                        >
                          <div className="px-3 py-2 border-b border-white/[0.08] mb-2 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9C968B]">
                              Vertical SaaS Systems
                            </span>
                            <Link
                              href="/products"
                              onClick={() => setProductsOpen(false)}
                              className="text-[11px] text-[#C9A24D] hover:text-[#E5C883] font-medium"
                            >
                              All Products &rarr;
                            </Link>
                          </div>

                          <div className="space-y-1">
                            {item.children.map((prod) => {
                              const ProdIcon = prod.icon;
                              return (
                                <Link
                                  key={prod.href}
                                  href={prod.href}
                                  onClick={() => setProductsOpen(false)}
                                  className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#18181C]"
                                >
                                  <div className="p-2 rounded-lg bg-[#18181C] border border-[#C9A24D]/25 text-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-[#09090B] transition-colors">
                                    <ProdIcon className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-semibold text-[#F5F2EB] group-hover:text-[#E5C883]">
                                        {prod.label}
                                      </span>
                                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                                        Live
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-[#9C968B] line-clamp-1 mt-0.5">
                                      {prod.description}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs lg:text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#F5F2EB] bg-[#18181C] border border-[#C9A24D]/25"
                      : "text-[#9C968B] hover:text-[#F5F2EB] hover:bg-white/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#C9A24D]/15 text-[#E5C883] border border-[#C9A24D]/30 font-mono">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact"
              className="btn-gold rounded-xl px-4 py-2 text-xs lg:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181C] md:hidden text-[#F5F2EB] hover:border-[#C9A24D]/40 transition-colors"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden md:hidden border-t border-white/10"
            >
              <div className="space-y-1.5 px-4 py-5 bg-[#09090B] rounded-b-2xl text-left">
                {navLinks.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <Link
                      href={item.href}
                      onClick={() => setOpenPath(null)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-[#18181C] text-[#F5F2EB] border border-[#C9A24D]/30"
                          : "text-[#9C968B] hover:bg-[#111114] hover:text-[#F5F2EB]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C9A24D]/15 text-[#E5C883] border border-[#C9A24D]/30 font-mono">
                          {item.badge}
                        </span>
                      )}
                    </Link>

                    {item.children && (
                      <div className="pl-4 space-y-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setOpenPath(null)}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-[#9C968B] hover:text-[#F5F2EB] hover:bg-[#111114]"
                          >
                            <span>{sub.label}</span>
                            <span className="text-[10px] font-mono text-[#C9A24D]">Product</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <div className="pt-3 flex flex-col gap-2.5">
                  <Link
                    href="/contact"
                    onClick={() => setOpenPath(null)}
                    className="w-full btn-gold rounded-xl px-4 py-3 text-sm inline-flex items-center justify-center gap-2"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/booking"
                    onClick={() => setOpenPath(null)}
                    className="w-full btn-outline-gold rounded-xl px-4 py-2.5 text-xs inline-flex items-center justify-center"
                  >
                    Book Engineering Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
