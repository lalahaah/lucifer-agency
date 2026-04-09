"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

// Icon components for each service
const BrandingIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const DesignIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 21h18v-2H3v2z" />
    <path d="M6 6h12v9H6z" />
    <path d="M9 3h6" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="2" />
    <path d="M9 16V8l7 4-7 4z" />
  </svg>
);

const ContentIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
    <path d="M10 16l4-4-4-4" />
  </svg>
);

const iconMap = {
  branding: <BrandingIcon />,
  design: <DesignIcon />,
  video: <VideoIcon />,
  content: <ContentIcon />,
};

export default function Expertise() {
  return (
    <section className="py-16 px-6 md:px-12 bg-ivory border-b border-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-8 md:gap-12">
          {/* Left side - 1/3: Label and divider */}
          <div className="w-1/3 flex items-start gap-4 md:gap-6 flex-shrink-0">
            <div className="h-96 border-r border-gray-300"></div>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest leading-relaxed">
                What<br />
                We<br />
                Do
              </p>
            </div>
          </div>

          {/* Right side - 2/3: Cards grid */}
          <div className="w-2/3">
            <div className="grid grid-cols-2 gap-x-12 gap-y-12 md:gap-x-16 md:gap-y-12">
              {EXPERTISE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col gap-4"
                >
                  {/* Icon */}
                  <div className="w-10 h-10 text-gray-700 flex items-center justify-center flex-shrink-0">
                    {iconMap[card.icon as keyof typeof iconMap] || <span>◎</span>}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide mb-3">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
