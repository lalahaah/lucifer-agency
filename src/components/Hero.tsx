import HeroMotion from "./HeroMotion";
import { HERO_CTA } from "@/lib/constants";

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
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={HERO_CTA.primary.href}
              className="hero-cta inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm font-semibold uppercase hover:opacity-80 transition"
            >
              {HERO_CTA.primary.label}
              <span className="hero-cta-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a
              href={HERO_CTA.secondary.href}
              className="text-sm font-semibold uppercase underline underline-offset-8 decoration-black/30 hover:decoration-black transition"
            >
              {HERO_CTA.secondary.label}
            </a>
          </div>
        </div>
        <div className="relative h-96 md:h-[500px] rounded-2xl bg-ivory border border-black/10 overflow-hidden">
          <HeroMotion />
        </div>
      </div>
    </section>
  );
}
