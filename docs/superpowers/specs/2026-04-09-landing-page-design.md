# Lucifer Agency Landing Page Design

**Date**: 2026-04-09  
**Project**: Lucifer Agency Website  
**Scope**: Homepage/Landing Page  
**Technology Stack**: Next.js 14+, React, TypeScript, Tailwind CSS  

---

## Overview

Lucifer Agency is a digital advertising agency landing page that follows the design aesthetic and layout patterns of FYLLA (a reference design). The page showcases the agency's services, recent work, and builds brand credibility through a clean, modern interface with purposeful typography, minimal color palette, and strategic use of imagery.

---

## Design System

### Color Palette
- **Primary Background**: `#FFFFFF` (White)
- **Secondary Background**: `#F5F5F5` (Light Gray)
- **Text Primary**: `#000000` (Black)
- **Text Secondary**: `#666666` (Medium Gray)
- **Borders/Dividers**: `#E0E0E0` (Light Gray)
- **CTA Background**: `#000000` (Black)
- **CTA Text**: `#FFFFFF` (White)

### Typography
- **Body Font (English)**: Inter
  - Headings: Regular/Bold, 32px-64px
  - Body Text: Regular, 16px
  - Small Text: Regular, 14px
- **Body Font (Korean)**: Pretendard
  - Same sizing as Inter for consistency
  
### Spacing & Layout
- **Max Container Width**: 1280px
- **Padding (Desktop)**: 60px horizontal
- **Padding (Mobile)**: 24px horizontal
- **Section Vertical Spacing**: 80px-120px
- **Component Gap**: 20px-40px

---

## Page Structure & Sections

### 1. Navigation / Header
- Logo on the left (Lucifer Agency)
- Horizontal menu: WORK, SERVICES, STUDIO, BLOG, SHOP, PAGES
- Cart icon with item count
- "LET'S TALK" CTA button (black background, white text)
- Social icons (likely light/dark mode toggle)
- **Sticky behavior**: Remains visible on scroll
- **Mobile**: Hamburger menu

### 2. Hero Section
**Layout**: Split 60/40 (text left, image right)

**Left Side**:
- Headline: "We are a digital agency from [City]" (large, bold)
- Subheading: 2-3 lines of descriptive text (gray, smaller)
- Small accent element (geometric shape or icon)

**Right Side**:
- Hero image: Professional mockup image (two people collaborating, working scene)
- Border radius: Subtle rounded corners (12-16px)

**Spacing**: 
- Headline to subtext: 20px
- Subtext to bottom: 60px
- Section height: Full viewport or 600px+ to create visual impact

---

### 3. Our Clients Section
**Layout**: Single row, horizontally centered

**Design**:
- Headline: "OUR CLIENTS" (small caps or uppercase, 14px, gray)
- Client logos: 6-8 brand logos in a row
- Logo size: ~80-120px height, consistent vertical alignment
- Spacing between logos: 40-60px

**Animation**:
- Logos scroll continuously from right to left
- Animation: `infinite linear` loop
- Duration: 20-30 seconds per complete cycle
- Seamless wrap: Duplicate logo set at the end to create infinite loop effect
- Pause on hover (optional, enhances UX)

**Responsive**:
- Desktop: All logos visible, scrolling
- Tablet: Subset of logos
- Mobile: Smaller logos, slower scroll

---

### 4. Who We Are Section
**Layout**: Left/center aligned text block

**Design**:
- Headline: "Who We Are" (large, bold)
- Body text: 2-3 paragraphs describing company vision/mission
- Optional: Stat cards (e.g., "50+ Projects", "Est. 20XX")
- Background: White or light gray

---

### 5. Our Expertise / What We Do Section
**Layout**: 2x2 card grid (4 cards total)

**Cards**:
1. **Branding**
   - Icon: Circular brush/circle icon (outline style)
   - Title: "BRANDING"
   - Description: 1-2 sentences about branding services

2. **Design**
   - Icon: Geometric/spark icon (outline style)
   - Title: "DESIGN"
   - Description: 1-2 sentences about design services

3. **Video**
   - Icon: Concentric circles icon (outline style)
   - Title: "VIDEO"
   - Description: 1-2 sentences about video services

4. **Content**
   - Icon: Star/sparkle icon (outline style)
   - Title: "CONTENT"
   - Description: 1-2 sentences about content services

**Card Design**:
- Border: Top divider line (2px black)
- Padding: 40px
- Spacing between cards: 40px
- Background: White
- Hover: Subtle shadow or underline animation (optional)

**Responsive**:
- Desktop: 2x2 grid
- Tablet: 2x2 or 1x4 depending on screen
- Mobile: 1x4 single column

---

### 6. Recent Work / Featured Work Section
**Layout**: Alternating left-right pattern (like FYLLA "Featured Work")

**Single Featured Work Item**:
- **Left Side** (60% width):
  - Section label: "FEATURED WORK" (small, uppercase, gray)
  - Project title: Bold, large heading
  - Description: 2-3 sentences about the project
  - CTA Button: "SEE ALL WORK" (black button, white text)
  - Divider line below section label

- **Right Side** (40% width):
  - Project image: High-quality mockup/screenshot of case study
  - Border radius: 12-16px
  - Aspect ratio: 16:9 or slightly square

**For Multiple Projects**:
- Stack vertically with alternating left/right layout
- Each has equal visual weight
- Consistent spacing between items (80px+)

---

### 7. Call To Action (CTA) Section
**Layout**: Full width, dark background

**Design**:
- Background: Black (#000000)
- Text color: White (#FFFFFF)
- Padding: 100px vertical, 60px horizontal
- **Headline**: "Let's create something amazing" (very large, bold, centered)
- **Button**: "GET IN TOUCH" (white text, black or transparent background with white border, 18px font, padding 16px 40px)
- Optional: Decorative element or accent line above/below headline

---

### 8. Footer
**Layout**: Multi-column grid or flex layout

**Columns**:
1. **Company Info**
   - Logo (small version)
   - Tagline or company name

2. **Quick Links**
   - Work
   - Services
   - Blog
   - Contact

3. **Social Media**
   - Links to: LinkedIn, Instagram, Twitter, etc.
   - Icon style: Minimal, outline

4. **Contact Info**
   - Address
   - Email
   - Phone (optional)

**Footer Bottom**:
- Copyright text: "© 2026 Lucifer Agency. All rights reserved."
- Additional links: Privacy Policy, Terms of Service (optional)

**Design**:
- Background: Light gray (#F5F5F5) or white with top border
- Divider line: 1px gray at top
- Padding: 60px horizontal, 40px vertical
- Font size: 14px for most text, smaller for secondary info

**Responsive**:
- Desktop: 4-column grid
- Tablet: 2x2 grid
- Mobile: Single column, stacked

---

## Component Details

### Buttons
- **Primary Button**: Black background, white text, 16px bold, padding 14px 32px
- **Secondary Button**: Transparent background, black text, black 2px border, same padding
- **Hover State**: Opacity 0.8 or slight scale (1.02x)

### Images
- **Hero Image**: Professional, high-quality (1200x800px minimum)
- **Featured Work Images**: Portfolio/case study quality (1000x600px minimum)
- **Client Logos**: SVG preferred, 80-120px height
- **Image Optimization**: Next.js `Image` component with `blur` placeholder

### Icons
- **Style**: Outline/stroke-based (not filled)
- **Size**: 48-64px for section icons, 24px for small icons
- **Color**: Black (#000000)
- **Spacing**: Consistent margins around icons

---

## Interactions & Animations

### Client Logo Scroll
```css
/* Pseudo implementation */
@keyframes scroll-left {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

.clients-scroll {
  animation: scroll-left 25s linear infinite;
}

.clients-scroll:hover {
  animation-play-state: paused;
}
```

### Button Hover
- Opacity decrease or shadow increase
- Smooth transition (0.2-0.3s)

### Section Fade-In (On Scroll)
- Optional: Subtle fade or scale animations as sections come into view
- Use Intersection Observer or AOS library (light implementation)

---

## Responsive Design

### Breakpoints
- **Mobile**: 0px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

### Key Responsive Adjustments
1. **Hero Section**: 
   - Desktop: 60/40 split
   - Tablet: 50/50 or stacked
   - Mobile: Fully stacked, single column

2. **Cards Grid** (Expertise):
   - Desktop: 2x2
   - Tablet: 2x2 or 1x4
   - Mobile: 1x4

3. **Featured Work**:
   - Desktop: Alternating left/right
   - Tablet: May stack or adjust ratio
   - Mobile: Fully stacked

4. **Footer**:
   - Desktop: 4 columns
   - Tablet: 2x2
   - Mobile: Single column

---

## Accessibility

- **Semantic HTML**: Proper heading hierarchy (h1, h2, h3, etc.)
- **ARIA Labels**: On buttons and icons where needed
- **Color Contrast**: All text meets WCAG AA standards (4.5:1 for normal text)
- **Focus States**: Visible focus rings on interactive elements
- **Alt Text**: All images have descriptive alt text
- **Keyboard Navigation**: All interactive elements accessible via keyboard

---

## Performance Considerations

- **Image Optimization**: Use Next.js `Image` component with lazy loading
- **Font Loading**: Use `next/font` for Inter and Pretendard with `display: swap`
- **CSS**: Tailwind CSS for utility-first styling (optimized bundle)
- **Animations**: CSS-based (GPU accelerated) rather than JavaScript
- **Viewport-based Loading**: Lazy load sections below the fold

---

## File Structure (Next.js)

```
lucifer-agency/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (homepage)
│   │   └── globals.css
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Clients.tsx
│   │   ├── WhoWeAre.tsx
│   │   ├── Expertise.tsx
│   │   ├── RecentWork.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   └── constants.ts (colors, fonts, etc.)
│   └── public/
│       ├── images/
│       ├── icons/
│       └── logos/
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-04-09-landing-page-design.md
```

---

## Success Criteria

✅ Pixel-perfect match to FYLLA design aesthetic  
✅ All 7 sections implemented and responsive  
✅ Client logos animate smoothly (right to left, infinite loop)  
✅ Next.js best practices (Image optimization, font loading, TypeScript)  
✅ Fully responsive (mobile, tablet, desktop)  
✅ WCAG AA accessibility standards met  
✅ Performance metrics: LCP < 2.5s, CLS < 0.1  
✅ Clean, maintainable code structure  

---

## Notes

- The "Recent Work" section can display 1-3 featured projects using the alternating layout pattern
- Consider using mock images/logos initially; can be replaced with real content later
- The client logo animation can be pause-on-hover for better UX
- All text content (Lorem Ipsum) will be replaced with actual agency copy in future iterations
