"use client";

export default function CTA() {
  return (
    <section className="bg-black text-white py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-1 h-12 bg-white mx-auto mb-8 opacity-50" />
        <h2 className="text-5xl md:text-7xl font-semibold mb-12 leading-tight">
          Let&apos;s create something amazing
        </h2>
        <button className="border-2 border-white text-white px-12 py-4 text-sm font-semibold uppercase hover:bg-white hover:text-black transition">
          Get In Touch
        </button>
      </div>
    </section>
  );
}
