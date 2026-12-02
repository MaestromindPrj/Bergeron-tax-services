"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Mail,
  MessageSquare,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import dynamic from "next/dynamic";
import { SITE_CONFIG } from "@/lib/config";

const CalendlyModal = dynamic(
  () => import("@/components/ui/CalendlyModal").then((mod) => mod.CalendlyModal),
  { ssr: false }
);

export const Contact: React.FC = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  React.useEffect(() => {
    const handleHash = () => {
      if (typeof window !== "undefined") {
        const hash = window.location.hash;
        if (hash === "#calendly" || hash === "#schedule") {
          setIsCalendlyOpen(true);
        } else if (hash === "#contact" || hash === "#contact-form") {
          setTimeout(() => {
            const target =
              document.getElementById("contact-form") ||
              document.getElementById("contact");
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 300);
        }
      }
    };

    const handleCustomOpen = () => setIsCalendlyOpen(true);

    handleHash();
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("open-calendly", handleCustomOpen);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("open-calendly", handleCustomOpen);
    };
  }, []);

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#071D49] text-white scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-gold uppercase block mb-3">
            TWO WAYS TO CONNECT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.18] mb-4">
            Let&apos;s Discuss Your Tax Situation.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Choose the method that works best for you: book a 30-minute appointment directly on Bruce&apos;s live calendar, or message us directly via live chat or email.
          </p>
        </div>

        {/* Two-Column Grid: Left Calendly Appointment Card, Right Direct Contact & Live Chat Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Card 1 (Left): Direct Appointment Booking on Calendly - Full Orange Card */}
          <div className="lg:col-span-6 bg-[#E48900] text-navy rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-[#E48900] flex flex-col justify-between relative group transition-all duration-200">
            <div>
              {/* Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-gold text-xs font-bold uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  INSTANT APPOINTMENT
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-950 bg-white/70 px-2.5 py-0.5 rounded-full border border-emerald-600/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                  Live Calendar
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight mb-3">
                Book a 30-Minute Review
              </h3>
              <p className="text-navy/85 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                Pick a date and time directly on Bruce&apos;s live schedule for a confidential, one-on-one consultation regarding your tax resolution, unfiled returns, or tax planning needs.
              </p>

              {/* Bruce Bergeron Host Profile Highlight */}
              <div className="bg-[#071D49] text-white rounded-2xl p-4 sm:p-5 mb-6 flex items-center gap-4 border border-gold/30">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 border-gold/50">
                  <Image
                    src="/assets/images/about-portrait.jpg"
                    alt="Bruce Bergeron - Experienced Tax Professional"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-bold text-sm sm:text-base tracking-tight truncate">
                    Bruce Bergeron
                  </h4>
                  <p className="text-gold text-xs font-semibold tracking-wide truncate">
                    Experienced Tax Professional Since 2012
                  </p>
                  <p className="text-blue-100/80 text-xs mt-1 truncate">
                    Confidential • Personalized • Solution-Focused
                  </p>
                </div>
              </div>

              {/* Benefit Bullet Points */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-navy">
                      30-Minute Confidential Session
                    </h5>
                    <p className="text-navy/80 text-xs leading-relaxed font-medium">
                      Zero obligation. We will review your notices, letters, or tax questions thoroughly.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-navy">
                      Instant Confirmation &amp; Reminders
                    </h5>
                    <p className="text-navy/80 text-xs leading-relaxed font-medium">
                      Calendar invites and meeting links are automatically generated and sent to your email.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-navy">
                      Clear Actionable Next Steps
                    </h5>
                    <p className="text-navy/80 text-xs leading-relaxed font-medium">
                      Walk away with an honest assessment of your IRS or state resolution options.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendly Action Button - Opens Modal Overlay */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsCalendlyOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#071D49] hover:bg-navy-light text-white font-bold text-sm sm:text-base transition-colors active:scale-[0.99] group/btn cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-gold" />
                <span>Select a Time</span>
              </button>

              <p className="text-center text-xs text-navy/80 mt-3 font-medium">
                Free initial review • Live calendar modal overlay
              </p>
            </div>
          </div>

          {/* Card 2 (Right): Direct Contact & Live Chat (No phone-collecting form per A2P chat widget compliance) */}
          <div
            id="contact-form"
            className="lg:col-span-6 bg-white text-darkSlate rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200 shadow-xl flex flex-col justify-between scroll-mt-28"
          >
            <div>
              {/* 1. Small Label */}
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-gold text-xs font-bold uppercase tracking-wider">
                  <MessageSquare className="w-3.5 h-3.5 text-gold" />
                  DIRECT CONTACT &amp; LIVE CHAT
                </span>
              </div>

              {/* 2. Heading & 3. Description */}
              <h3 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight mb-3">
                Have a Quick Question?
              </h3>
              <p className="text-secondaryText text-sm sm:text-base leading-relaxed mb-6">
                Have questions about your tax situation? Connect with Bruce directly through live chat or email. Every inquiry receives personal attention.
              </p>

              {/* 4. Prominent Dark Navy Live Chat Card */}
              <div className="bg-[#071D49] text-white rounded-2xl p-6 mb-5 border border-white/10">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gold text-navy flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white tracking-tight mb-1">
                      Chat with our team
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Message us directly via the live chat widget in the bottom-right corner for quick answers or SMS updates.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const widget = document.querySelector("chat-widget") as HTMLElement | null;
                    const launcher = widget?.shadowRoot?.querySelector("button") as HTMLButtonElement | null;
                    if (launcher) {
                      launcher.click();
                    } else {
                      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold border-2 border-gold hover:bg-transparent text-navy hover:text-gold font-bold text-sm transition-all cursor-pointer group/chat"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4 text-current transition-transform group-hover/chat:translate-x-1" />
                </button>
              </div>

              {/* 5. Compact Horizontal Contact Rows */}
              <div className="space-y-3 mb-6">
                {/* Email Bruce Row */}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center justify-between gap-3 bg-lightGrey hover:bg-lightGrey-hover rounded-xl px-4 py-3.5 border border-slate-200/90 transition-colors group/row"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-secondaryText">
                        Email Bruce
                      </span>
                      <span className="block text-sm font-semibold text-navy group-hover/row:text-gold transition-colors truncate">
                        {SITE_CONFIG.email}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-navy group-hover/row:text-gold group-hover/row:translate-x-0.5 transition-all flex-shrink-0" />
                </a>

                {/* Connect on LinkedIn Row */}
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 bg-lightGrey hover:bg-lightGrey-hover rounded-xl px-4 py-3.5 border border-slate-200/90 transition-colors group/row"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-secondaryText">
                        Connect on LinkedIn
                      </span>
                      <span className="block text-sm font-semibold text-navy group-hover/row:text-gold transition-colors truncate">
                        View Bruce Bergeron&apos;s Profile
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-navy group-hover/row:text-gold group-hover/row:translate-x-0.5 transition-all flex-shrink-0" />
                </a>
              </div>
            </div>

            {/* 7. Confidentiality Note & Compliance Links */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-secondaryText">
                <span>Strictly confidential • Your information is never shared.</span>
                <div className="flex items-center gap-4 font-semibold text-navy">
                  <Link href="/privacy-policy" className="hover:text-gold underline underline-offset-4 transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms-of-service" className="hover:text-gold underline underline-offset-4 transition-colors">
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendly Booking Modal Overlay */}
      {isCalendlyOpen && (
        <CalendlyModal
          isOpen={isCalendlyOpen}
          onClose={() => setIsCalendlyOpen(false)}
        />
      )}
    </section>
  );
};
