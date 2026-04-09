"use client";

import Image from "next/image";
import { FEATURED_WORK } from "@/lib/constants";

export default function RecentWork() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto bg-ivory">
      <div className="mb-20">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Featured Work
        </p>
      </div>
      <div className="space-y-24">
        {FEATURED_WORK.map((work, index) => (
          <div
            key={work.id}
            className={`grid md:grid-cols-2 gap-16 items-center ${
              index % 2 === 1 ? "md:[direction:rtl]" : ""
            }`}
          >
            {/* Text side */}
            <div>
              <h3 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight">
                {work.title}
              </h3>
              <p className="text-base text-gray-600 mb-8 leading-relaxed font-normal">
                {work.description}
              </p>
              <button className="bg-black text-white px-6 py-3 text-xs font-semibold uppercase tracking-wide hover:opacity-80 transition">
                See All Work
              </button>
            </div>

            {/* Image side */}
            <div className="relative h-96 md:h-[500px]">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover rounded-2xl"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
