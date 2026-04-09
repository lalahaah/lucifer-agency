"use client";

import { CLIENT_LOGOS } from "@/lib/constants";

export default function Clients() {
  const logosForAnimation = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="border-t border-b border-gray-200 py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">
          Our Clients
        </p>
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-left gap-16">
            {logosForAnimation.map((logo, index) => (
              <div
                key={`${logo.slug}-${index}`}
                className="flex-shrink-0 h-20 w-40 bg-gray-100 rounded flex items-center justify-center"
              >
                <span className="text-sm font-semibold text-gray-600">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
