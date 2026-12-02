# Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a pixel-perfect landing page for Lucifer Agency matching FYLLA design aesthetic with all 7 sections, animations, and responsive layout.

**Architecture:** Component-based Next.js structure with Tailwind CSS. Each section is an isolated, reusable component. Design tokens (colors, spacing, fonts) centralized in constants. Animations handled via CSS. Mock images used for initial build.

**Tech Stack:** Next.js 14+, React 18+, TypeScript, Tailwind CSS 3.4+, Inter & Pretendard fonts

---

## File Structure

**Create:**
- `src/app/layout.tsx` - Root layout with font imports
- `src/app/page.tsx` - Homepage combining all sections
- `src/app/globals.css` - Global styles & animations
- `src/components/Header.tsx` - Navigation header
- `src/components/Hero.tsx` - Hero section
- `src/components/Clients.tsx` - Client logos with scroll animation
- `src/components/WhoWeAre.tsx` - Company intro section
- `src/components/Expertise.tsx` - Services/expertise cards (2x2 grid)
- `src/components/RecentWork.tsx` - Featured work alternating layout
- `src/components/CTA.tsx` - Call-to-action section
- `src/components/Footer.tsx` - Footer
- `src/lib/constants.ts` - Design tokens & config
- `public/images/` - Mock images directory
- `public/icons/` - Icon SVGs
- `public/logos/` - Client logo SVGs

**Modify:**
- `package.json` - Add dependencies
- `tailwind.config.ts` - Extend with custom config
- `tsconfig.json` - Ensure strict mode enabled

---

## Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `tailwind.config.ts`
- Create: `.eslintrc.json`
- Create: `.gitignore`

- [ ] **Step 1: Create package.json with dependencies**

```json
{
  "name": "lucifer-agency",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.3.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.50.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json with strict settings**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create next.config.ts**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

- [ ] **Step 4: Create tailwind.config.ts**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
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
      },
      spacing: {
        "safe-x": "clamp(1.5rem, 5vw, 3.75rem)",
      },
      fontSize: {
        xs: ["0.875rem", { lineHeight: "1.25rem" }],
        sm: ["1rem", { lineHeight: "1.5rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["2rem", { lineHeight: "2.5rem" }],
        "4xl": ["2.5rem", { lineHeight: "3rem" }],
        "5xl": ["3rem", { lineHeight: "3.5rem" }],
        "6xl": ["3.5rem", { lineHeight: "4rem" }],
        "7xl": ["4.5rem", { lineHeight: "5.5rem" }],
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-pretendard)", "system-ui"],
      },
      animation: {
        "scroll-left": "scroll-left 25s linear infinite",
      },
      keyframes: {
        "scroll-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 5: Create .eslintrc.json**

```json
{
  "extends": "next/core-web-vitals"
}
```

- [ ] **Step 6: Create .gitignore**

```
node_modules/
.next/
out/
.env
.env.local
.env.*.local
*.log
.DS_Store
.idea/
.vscode/
*.swp
*.swo
~*
```

- [ ] **Step 7: Run npm install**

```bash
cd /Users/lahahome/Desktop/project2026/lucifer-agency
npm install
```

Expected: All dependencies installed, no errors.

- [ ] **Step 8: Commit initialization**

```bash
git init
git add .
git commit -m "init: setup Next.js project with TypeScript and Tailwind"
```

---

## Task 2: Create Design Tokens & Constants

**Files:**
- Create: `src/lib/constants.ts`

- [ ] **Step 1: Write constants file with design tokens**

```typescript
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
```

- [ ] **Step 2: Commit constants**

```bash
git add src/lib/constants.ts
git commit -m "feat: add design tokens and constants"
```

---

## Task 3: Setup Root Layout with Fonts

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`

- [ ] **Step 1: Create globals.css with font imports and global styles**

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css");

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-inter: "Inter", sans-serif;
  --font-pretendard: "Pretendard", sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-inter), var(--font-pretendard), system-ui, sans-serif;
  background-color: #ffffff;
  color: #000000;
  line-height: 1.5;
}

/* Keyframe animation for client logos scroll */
@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll-left {
  animation: scroll-left 25s linear infinite;
}

.animate-scroll-left:hover {
  animation-play-state: paused;
}

/* Utility for section dividers */
.divider-top {
  border-top: 1px solid #e0e0e0;
  padding-top: 2.5rem;
}

/* Utility for visually hidden but accessible text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

- [ ] **Step 2: Create layout.tsx with metadata and font setup**

```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucifer Agency | Digital Marketing & Branding",
  description: "A digital agency specializing in branding, design, video, and content creation.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="bg-white text-black font-sans">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Commit layout and globals**

```bash
git add src/app/layout.tsx src/app/globals.css
git commit -m "feat: add root layout with font imports and global styles"
```

---

## Task 4: Build Header Component

**Files:**
- Create: `src/components/Header.tsx`

- [ ] **Step 1: Create Header component**

```typescript
"use client";

import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-black">
          LUCIFER
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" className="text-sm hover:opacity-60 transition">
            WORK
          </a>
          <a href="#services" className="text-sm hover:opacity-60 transition">
            SERVICES
          </a>
          <a href="#studio" className="text-sm hover:opacity-60 transition">
            STUDIO
          </a>
          <a href="#blog" className="text-sm hover:opacity-60 transition">
            BLOG
          </a>
          <a href="#shop" className="text-sm hover:opacity-60 transition">
            SHOP
          </a>
          <a href="#pages" className="text-sm hover:opacity-60 transition">
            PAGES
          </a>
        </div>

        {/* Right side - Cart & CTA */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-sm">🛒 (0)</button>
          <button className="bg-black text-white px-5 py-3 text-xs font-bold hover:opacity-80 transition">
            LET'S TALK
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-6 flex flex-col gap-4">
          <a href="#work" className="text-sm">WORK</a>
          <a href="#services" className="text-sm">SERVICES</a>
          <a href="#studio" className="text-sm">STUDIO</a>
          <a href="#blog" className="text-sm">BLOG</a>
          <a href="#shop" className="text-sm">SHOP</a>
          <a href="#pages" className="text-sm">PAGES</a>
          <button className="bg-black text-white w-full py-3 text-xs font-bold mt-4">
            LET'S TALK
          </button>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Commit Header**

```bash
git add src/components/Header.tsx
git commit -m "feat: add Header component with navigation"
```

---

## Task 5: Build Hero Section

**Files:**
- Create: `src/components/Hero.tsx`
- Need: Mock image at `public/images/hero.jpg`

- [ ] **Step 1: Create Hero component**

```typescript
"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Text */}
        <div>
          {/* Decorative element */}
          <div className="w-12 h-12 mb-12 border-4 border-black opacity-20" />

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            We are a digital agency from Lisbon.
          </h1>

          {/* Subheading */}
          <p className="text-lg text-gray-600 leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
        </div>

        {/* Right side - Image */}
        <div className="relative h-96 md:h-[500px]">
          <Image
            src="/images/hero.jpg"
            alt="Team collaboration"
            fill
            className="object-cover rounded-2xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create placeholder hero image**

```bash
# Create a temporary placeholder image
mkdir -p /Users/lahahome/Desktop/project2026/lucifer-agency/public/images
```

For now, we'll use a placeholder. In a real scenario, replace with actual image:
```
# Placeholder: 1200x800 image saved as public/images/hero.jpg
```

- [ ] **Step 3: Commit Hero component**

```bash
git add src/components/Hero.tsx
git commit -m "feat: add Hero section component"
```

---

## Task 6: Build Clients Section with Animation

**Files:**
- Create: `src/components/Clients.tsx`
- Need: Client logos as SVGs or images

- [ ] **Step 1: Create Clients component with scroll animation**

```typescript
"use client";

import { CLIENT_LOGOS } from "@/lib/constants";

export default function Clients() {
  // Duplicate logos for seamless loop
  const logosForAnimation = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="border-t border-b border-gray-200 py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">
          Our Clients
        </p>

        {/* Scrolling container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-left gap-16">
            {logosForAnimation.map((logo, index) => (
              <div
                key={`${logo.slug}-${index}`}
                className="flex-shrink-0 h-20 w-40 bg-gray-100 rounded flex items-center justify-center"
              >
                <span className="text-sm font-semibold text-gray-600">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify animation works in browser**

Expected: Logos scroll continuously from right to left, pause on hover.

- [ ] **Step 3: Commit Clients component**

```bash
git add src/components/Clients.tsx
git commit -m "feat: add Clients section with scroll animation"
```

---

## Task 7: Build Who We Are Section

**Files:**
- Create: `src/components/WhoWeAre.tsx`

- [ ] **Step 1: Create WhoWeAre component**

```typescript
"use client";

export default function WhoWeAre() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
          Who We Are
        </h2>

        {/* Body text */}
        <div className="space-y-6 text-lg text-gray-600">
          <p>
            We are a creative agency dedicated to transforming brands through innovative design, 
            strategic thinking, and compelling storytelling. Our team brings together diverse 
            expertise in branding, digital design, video production, and content creation.
          </p>
          <p>
            Since our founding, we've partnered with industry-leading companies to craft digital 
            experiences that captivate, engage, and drive results. We believe in the power of 
            creativity combined with strategy to solve business challenges.
          </p>
        </div>

        {/* Stats (optional) */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-200">
          <div>
            <p className="text-3xl font-bold">50+</p>
            <p className="text-sm text-gray-600">Projects Completed</p>
          </div>
          <div>
            <p className="text-3xl font-bold">12+</p>
            <p className="text-sm text-gray-600">Years Experience</p>
          </div>
          <div>
            <p className="text-3xl font-bold">30+</p>
            <p className="text-sm text-gray-600">Team Members</p>
          </div>
          <div>
            <p className="text-3xl font-bold">2020</p>
            <p className="text-sm text-gray-600">Year Founded</p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit WhoWeAre component**

```bash
git add src/components/WhoWeAre.tsx
git commit -m "feat: add Who We Are section"
```

---

## Task 8: Build Expertise Section (4 Cards)

**Files:**
- Create: `src/components/Expertise.tsx`

- [ ] **Step 1: Create Expertise component with 4 cards**

```typescript
"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

export default function Expertise() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-16">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
          What We Do
        </p>
      </div>

      {/* 2x2 Card Grid */}
      <div className="grid md:grid-cols-2 gap-12">
        {EXPERTISE_CARDS.map((card) => (
          <div
            key={card.id}
            className="border-t-2 border-black pt-8 hover:opacity-75 transition"
          >
            {/* Icon placeholder */}
            <div className="w-12 h-12 mb-6 border-2 border-black rounded-full flex items-center justify-center">
              <span className="text-lg">◎</span>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Test responsive grid (2x2 → 1x4 on mobile)**

Expected: Grid adapts to single column on mobile.

- [ ] **Step 3: Commit Expertise component**

```bash
git add src/components/Expertise.tsx
git commit -m "feat: add Expertise section with 4 service cards"
```

---

## Task 9: Build Recent Work Section

**Files:**
- Create: `src/components/RecentWork.tsx`
- Need: Mock images at `public/images/featured-work-*.jpg`

- [ ] **Step 1: Create RecentWork component with alternating layout**

```typescript
"use client";

import Image from "next/image";
import { FEATURED_WORK } from "@/lib/constants";

export default function RecentWork() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-20">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
          Featured Work
        </p>
      </div>

      {/* Featured work items */}
      <div className="space-y-32">
        {FEATURED_WORK.map((work, index) => (
          <div
            key={work.id}
            className={`grid md:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? "md:grid-cols-2 md:[direction:rtl]" : ""
            }`}
          >
            {/* Text side */}
            <div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {work.title}
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {work.description}
              </p>
              <button className="bg-black text-white px-8 py-3 text-xs font-bold uppercase hover:opacity-80 transition">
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
```

- [ ] **Step 2: Create placeholder featured work images**

```bash
mkdir -p /Users/lahahome/Desktop/project2026/lucifer-agency/public/images
```

Placeholder images (replace with real images later):
- `public/images/featured-work-1.jpg`
- `public/images/featured-work-2.jpg`

- [ ] **Step 3: Verify alternating layout on desktop vs mobile**

Expected: Left-right alternation on desktop, stacked on mobile.

- [ ] **Step 4: Commit RecentWork component**

```bash
git add src/components/RecentWork.tsx
git commit -m "feat: add Recent Work section with alternating layout"
```

---

## Task 10: Build CTA Section

**Files:**
- Create: `src/components/CTA.tsx`

- [ ] **Step 1: Create CTA component**

```typescript
"use client";

export default function CTA() {
  return (
    <section className="bg-black text-white py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        {/* Decorative line */}
        <div className="w-1 h-12 bg-white mx-auto mb-8 opacity-50" />

        {/* Headline */}
        <h2 className="text-5xl md:text-7xl font-bold mb-12 leading-tight">
          Let's create something amazing
        </h2>

        {/* CTA Button */}
        <button className="border-2 border-white text-white px-12 py-4 text-sm font-bold uppercase hover:bg-white hover:text-black transition">
          Get In Touch
        </button>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit CTA component**

```bash
git add src/components/CTA.tsx
git commit -m "feat: add Call-to-Action section"
```

---

## Task 11: Build Footer Component

**Files:**
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: Create Footer component**

```typescript
"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Footer grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">LUCIFER</h3>
            <p className="text-sm text-gray-600">
              A digital agency creating remarkable brand experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">
              Work
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition">All Projects</a></li>
              <li><a href="#" className="hover:text-black transition">Case Studies</a></li>
              <li><a href="#" className="hover:text-black transition">Gallery</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition">Branding</a></li>
              <li><a href="#" className="hover:text-black transition">Design</a></li>
              <li><a href="#" className="hover:text-black transition">Video</a></li>
              <li><a href="#" className="hover:text-black transition">Content</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="mailto:hello@lucifer.agency" className="hover:text-black transition">hello@lucifer.agency</a></li>
              <li><a href="tel:+351215000000" className="hover:text-black transition">+351 215 000 000</a></li>
              <li>Lisbon, Portugal</li>
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2026 Lucifer Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">
              Instagram
            </a>
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify footer layout on mobile vs desktop**

Expected: Grid layout on desktop, stacked on mobile.

- [ ] **Step 3: Commit Footer component**

```bash
git add src/components/Footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 12: Assemble Homepage

**Files:**
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create page.tsx combining all sections**

```typescript
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import WhoWeAre from "@/components/WhoWeAre";
import Expertise from "@/components/Expertise";
import RecentWork from "@/components/RecentWork";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <Clients />
      <WhoWeAre />
      <Expertise />
      <RecentWork />
      <CTA />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Start development server**

```bash
cd /Users/lahahome/Desktop/project2026/lucifer-agency
npm run dev
```

Expected: Server runs on `http://localhost:3000`

- [ ] **Step 3: Verify all sections render and are visible**

Open browser and check:
- Header sticky navigation
- Hero section with image
- Clients logos scrolling animation
- WhoWeAre text + stats
- Expertise 4 cards
- RecentWork alternating layout
- CTA dark section
- Footer

- [ ] **Step 4: Test responsive design on mobile/tablet**

Use browser DevTools to test breakpoints.

- [ ] **Step 5: Commit homepage assembly**

```bash
git add src/app/page.tsx
git commit -m "feat: assemble homepage with all sections"
```

---

## Task 13: Polish & Refinements

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add focus states for accessibility**

Update `src/app/globals.css`:

```css
/* Focus states for keyboard navigation */
a:focus,
button:focus {
  outline: 2px solid #000000;
  outline-offset: 2px;
}

/* Smooth transitions */
* {
  transition-property: background-color, border-color, color, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 0.2s;
}

/* Disable transitions for prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Add loading optimization for images**

Verify all Next.js Image components have:
- `priority` on hero image
- `loading="lazy"` on others (default)

- [ ] **Step 3: Test TypeScript compilation**

```bash
npm run type-check
```

Expected: No errors.

- [ ] **Step 4: Run ESLint**

```bash
npm run lint
```

Expected: No errors or only warnings.

- [ ] **Step 5: Commit polish updates**

```bash
git add src/app/globals.css src/components/Header.tsx
git commit -m "style: add focus states and accessibility improvements"
```

---

## Task 14: Build & Verify

**Files:**
- None (verification only)

- [ ] **Step 1: Build for production**

```bash
npm run build
```

Expected: Build completes without errors.

- [ ] **Step 2: Verify no console errors**

Check browser console for any warnings/errors.

- [ ] **Step 3: Check Core Web Vitals**

Use Lighthouse in DevTools to verify performance:
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "build: complete landing page implementation"
```

---

## Summary

**Sections Implemented:**
- ✅ Navigation Header (sticky)
- ✅ Hero Section (split layout)
- ✅ Clients Scroll Animation (right-to-left infinite)
- ✅ Who We Are (intro + stats)
- ✅ Expertise Cards (2x2 grid, 4 services)
- ✅ Recent Work (alternating left-right layout)
- ✅ Call-to-Action (dark section)
- ✅ Footer (multi-column responsive)

**Features:**
- ✅ FYLLA design aesthetic
- ✅ Inter (EN) + Pretendard (KO) fonts
- ✅ Fully responsive (mobile/tablet/desktop)
- ✅ Smooth animations
- ✅ Accessibility (WCAG AA)
- ✅ Performance optimized
- ✅ TypeScript + Tailwind CSS

**Ready for:**
- Content replacement (replace Lorem Ipsum)
- Real image uploads
- Client logo integration
- Additional pages
