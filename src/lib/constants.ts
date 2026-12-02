// Colors
export const COLORS = {
  black: "#000000",
  white: "#FFFFFF",
  gray: {
    50: "#F9F9F9",
    100: "#F5F5F5",
    200: "#EEEEEE",
    400: "#999999",
    600: "#666666",
    900: "#1A1A1A",
  },
} as const;

// Spacing
export const SPACING = {
  xs: "0.5rem",
  sm: "1rem",
  md: "1.5rem",
  lg: "2rem",
  xl: "2.5rem",
  "2xl": "3rem",
  "3xl": "4rem",
  "4xl": "5rem",
  "5xl": "6rem",
  "6xl": "7.5rem",
  "7xl": "10rem",
} as const;

// Breakpoints
export const BREAKPOINTS = {
  mobile: "640px",
  tablet: "1024px",
  desktop: "1280px",
} as const;

// Typography
export const TYPOGRAPHY = {
  heading: {
    xl: { fontSize: "3.5rem", lineHeight: "1.2", fontWeight: "700" },
    lg: { fontSize: "2.5rem", lineHeight: "1.2", fontWeight: "700" },
    md: { fontSize: "2rem", lineHeight: "1.3", fontWeight: "700" },
    sm: { fontSize: "1.5rem", lineHeight: "1.4", fontWeight: "700" },
  },
  body: {
    lg: { fontSize: "1.125rem", lineHeight: "1.75rem", fontWeight: "400" },
    base: { fontSize: "1rem", lineHeight: "1.5rem", fontWeight: "400" },
    sm: { fontSize: "0.875rem", lineHeight: "1.25rem", fontWeight: "400" },
  },
} as const;

// Section padding
export const SECTION_PADDING = {
  vertical: "5rem", // 80px
  verticalLarge: "7.5rem", // 120px
  horizontal: "safe-x",
} as const;

// Animation
export const ANIMATION = {
  duration: "0.3s",
  easing: "ease-in-out",
} as const;

// Site / company info (source: lalahaah/lucifer)
export const SITE = {
  name: "LUCIFER",
  tagline: "Marketing Communications",
  description:
    "루시퍼는 아이디어에 기반한 마케팅 커뮤니케이션 에이전시입니다. BTL, 디지털 마케팅, 크리에이티브 콘텐츠, 브랜드 경험을 제공합니다.",
  email: "postaiji9@gmail.com",
  phone: "+82-10-2104-0604",
  phoneHref: "tel:+82-10-2104-0604",
  address: "경기도 화성시 동탄기흥로 585, 201-207",
  instagram: "@lucifer.comm",
  instagramHref: "https://www.instagram.com/lucifer.comm",
  profilePdf: "/LUCIFER_Credential_2023.pdf",
  golfzonMediaPdf: "/golfzonMedia_introduction_2022.pdf",
} as const;

// Hero call-to-action (primary pulses in sync with the Launch step of HeroMotion)
export const HERO_CTA = {
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "View works", href: "#work" },
} as const;

// Contact form (CTA section). Services come from EXPERTISE_CARDS + `otherService`.
export const CONTACT_FORM = {
  otherService: "기타 / 상담 후 결정",
  budgets: ["미정", "500만원 미만", "500만 ~ 1,000만원", "1,000만 ~ 3,000만원", "3,000만원 이상"],
  consentText: "문의 답변을 위해 이름·이메일·연락처를 수집하며, 답변 목적으로만 이용합니다.",
  successTitle: "문의가 접수되었습니다.",
  successBody: "내용을 확인한 뒤 빠르게 답변드리겠습니다.",
} as const;

// Header / anchor navigation
export const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "WORKS", href: "#work" },
  { label: "CONTACT", href: "#contact" },
] as const;

// Company numbers
export const STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "20+", label: "Brand Clients" },
] as const;

// Working process
export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Define",
    description:
      "클라이언트의 현재 상황을 이해하고 정의합니다. 어떠한 형태의 커뮤니케이션이 필요한지 파악하고 러프한 아이디어를 제안합니다.",
  },
  {
    num: "02",
    title: "Design",
    description:
      "빈 캔버스에 큰 그림을 그립니다. 실현 가능성과 효과를 협의하며 아이디어 요소를 스토리 그림으로 디자인합니다.",
  },
  {
    num: "03",
    title: "Build",
    description:
      "캔버스의 아이디어 요소 하나하나를 채워나가며 완성된 스토리를 빌드업합니다. 클라이언트와 밀접하고 신속하게 커뮤니케이션합니다.",
  },
  {
    num: "04",
    title: "Launch",
    description:
      "적절한 공간과 채널에 결과물을 배치하고 론칭합니다. 최선의 비용으로 최적의 미디어 효과를 제공합니다.",
  },
] as const;

// Client logos for scroll animation
export const CLIENT_LOGOS = [
  { name: "Golfzon", slug: "golfzon", logo: "/images/clients/golfzon.svg" },
  { name: "Sunjin", slug: "sunjin", logo: "/images/clients/sunjin.svg" },
  { name: "Creverse", slug: "creverse", logo: "/images/clients/creverse.svg" },
  { name: "Cuckoo", slug: "cuckoo", logo: "/images/clients/cuckoo.svg" },
  { name: "Good Doctor", slug: "good-doctor", logo: "/images/clients/good-doctor.svg" },
] as const;

// Expertise cards ("What We Do")
export const EXPERTISE_CARDS = [
  {
    id: "advertising",
    title: "Advertising / Media",
    subtitle: "광고 & 미디어",
    description:
      "전략적인 기획과 감성적인 접근으로 뉴미디어에 최적화된 광고를 만듭니다. 스토리텔링을 넘어 인터랙티브 스토리메이킹을 구현합니다. 골프존 스크린 포함 전문화된 OOH 매체를 제안합니다.",
    icon: "advertising",
  },
  {
    id: "interactive",
    title: "Interactive Communication",
    subtitle: "디지털 마케팅",
    description:
      "디지털 미디어에 최적화된 혁신적인 인터랙티브 커뮤니케이션 전략으로 강력한 브랜딩과 바이럴 효과를 창출합니다. 타겟팅 정교화로 디지털 커뮤니케이션 효율을 제고합니다.",
    icon: "interactive",
  },
  {
    id: "experience",
    title: "Brand Experience",
    subtitle: "브랜드 경험",
    description:
      "온오프라인의 다양한 접점에서 프로모션, 이벤트, 공간마케팅, 홍보를 아우르는 종합적 접근으로 새로운 브랜드 경험을 제공합니다. 브랜드 론칭, 홍보관, 팝업스토어, 전시 등을 진행합니다.",
    icon: "experience",
  },
  {
    id: "content",
    title: "Creative Content",
    subtitle: "크리에이티브 콘텐츠",
    description:
      "다양한 아이디어를 트렌디한 콘텐츠로 만들어 최적의 매체와 융합합니다. 디자인, 영상, 촬영, 인쇄 홍보물 등 단발성 콘텐츠도 최선의 아이디어로 제공합니다.",
    icon: "content",
  },
] as const;

// Work items. `featured` ones get the large layout, the rest go to "More Projects".
export const WORKS = [
  {
    id: 1,
    featured: true,
    title: "착한의사 로드쇼",
    category: "Brand Experience",
    description: "스타필드 고양 고객 대상 AI로봇 건강상담 및 앱 다운로드 유도 이벤트",
    image: "/images/portfolio/good-doctor.jpg",
    href: "https://checkup.adoc.co.kr/",
  },
  {
    id: 2,
    featured: true,
    title: "골프존 스크린 광고",
    category: "Advertising / Media",
    description: "골프존 스크린 & 모바일 매체 대행, 명확한 타겟 공략 솔루션",
    image: "/images/portfolio/golfzonmedia.jpg",
    href: "/golfzonMedia_introduction_2022.pdf",
  },
  {
    id: 3,
    featured: false,
    title: "BTL Communications",
    category: "Brand Experience",
    description: "전시회, 콘서트, 스포츠 이벤트 등 다양한 분야의 BTL 커뮤니케이션",
    image: "/images/portfolio/woodcraft.jpg",
    href: "/LUCIFER_Credential_2023.pdf",
  },
  {
    id: 4,
    featured: false,
    title: "골프존 CES 외벽 디자인",
    category: "Creative Content",
    description: "올란도 골프쇼, CES 등 전시회 공간 디자인 및 브랜드 시각화",
    image: "/images/portfolio/golfzon-ces.jpg",
    href: "https://www.golfzon.com/",
  },
  {
    id: 5,
    featured: false,
    title: "청담러닝 온라인마케팅",
    category: "Interactive Communication",
    description: "DA, 퍼포먼스 마케팅, 콘텐츠 제작 등 온라인 전반의 통합 커뮤니케이션",
    image: "/images/portfolio/chungdam.jpg",
    href: "https://creverse.com/",
  },
  {
    id: 6,
    featured: false,
    title: "크레버스 버스광고",
    category: "Advertising / Media",
    description: "자석 형태의 탈부착 가능한 현수막 디자인 및 설치로 효과적인 홍보",
    image: "/images/portfolio/creverse.jpg",
    href: "https://creverse.com/",
  },
  {
    id: 7,
    featured: false,
    title: "선진엘앤피 웹사이트",
    category: "Creative Content",
    description: "수출포장 대표기업 웹사이트 리뉴얼 및 드론 촬영 영상 제작",
    image: "/images/portfolio/sunjin-company.jpg",
    href: "https://www.sunjinlnp.com/",
  },
] as const;
