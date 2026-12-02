"use client";

import Image from "next/image";
import { WORKS } from "@/lib/constants";

const featured = WORKS.filter((w) => w.featured);
const more = WORKS.filter((w) => !w.featured);

const isPdf = (href: string) => href.endsWith(".pdf");

export default function RecentWork() {
  return (
    <section id="work" className="py-16 px-6 md:px-12 bg-ivory border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left side - 1/3: Label and divider */}
          <div className="w-full md:w-1/3 flex items-start gap-4 md:gap-6 flex-shrink-0">
            <div className="hidden md:block h-screen border-r border-gray-300"></div>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest leading-relaxed mb-4">
                Featured<br />
                Work
              </p>
              <p className="text-xs text-gray-600 leading-relaxed font-normal max-w-xs">
                다양한 산업군에서 진행한 마케팅 커뮤니케이션 프로젝트입니다.
              </p>
            </div>
          </div>

          {/* Right side - 2/3: Featured work items (vertical stack) */}
          <div className="w-full md:w-2/3 space-y-20">
            {featured.map((work, index) => (
              <div key={work.id} className="flex flex-col gap-6">
                {/* Project info */}
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-3">
                    {work.category}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-semibold mb-4 leading-tight">
                    {work.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed font-normal">
                    {work.description}
                  </p>
                  <a
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-black text-white px-6 py-3 text-xs font-semibold uppercase tracking-wide hover:opacity-80 transition"
                  >
                    {isPdf(work.href) ? "View Brochure" : "View Project"}
                  </a>
                </div>

                {/* Project image */}
                <div className="relative h-80 md:h-96">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover rounded-lg"
                  />
                </div>

                {/* Divider between items */}
                {index < featured.length - 1 && (
                  <div className="border-t border-gray-300 pt-12 mt-8"></div>
                )}
              </div>
            ))}

            {/* More projects */}
            <div className="border-t border-gray-300 pt-12">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-8">
                More Projects
              </p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
                {more.map((work) => (
                  <a
                    key={work.id}
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-4"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
                        {work.category}
                      </p>
                      <h3 className="text-lg font-semibold mb-2 leading-tight group-hover:opacity-60 transition">
                        {work.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        {work.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
