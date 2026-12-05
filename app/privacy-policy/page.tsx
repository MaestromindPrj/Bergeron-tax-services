import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Bergeron Tax Services, including how we handle personal information and SMS messaging consent.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-darkSlate">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-[#071D49] text-white pt-36 pb-16 md:pt-40 md:pb-20">
          <div className="max-w-[900px] mx-auto px-6">
            <Link
              href="/"
              className="inline-flex items-center text-xs font-semibold text-gold hover:text-white transition-colors mb-5 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transition-transform group-hover:-translate-x-1" />
              Back to Homepage
            </Link>
            <div className="flex items-center gap-2 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>LEGAL &amp; COMPLIANCE</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Effective Date: January 1, {SITE_CONFIG.copyrightYear} • {SITE_CONFIG.name}
            </p>
          </div>
        </section>

        {/* Policy Body */}
        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-[900px] mx-auto px-6 space-y-8 text-secondaryText text-sm sm:text-base leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-navy mb-3">1. Who We Are</h2>
              <p>
                {SITE_CONFIG.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) provides tax preparation, tax resolution, audit representation, and proactive tax planning services. We are committed to protecting the privacy and confidentiality of your personal and financial information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">2. Information We Collect</h2>
              <p className="mb-3">
                When you schedule an appointment, interact with our website chat widget, or contact us by email, we may collect information you voluntarily provide, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Your name, email address, and phone number</li>
                <li>Details about your tax inquiry or appointment request</li>
                <li>Technical data such as browser type or pages visited for site performance</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">3. How We Use Your Information</h2>
              <p className="mb-3">We use the information you provide solely to:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Respond to your tax questions and consultation requests</li>
                <li>Send appointment confirmations, reminders, and service-related updates</li>
                <li>Deliver requested tax preparation and resolution services</li>
              </ul>
            </div>

            <div className="bg-lightGrey border border-slate-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-navy mb-3">
                4. SMS Messaging &amp; Mobile Information Privacy
              </h2>
              <p className="text-darkSlate font-medium mb-3">
                No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
              </p>
              <p className="mb-2">
                By providing your phone number and opting in through our website chat widget, you agree to receive conversational and appointment-related SMS messages from {SITE_CONFIG.name}.
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Opt Out:</strong> You can cancel SMS notifications at any time by replying <strong>STOP</strong>.</li>
                <li><strong>Help:</strong> Reply <strong>HELP</strong> for assistance, or email us at{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-navy font-semibold underline hover:text-gold">
                    {SITE_CONFIG.email}
                  </a>.
                </li>
                <li><strong>Rates:</strong> Message and data rates may apply. Message frequency varies.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">5. No Sale or Purchase of Leads</h2>
              <p>
                {SITE_CONFIG.name} does not buy, sell, rent, or trade personal contact lists or leads with third parties. All client communications are initiated directly through your voluntary request or opt-in.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">6. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or how your information is handled, please contact {SITE_CONFIG.name} at{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-navy font-semibold underline hover:text-gold">
                  {SITE_CONFIG.email}
                </a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
