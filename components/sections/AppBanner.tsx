"use client";

import React from "react";
import Image from "next/image";

export const AppBanner: React.FC = () => {
  return (
    <section
      id="mobile-app"
      className="relative py-16 md:py-20 bg-white text-darkSlate overflow-hidden border-t border-slate-100"
    >
      {/* Curved Orange Accent Backdrop anchored flush to bottom-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-[340px] h-[300px] sm:w-[460px] sm:h-[400px] lg:w-[46%] lg:h-[85%] rounded-tl-[100%] bg-[#F09300] z-0"
      />

      <div className="max-w-[1380px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy & Store Badges */}
          <div className="lg:col-span-7 relative z-10">
            <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-gold-deep uppercase block mb-3">
              DOWNLOAD OUR MOBILE APP
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-[48px] font-bold tracking-tight text-navy leading-[1.12] mb-5">
              Bergeron Tax Services,
              <br />
              Right in Your Pocket.
            </h2>

            <p className="text-secondaryText text-base md:text-lg leading-relaxed max-w-xl mb-8">
              Track your tax resolution progress, upload documents securely, and stay connected with Bruce directly from your smartphone.
            </p>

            {/* Store Badges */}
            <div className="grid grid-cols-2 sm:inline-grid sm:grid-cols-2 gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Google Play Badge (Live) */}
              <a
                href="https://play.google.com/store/apps/details?id=com.bergerontaxservices.app&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                className="inline-flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3.5 bg-[#071D49] hover:bg-[#0D2B66] text-white rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 border border-white/10 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 w-full"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#34A853"
                    d="M13.85 11.45L4.45 2.05C4.12 1.72 3.63 1.66 3.24 1.88L16.75 9.65L13.85 11.45Z"
                  />
                  <path
                    fill="#4285F4"
                    d="M3.24 1.88C2.94 2.05 2.75 2.38 2.75 2.77V21.23C2.75 21.62 2.94 21.95 3.24 22.12L13.85 12L3.24 1.88Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M13.85 12L3.24 22.12C3.63 22.34 4.12 22.28 4.45 21.95L16.75 14.35L13.85 12Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M20.57 10.92L16.75 9.65L13.85 12L16.75 14.35L20.57 13.08C21.38 12.62 21.38 11.38 20.57 10.92Z"
                  />
                </svg>
                <div>
                  <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-gold leading-none mb-0.5 sm:mb-1 whitespace-nowrap">
                    Get It On
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white leading-tight whitespace-nowrap">
                    Google Play
                  </span>
                </div>
              </a>

              {/* Apple App Store Badge (Live) */}
              <a
                href="https://apps.apple.com/in/app/bergeron-tax-services/id6842262746"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="inline-flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3.5 bg-[#071D49] hover:bg-[#0D2B66] text-white rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 border border-white/10 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 w-full"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-white flex-shrink-0"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
                <div>
                  <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-gold leading-none mb-0.5 sm:mb-1 whitespace-nowrap">
                    Get It On
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white leading-tight whitespace-nowrap">
                    App Store
                  </span>
                </div>
              </a>
            </div>

            <p className="text-xs text-slate-500 font-semibold mt-4">
              Available now for Android and iOS devices.
            </p>
          </div>

          {/* Right Column: iPhone Frame Mockup */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative z-10 w-[250px] sm:w-[270px]">
              {/* Outer iPhone Chassis */}
              <div className="relative bg-[#0f172a] rounded-[42px] p-[9px] shadow-[0_24px_50px_-12px_rgba(7,29,73,0.38)] ring-1 ring-white/20">
                {/* Screen Container */}
                <div className="relative bg-white rounded-[34px] overflow-hidden">
                  {/* Dynamic Island Pill */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[72px] h-[18px] bg-[#0f172a] rounded-full z-10 pointer-events-none flex items-center justify-end pr-2">
                    <span className="w-2 h-2 rounded-full bg-[#1e293b] ring-1 ring-slate-700" />
                  </div>

                  {/* App Screen Image */}
                  <Image
                    src="/images/app-mockup.png"
                    alt="Bergeron Tax Services Mobile App Preview"
                    width={390}
                    height={844}
                    className="w-full h-auto block select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
