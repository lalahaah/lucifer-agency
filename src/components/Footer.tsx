"use client";

import { EXPERTISE_CARDS, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-bold mb-4">{SITE.name}</h3>
            <p className="text-sm text-gray-600">
              아이디어와 스토리로 브랜드를 움직이는 마케팅 커뮤니케이션 에이전시
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Work</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#work" className="hover:text-black transition">Recent Projects</a></li>
              <li><a href={SITE.profilePdf} download className="hover:text-black transition">Company Profile</a></li>
              <li><a href={SITE.golfzonMediaPdf} download className="hover:text-black transition">Golfzon Media Deck</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Services</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {EXPERTISE_CARDS.map((card) => (
                <li key={card.id}>
                  <a href="#services" className="hover:text-black transition">{card.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href={`mailto:${SITE.email}`} className="hover:text-black transition">{SITE.email}</a></li>
              <li><a href={SITE.phoneHref} className="hover:text-black transition">{SITE.phone}</a></li>
              <li>{SITE.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2026 {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href={SITE.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-600 hover:text-black transition"
            >
              Instagram {SITE.instagram}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
