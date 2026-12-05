import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and SMS Messaging Terms & Conditions for Bergeron Tax Services.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfServicePage() {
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
              <FileText className="w-4 h-4" />
              <span>LEGAL &amp; COMPLIANCE</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Effective Date: January 1, {SITE_CONFIG.copyrightYear} • {SITE_CONFIG.name}
            </p>
          </div>
        </section>

        {/* Terms Body */}
        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-[900px] mx-auto px-6 space-y-8 text-secondaryText text-sm sm:text-base leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-navy mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the {SITE_CONFIG.name} website ({SITE_CONFIG.meta.url}), scheduling a consultation, or communicating with us via our website chat widget, you agree to these Terms of Service and our{" "}
                <Link href="/privacy-policy" className="text-navy font-semibold underline hover:text-gold">
                  Privacy Policy
                </Link>.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">2. Informational Purpose &amp; Engagement</h2>
              <p>
                The content on this website is provided for general informational and educational purposes only and does not constitute formal tax, legal, or accounting advice. A formal client engagement begins only after a mutual written agreement is established with {SITE_CONFIG.name}.
              </p>
            </div>

            <div className="bg-lightGrey border border-slate-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-navy mb-3">
                3. SMS Messaging Terms &amp; Conditions
              </h2>
              <p className="mb-3">
                When you opt in to receive text messages from {SITE_CONFIG.name} through our website chat widget:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Program Description:</strong> Messages may include appointment confirmations, consultation reminders, responses to your tax inquiries, and service notifications.</li>
                <li><strong>Message Frequency:</strong> Message frequency varies depending on your inquiry and scheduled appointments.</li>
                <li><strong>Fees:</strong> Message and data rates may apply according to your mobile carrier plan.</li>
                <li><strong>Opt-Out Instructions:</strong> You may opt out at any time by replying <strong>STOP</strong>, <strong>END</strong>, <strong>CANCEL</strong>, <strong>QUIT</strong>, or <strong>UNSUBSCRIBE</strong>. After opting out, you will receive one final confirmation message and no further SMS messages.</li>
                <li><strong>Support / Help:</strong> Reply <strong>HELP</strong> or <strong>INFO</strong> for assistance, or contact{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-navy font-semibold underline hover:text-gold">
                    {SITE_CONFIG.email}
                  </a>.
                </li>
                <li><strong>Carrier Liability:</strong> Mobile carriers are not liable for delayed or undelivered messages.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">4. Intellectual Property</h2>
              <p>
                All content, branding, text, and materials on this website are the property of {SITE_CONFIG.name} and may not be reproduced or distributed without prior written permission.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy mb-3">5. Contact Information</h2>
              <p>
                For questions regarding these Terms of Service, contact {SITE_CONFIG.name} at{" "}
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
