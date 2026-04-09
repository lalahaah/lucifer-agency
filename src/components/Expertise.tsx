"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

export default function Expertise() {
  return (
    <section className="py-16 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-8 md:gap-12">
          {/* Left side - 1/3: Label and divider */}
          <div className="w-1/3 flex items-start gap-4 md:gap-6 flex-shrink-0">
            <div className="h-96 border-r border-gray-300"></div>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest leading-relaxed">
                What<br />
                We<br />
                Do
              </p>
            </div>
          </div>

          {/* Right side - 2/3: Cards grid */}
          <div className="w-2/3">
            <div className="grid grid-cols-2 gap-x-12 gap-y-12 md:gap-x-16 md:gap-y-12">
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
