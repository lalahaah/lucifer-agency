"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Download,
  Mail,
  Phone,
  MapPin,
  Link2,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────
   Animation Variants
───────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

/* ─────────────────────────────────────────
   Section Wrapper — fades in on scroll
───────────────────────────────────────── */
function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ─────────────────────────────────────────
   Nav
───────────────────────────────────────── */
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0f0f0f]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="text-[#d9083c] font-bold text-xl tracking-wider">
            LUCIFER
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/LUCIFER_Credential_2023.pdf"
            download
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors border border-white/10 hover:border-white/30 px-4 py-2 rounded-full"
          >
            <Download size={14} />
            Company Profile
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f0f0f] border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-left text-white/70 hover:text-white text-lg transition-colors"
                >
                  {l.label}
                </button>
              ))}
              <a
                href="/LUCIFER_Credential_2023.pdf"
                download
                className="flex items-center gap-2 text-sm text-white/60 mt-2"
              >
                <Download size={14} /> Company Profile
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ─────────────────────────────────────────
   Hero
───────────────────────────────────────── */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const words = ["Story.", "Brand.", "Experience.", "Impact."];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((i) => (i + 1) % words.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0f0f0f]"
    >
      {/* Animated grid background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(217,8,60,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Accent lines */}
        <motion.div
          animate={{ x: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-px h-40 bg-gradient-to-b from-transparent via-[#d9083c]/50 to-transparent"
        />
        <motion.div
          animate={{ x: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[30%] left-[8%] w-px h-32 bg-gradient-to-b from-transparent via-[#d9083c]/40 to-transparent"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-[#d9083c]" />
          <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase font-medium">
            Marketing Communications
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] tracking-tight text-white"
          >
            We Create
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-10">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] tracking-tight text-[#d9083c] h-[1.1em]"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -60, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {words[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Subtext + CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="text-white/50 text-lg max-w-md leading-relaxed"
          >
            루시퍼는 아이디어와 스토리를 바탕으로 브랜드의
            온/오프라인 마케팅 커뮤니케이션을 설계합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="flex items-center gap-4"
          >
            <button
              onClick={() =>
                document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group flex items-center gap-2 bg-[#d9083c] hover:bg-[#b5062f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors duration-200"
            >
              View Works
              <ArrowDownRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </button>
            <button
              onClick={() =>
                document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
            >
              Learn more <ChevronRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="grid grid-cols-3 gap-6 mt-20 pt-10 border-t border-white/8"
        >
          {[
            { value: "10+", label: "Years of Experience" },
            { value: "50+", label: "Projects Completed" },
            { value: "20+", label: "Brand Clients" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-xs text-white/40 tracking-wide">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent"
        />
        <span className="text-[10px] tracking-[0.2em] text-white/30 uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────────
   About
───────────────────────────────────────── */
const process = [
  {
    num: "01",
    title: "Define",
    desc: "클라이언트의 현재 상황을 이해하고 정의합니다. 어떠한 형태의 커뮤니케이션이 필요한지 파악하고 러프한 아이디어를 제안합니다.",
  },
  {
    num: "02",
    title: "Design",
    desc: "빈 캔버스에 큰 그림을 그립니다. 실현 가능성과 효과를 협의하며 아이디어 요소를 스토리 그림으로 디자인합니다.",
  },
  {
    num: "03",
    title: "Build",
    desc: "캔버스의 아이디어 요소 하나하나를 채워나가며 완성된 스토리를 빌드업합니다. 클라이언트와 밀접하고 신속하게 커뮤니케이션합니다.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "적절한 공간과 채널에 결과물을 배치하고 론칭합니다. 최선의 비용으로 최적의 미디어 효과를 제공합니다.",
  },
];

function About() {
  return (
    <Section id="about" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-[#d9083c]" />
              <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase">Who We Are</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[clamp(2rem,5vw,4rem)] font-bold leading-tight text-white max-w-lg"
            >
              아이디어와 스토리로 움직이는 에이전시
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-white/50 text-base leading-relaxed max-w-sm"
          >
            LUCIFER is a marketing communications company based in IDEA & Story.
            We design thoughtful on/offline experiences and beautiful brand aesthetics.
            BTL 기반 커뮤니케이션과 미디어 대행에 특화되어 있습니다.
          </motion.p>
        </div>

        {/* Process grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {process.map((p) => (
            <motion.div
              key={p.num}
              variants={fadeUp}
              className="bg-[#0f0f0f] p-8 hover:bg-[#1a1a1a] transition-colors duration-300 group"
            >
              <div className="text-[#d9083c] text-xs font-mono tracking-widest mb-6">{p.num}</div>
              <h3 className="text-white text-xl font-semibold mb-4 group-hover:text-[#d9083c] transition-colors">
                {p.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────
   Services
───────────────────────────────────────── */
const services = [
  {
    icon: "📡",
    title: "Advertising / Media",
    sub: "광고 & 미디어",
    desc: "전략적인 기획과 감성적인 접근으로 뉴미디어에 최적화된 광고를 만듭니다. 스토리텔링을 넘어 인터랙티브 스토리메이킹을 구현합니다. 골프존 스크린 포함 전문화된 OOH 매체를 제안합니다.",
  },
  {
    icon: "🎯",
    title: "Interactive Communication",
    sub: "디지털 마케팅",
    desc: "디지털 미디어에 최적화된 혁신적인 인터랙티브 커뮤니케이션 전략으로 강력한 브랜딩과 바이럴 효과를 창출합니다. 타겟팅 정교화로 디지털 커뮤니케이션 효율을 제고합니다.",
  },
  {
    icon: "✨",
    title: "Brand Experience",
    sub: "브랜드 경험",
    desc: "온오프라인의 다양한 접점에서 프로모션, 이벤트, 공간마케팅, 홍보를 아우르는 종합적 접근으로 새로운 브랜드 경험을 제공합니다. 브랜드 론칭, 홍보관, 팝업스토어, 전시 등을 진행합니다.",
  },
  {
    icon: "🎨",
    title: "Creative Content",
    sub: "크리에이티브 콘텐츠",
    desc: "다양한 아이디어를 트렌디한 콘텐츠로 만들어 최적의 매체와 융합합니다. 디자인, 영상, 촬영, 인쇄 홍보물 등 단발성 콘텐츠도 최선의 아이디어로 제공합니다.",
  },
];

function Services() {
  return (
    <Section id="services" className="py-32 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-[#d9083c]" />
              <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase">Our Expertise</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[clamp(2rem,5vw,4rem)] font-bold leading-tight text-white max-w-lg"
            >
              다양한 경험으로 만드는 새로운 가능성
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-white/50 max-w-sm text-sm leading-relaxed">
            뉴미디어 광고, 디지털 마케팅, 콘텐츠 제작, BTL 등 통합 마케팅 커뮤니케이션을 제공합니다.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              className="bg-[#111] p-10 hover:bg-[#1a1a1a] transition-all duration-300 group relative overflow-hidden"
            >
              {/* Hover accent */}
              <div className="absolute top-0 left-0 w-0 h-px bg-[#d9083c] group-hover:w-full transition-all duration-500" />

              <div className="text-3xl mb-6">{s.icon}</div>
              <div className="text-[#d9083c] text-xs tracking-widest mb-2">{s.sub}</div>
              <h3 className="text-white text-xl font-semibold mb-4">{s.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>

              <div className="mt-8 flex items-center gap-2 text-white/20 group-hover:text-[#d9083c] transition-colors text-sm">
                <span>Learn more</span>
                <ArrowUpRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────
   Portfolio
───────────────────────────────────────── */
const works = [
  {
    title: "착한의사 로드쇼",
    cat: "Brand Experience",
    img: "/images/portfolio/good-doctor.jpg",
    href: "https://checkup.adoc.co.kr/",
    desc: "스타필드 고양 고객 대상 AI로봇 건강상담 및 앱 다운로드 유도 이벤트",
  },
  {
    title: "BTL Communications",
    cat: "Brand Experience",
    img: "/images/portfolio/woodcraft.jpg",
    href: "/LUCIFER_Credential_2023.pdf",
    desc: "전시회, 콘서트, 스포츠 이벤트 등 다양한 분야의 BTL 커뮤니케이션",
  },
  {
    title: "골프존 CES 외벽 디자인",
    cat: "Creative Content",
    img: "/images/portfolio/golfzon-ces-thumb.png",
    href: "https://www.golfzon.com/",
    desc: "올란도 골프쇼, CES 등 전시회 공간 디자인 및 브랜드 시각화",
  },
  {
    title: "골프존 스크린 광고",
    cat: "Advertising / Media",
    img: "/images/portfolio/golfzonmedia-1.png",
    href: "/golfzonMedia_introduction_2022.pdf",
    desc: "골프존 스크린 & 모바일 매체 대행, 명확한 타겟 공략 솔루션",
  },
  {
    title: "청담러닝 온라인마케팅",
    cat: "Interactive Communication",
    img: "/images/portfolio/chungdam.jpg",
    href: "https://creverse.com/",
    desc: "DA, 퍼포먼스 마케팅, 콘텐츠 제작 등 온라인 전반의 통합 커뮤니케이션",
  },
  {
    title: "크레버스 버스광고",
    cat: "Advertising / Media",
    img: "/images/portfolio/creverse.jpg",
    href: "https://creverse.com/",
    desc: "자석 형태의 탈부착 가능한 현수막 디자인 및 설치로 효과적인 홍보",
  },
  {
    title: "선진엘앤피 웹사이트",
    cat: "Creative Content",
    img: "/images/portfolio/sunjin-company.jpg",
    href: "https://www.sunjinlnp.com/",
    desc: "수출포장 대표기업 웹사이트 리뉴얼 및 드론 촬영 영상 제작",
  },
];

function Portfolio() {
  return (
    <Section id="portfolio" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-[#d9083c]" />
              <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase">Recent Works</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[clamp(2rem,5vw,4rem)] font-bold leading-tight text-white"
            >
              최근 프로젝트
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-white/40 text-sm max-w-xs">
            다양한 산업군에서 진행한 마케팅 커뮤니케이션 프로젝트입니다.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {works.map((w, i) => (
            <motion.a
              key={w.title}
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group relative overflow-hidden rounded-xl bg-[#1a1a1a] block"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img
                  src={w.img}
                  alt={w.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-[#d9083c] text-xs tracking-widest mb-1">{w.cat}</div>
                <h3 className="text-white font-semibold text-lg mb-1">{w.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-500">
                  {w.desc}
                </p>
              </div>

              {/* Arrow */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm">
                <ArrowUpRight size={14} className="text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────
   Clients
───────────────────────────────────────── */
const clients = [
  { name: "Golfzon", logo: "/images/icons/clients/golfzon.svg" },
  { name: "Sunjin", logo: "/images/icons/clients/sunjin.svg" },
  { name: "Creverse", logo: "/images/icons/clients/creverse.svg" },
  { name: "Cuckoo", logo: "/images/icons/clients/cuckoo.svg" },
  { name: "Good Doctor", logo: "/images/icons/clients/good-doctor.svg" },
];

function Clients() {
  const track = [...clients, ...clients, ...clients];

  return (
    <Section className="py-24 bg-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
          <div className="w-6 h-px bg-[#d9083c]" />
          <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase">Our Clients</span>
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="text-[clamp(1.5rem,4vw,3rem)] font-bold text-white max-w-2xl"
        >
          국내 유수의 브랜드와 함께한 경험
        </motion.h2>
      </div>

      {/* Infinite marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#111] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#111] to-transparent pointer-events-none" />
        <motion.div
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center"
          style={{ width: "max-content" }}
        >
          {track.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-36 h-16 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex-shrink-0"
            >
              <img src={c.logo} alt={c.name} className="max-h-10 max-w-full object-contain" />
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────
   Contact
───────────────────────────────────────── */
function Contact() {
  return (
    <Section id="contact" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-2xl bg-[#1a1a1a] border border-white/5 overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left */}
            <div className="p-12 md:p-16">
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                <div className="w-6 h-px bg-[#d9083c]" />
                <span className="text-xs tracking-[0.3em] text-[#d9083c] uppercase">Contact</span>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-tight mb-6"
              >
                함께 만들어갈 <br />
                이야기가 있나요?
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/50 mb-10 leading-relaxed">
                루시퍼는 모든 클라이언트의 프로젝트에 최선의 아이디어와
                커뮤니케이션을 제공합니다. 문의 주시면 빠르게 답변드리겠습니다.
              </motion.p>
              <motion.a
                variants={fadeUp}
                href="mailto:postaiji9@gmail.com"
                className="inline-flex items-center gap-3 bg-[#d9083c] hover:bg-[#b5062f] text-white font-medium px-8 py-4 rounded-full transition-colors duration-200 group"
              >
                <Mail size={16} />
                이메일 보내기
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </motion.a>
            </div>

            {/* Right */}
            <div className="p-12 md:p-16 border-t md:border-t-0 md:border-l border-white/5 flex flex-col justify-center gap-8">
              {[
                {
                  icon: <MapPin size={16} />,
                  label: "Location",
                  value: "경기도 화성시 동탄기흥로 585, 201-207",
                },
                {
                  icon: <Phone size={16} />,
                  label: "Phone",
                  value: "+82-10-2104-0604",
                  href: "tel:82-10-2104-0604",
                },
                {
                  icon: <Mail size={16} />,
                  label: "Email",
                  value: "postaiji9@gmail.com",
                  href: "mailto:postaiji9@gmail.com",
                },
                {
                  icon: <Link2 size={16} />,
                  label: "Instagram",
                  value: "@lucifer.comm",
                  href: "#",
                },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp} className="flex items-start gap-4">
                  <div className="mt-0.5 text-[#d9083c]">{item.icon}</div>
                  <div>
                    <div className="text-xs text-white/30 tracking-widest mb-1">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white/70 hover:text-white transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-white/70 text-sm">{item.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────
   Footer
───────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-10 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-white/20 text-sm font-bold tracking-wider">LUCIFER</span>
        <span className="text-white/20 text-xs">© {new Date().getFullYear()} Lucifer. All rights reserved.</span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-white/20 hover:text-white text-xs transition-colors tracking-widest uppercase"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Clients />
      <Contact />
      <Footer />
    </>
  );
}
