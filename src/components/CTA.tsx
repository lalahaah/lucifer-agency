"use client";

import { SITE } from "@/lib/constants";

export default function CTA() {
  return (
    <section id="contact" className="bg-black text-white py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-1 h-12 bg-white mx-auto mb-8 opacity-50" />
        <h2 className="text-5xl md:text-7xl font-semibold mb-8 leading-tight">
          함께 만들어갈
          <br />
          이야기가 있나요?
        </h2>
        <p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-12">
          루시퍼는 모든 클라이언트의 프로젝트에 최선의 아이디어와 커뮤니케이션을 제공합니다.
          문의 주시면 빠르게 답변드리겠습니다.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-block border-2 border-white text-white px-12 py-4 text-sm font-semibold uppercase hover:bg-white hover:text-black transition"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
}
