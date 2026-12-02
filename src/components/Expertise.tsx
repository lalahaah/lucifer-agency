"use client";

import { EXPERTISE_CARDS } from "@/lib/constants";

// Icon components for each service
const AdvertisingIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="2" />
    <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4" />
    <path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
  </svg>
);

const InteractiveIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="5" />
    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
  </svg>
);

const ExperienceIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const ContentIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z" />
  </svg>
);

const iconMap = {
  advertising: <AdvertisingIcon />,
  interactive: <InteractiveIcon />,
  experience: <ExperienceIcon />,
  content: <ContentIcon />,
};

export default function Expertise() {
  return (
    <section id="services" className="py-16 px-6 md:px-12 bg-ivory border-b border-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left side - 1/3: Label and divider */}
          <div className="w-full md:w-1/3 flex items-start gap-4 md:gap-6 flex-shrink-0">
            <div className="hidden md:block h-96 border-r border-gray-300"></div>
            <div className="pt-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest leading-relaxed">
                What<br />
                We<br />
                Do
              </p>
            </div>
          </div>

          {/* Right side - 2/3: Cards grid */}
          <div className="w-full md:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12 md:gap-x-16 md:gap-y-12">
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
                    <h3 className="text-sm font-semibold uppercase tracking-wide mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-3">{card.subtitle}</p>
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
