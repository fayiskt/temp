import React from "react";

export default function MainSection() {
  return (
    <main className="bg-white">
      <section className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-12">
        {/* Layout: on mobile we show image first then text (flex-col-reverse),
            on md+ screens we show text left and image right (flex-row) */}
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-8 md:gap-12">
          {/* Text column (left on desktop, below on mobile) */}
          <div className="w-full md:w-1/2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Build beautiful interfaces, faster
            </h1>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
              Craft responsive, accessible layouts with Tailwind — quick to
              iterate and simple to maintain. This section demonstrates a clean
              two-column desktop layout that stacks with the image on top for
              smaller screens.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/#"
                className="inline-block bg-blue-600 text-white px-5 py-3 rounded-md shadow hover:bg-blue-700 transition"
              >
                Get started
              </a>
              <a
                href="/#"
                className="text-blue-600 hover:underline"
              >
                Learn more
              </a>
            </div>
          </div>

          {/* Image column (right on desktop, on top on mobile) */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="w-full max-w-md h-64 md:h-96 bg-gray-100 rounded-lg shadow-lg overflow-hidden flex items-center justify-center">
              {/* simple SVG placeholder */}
              <svg
                className="w-2/3 h-2/3 text-gray-300"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="0" y="0" width="24" height="24" rx="4" fill="currentColor" />
                <path d="M4 15l4-5 3 4 5-7 4 9H4z" fill="#ffffff" opacity="0.25" />
              </svg>
              <span className="sr-only">Image placeholder</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}