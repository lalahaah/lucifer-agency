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

// Client logos for scroll animation
export const CLIENT_LOGOS = [
  { name: "Client 1", slug: "client-1" },
  { name: "Client 2", slug: "client-2" },
  { name: "Client 3", slug: "client-3" },
  { name: "Client 4", slug: "client-4" },
  { name: "Client 5", slug: "client-5" },
  { name: "Client 6", slug: "client-6" },
  { name: "Client 7", slug: "client-7" },
  { name: "Client 8", slug: "client-8" },
] as const;

// Expertise cards
export const EXPERTISE_CARDS = [
  {
    id: "branding",
    title: "Branding",
    description: "We craft distinctive brand identities that resonate with your audience and stand out in the market.",
    icon: "branding",
  },
  {
    id: "design",
    title: "Design",
    description: "Beautiful, functional design that combines aesthetics with user experience excellence.",
    icon: "design",
  },
  {
    id: "video",
    title: "Video",
    description: "Compelling video content that tells your story and engages your audience effectively.",
    icon: "video",
  },
  {
    id: "content",
    title: "Content",
    description: "Thoughtful content strategy and creation that drives engagement and builds community.",
    icon: "content",
  },
] as const;

// Featured work items
export const FEATURED_WORK = [
  {
    id: 1,
    title: "Project Alpha",
    description: "A comprehensive branding and digital transformation project for a leading fintech company.",
    image: "/images/featured-work-1.jpg",
  },
  {
    id: 2,
    title: "Project Beta",
    description: "Full-service creative campaign for a luxury lifestyle brand with multi-channel execution.",
    image: "/images/featured-work-2.jpg",
  },
] as const;
