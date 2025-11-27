import React, { useState } from "react";

export default function ContactTwo() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // single onChange for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // submit handler that only prevents default
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
          {/* Left: text (on mobile this appears on top) */}
          <div className="w-full md:w-1/2">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4">
              Let's collaborate
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Have a project in mind or just want to say hi? Tell us a bit
              about what you're working on and we'll get back to you. We
              typically reply within 1-2 business days.
            </p>
          </div>

          {/* Right: form (on mobile this appears below the text) */}
          <div className="w-full md:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
              <div>
                <label htmlFor="ct-name" className="sr-only">
                  Name
                </label>
                <input
                  id="ct-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="ct-email" className="sr-only">
                  Email
                </label>
                <input
                  id="ct-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="ct-phone" className="sr-only">
                  Phone
                </label>
                <input
                  id="ct-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="ct-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="ct-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="inline-block bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}