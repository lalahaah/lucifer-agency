"use client";

export default function WhoWeAre() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 leading-tight">
          Who We Are
        </h2>
        <div className="space-y-6 text-lg text-gray-600">
          <p>
            We are a creative agency dedicated to transforming brands through innovative design,
            strategic thinking, and compelling storytelling. Our team brings together diverse
            expertise in branding, digital design, video production, and content creation.
          </p>
          <p>
            Since our founding, we&apos;ve partnered with industry-leading companies to craft digital
            experiences that captivate, engage, and drive results. We believe in the power of
            creativity combined with strategy to solve business challenges.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-200">
          <div>
            <p className="text-3xl font-semibold">50+</p>
            <p className="text-sm text-gray-600">Projects Completed</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">12+</p>
            <p className="text-sm text-gray-600">Years Experience</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">30+</p>
            <p className="text-sm text-gray-600">Team Members</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">2020</p>
            <p className="text-sm text-gray-600">Year Founded</p>
          </div>
        </div>
      </div>
    </section>
  );
}
