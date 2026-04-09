"use client";

import { CLIENT_LOGOS } from "@/lib/constants";

export default function Clients() {
  const logosForAnimation = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="border-t border-b border-gray-300 py-16 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-12 md:gap-16">
          {/* Left side - Label */}
          <div className="flex items-center gap-6 md:gap-8 flex-shrink-0">
            <div className="h-20 border-r border-gray-300"></div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest whitespace-nowrap writing-vertical">
              OUR CLIENTS
            </p>
          </div>

          {/* Right side - Logos with animation */}
          <div className="flex-1 overflow-hidden">
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll-left gap-12 md:gap-16">
                {logosForAnimation.map((logo, index) => (
                  <div
                    key={`${logo.slug}-${index}`}
                    className="flex-shrink-0 h-16 w-32 bg-white border border-gray-300 rounded flex items-center justify-center"
                  >
                    <span className="text-xs font-normal text-gray-600 text-center px-2">
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
