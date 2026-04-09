"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-bold mb-4">LUCIFER</h3>
            <p className="text-sm text-gray-600">
              A digital agency creating remarkable brand experiences.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Work</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition">All Projects</a></li>
              <li><a href="#" className="hover:text-black transition">Case Studies</a></li>
              <li><a href="#" className="hover:text-black transition">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Services</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition">Branding</a></li>
              <li><a href="#" className="hover:text-black transition">Design</a></li>
              <li><a href="#" className="hover:text-black transition">Video</a></li>
              <li><a href="#" className="hover:text-black transition">Content</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase mb-4 text-gray-900">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="mailto:hello@lucifer.agency" className="hover:text-black transition">hello@lucifer.agency</a></li>
              <li><a href="tel:+351215000000" className="hover:text-black transition">+351 215 000 000</a></li>
              <li>Lisbon, Portugal</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2026 Lucifer Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">LinkedIn</a>
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">Instagram</a>
            <a href="#" className="text-xs text-gray-600 hover:text-black transition">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
