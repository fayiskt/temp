import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: summary + contact */}
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold text-white">LOGO</h3>
            <p className="mt-4 text-gray-300 max-w-lg">
              We craft clean, accessible interfaces and help teams ship
              delightful user experiences. If you'd like to work together or
              have any questions, reach out — we'd love to hear from you.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <a
                href="mailto:contact@example.com"
                className="block text-gray-200 hover:text-white transition"
              >
                contact@example.com
              </a>
              <a
                href="tel:+15551234567"
                className="block text-gray-200 hover:text-white transition"
              >
                +1 (555) 123‑4567
              </a>
            </div>
          </div>

          {/* Right: links */}
          <nav
            aria-label="Footer navigation"
            className="md:w-1/2 flex md:justify-end"
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  My work
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="text-gray-300 hover:text-white transition"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-4 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-center md:text-left">
            © {year} Company Name. All rights reserved.
          </p>
          <p className="text-center md:text-right">Designed & built responsibly</p>
        </div>
      </div>
    </footer>
  );
}