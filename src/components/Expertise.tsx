"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

export default function Expertise() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto bg-ivory">
      <div className="mb-16">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          What We Do
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        {EXPERTISE_CARDS.map((card) => (
          <div
            key={card.id}
            className="border-t-2 border-black pt-8 hover:opacity-70 transition duration-300"
          >
            <div className="w-12 h-12 mb-6 border-2 border-black rounded-full flex items-center justify-center text-gray-600">
              ◎
            </div>
            <h3 className="text-xl font-semibold mb-4 uppercase tracking-wide">
              {card.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
