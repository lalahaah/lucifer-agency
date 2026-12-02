"use client";

import { PROCESS_STEPS, STATS } from "@/lib/constants";

export default function WhoWeAre() {
  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 leading-tight">
          Who We Are
        </h2>
        <div className="space-y-6 text-lg text-gray-600">
          <p>
            LUCIFER is a marketing communications company based in IDEA &amp; Story. We design
            thoughtful on/offline experiences and beautiful brand aesthetics.
          </p>
          <p>
            BTL 기반 커뮤니케이션과 미디어 대행에 특화되어 있으며, 뉴미디어 광고, 디지털 마케팅,
            콘텐츠 제작, 브랜드 경험까지 통합 마케팅 커뮤니케이션을 제공합니다.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-8 pt-12 border-t border-gray-200">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-semibold">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How we work */}
      <div className="mt-20 pt-12 border-t border-gray-200">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-10">
          How We Work
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num}>
              <p className="text-xs font-medium text-gray-400 tracking-widest mb-4">{step.num}</p>
              <h3 className="text-sm font-semibold uppercase tracking-wide mb-3">{step.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
