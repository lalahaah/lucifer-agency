"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="w-12 h-12 mb-12 border-4 border-black opacity-20" />
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 leading-tight">
            We create stories that move brands.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-sm">
            루시퍼는 아이디어와 스토리를 바탕으로 브랜드의 온/오프라인 마케팅 커뮤니케이션을 설계합니다.
          </p>
        </div>
        <div className="relative h-96 md:h-[500px]">
          <Image
            src="/images/hero.jpg"
            alt="Turn ideas into reality"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover rounded-2xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
