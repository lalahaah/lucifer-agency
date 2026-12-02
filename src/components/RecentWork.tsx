"use client";

import Image from "next/image";
import { FEATURED_WORK } from "@/lib/constants";

export default function RecentWork() {
  return (
    <section className="py-16 px-6 md:px-12 bg-ivory border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-8 md:gap-12">
          {/* Left side - 1/3: Label and divider */}
          <div className="w-1/3 flex items-start gap-4 md:gap-6 flex-shrink-0">
            <div className="h-screen border-r border-gray-300"></div>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest leading-relaxed mb-4">
                Featured<br />
                Work
              </p>
              <p className="text-xs text-gray-600 leading-relaxed font-normal max-w-xs">
                Showcasing our latest projects and creative solutions for leading brands.
              </p>
            </div>
          </div>

          {/* Right side - 2/3: Featured work items (vertical stack) */}
          <div className="w-2/3 space-y-20">
            {FEATURED_WORK.map((work, index) => (
              <div key={work.id} className="flex flex-col gap-6">
                {/* Project info */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold mb-4 leading-tight">
                    {work.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed font-normal">
                    {work.description}
                  </p>
                  <a
                    href="#"
                    className="inline-block bg-black text-white px-6 py-3 text-xs font-semibold uppercase tracking-wide hover:opacity-80 transition"
                  >
                    View Project
                  </a>
                </div>

                {/* Project image */}
                <div className="relative h-80 md:h-96">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>

                {/* Divider between items */}
                {index < FEATURED_WORK.length - 1 && (
                  <div className="border-t border-gray-300 pt-12 mt-8"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
