import React from "react";

export default function AboutSection() {
  return (
    <section className="w-full bg-gray-50 py-20">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          About
        </h2>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          We design and build clean, responsive interfaces that scale across
          devices. Our focus is on clarity, performance, and delightful user
          experiences — combining thoughtful design with pragmatic engineering to
          help you ship faster and iterate with confidence.
        </p>
      </div>
    </section>
  );
}