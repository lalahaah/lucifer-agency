"use client";

import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/constants";

// Two identical halves so the -50% scroll loop is seamless on wide screens
const HALF = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

export default function Clients() {
  const logosForAnimation = [...HALF, ...HALF];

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
              <div className="flex w-max animate-scroll-left gap-12 md:gap-16">
                {logosForAnimation.map((logo, index) => (
                  <div
                    key={`${logo.slug}-${index}`}
                    className="relative flex-shrink-0 h-16 w-32 bg-white border border-gray-300 rounded"
                  >
                    <Image
                      src={logo.logo}
                      alt={logo.name}
                      fill
                      sizes="128px"
                      loading="eager"
                      className="object-contain p-3 brightness-0 opacity-50 hover:opacity-100 transition"
                    />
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
