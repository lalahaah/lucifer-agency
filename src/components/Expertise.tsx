"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

export default function Expertise() {
  return (
    <section className="py-16 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-12 md:gap-16">
          {/* Left side - Label and divider */}
          <div className="flex items-start gap-6 md:gap-8 flex-shrink-0">
            <div className="h-80 border-r border-gray-300"></div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest pt-4 whitespace-nowrap writing-vertical">
              WHAT WE DO
            </p>
          </div>

          {/* Right side - Cards grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
              {EXPERTISE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col gap-4"
                >
                  {/* Icon */}
                  <div className="w-10 h-10 border-2 border-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm text-gray-600">◎</span>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide mb-3">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
