import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-4 flex items-center">
        {/* logo on the left */}
        <div className="shrink-0">
          <h3 className="text-xl font-bold">LOGO</h3>
        </div>

        {/* desktop links: aligned to the right */}
        <nav className="hidden md:flex ml-auto items-center space-x-8">
          <a className="text-white/90 hover:text-white transition-colors" href="/#">Home</a>
          <a className="text-white/90 hover:text-white transition-colors" href="/#">My work</a>
          <a className="text-white/90 hover:text-white transition-colors" href="/#">Blog</a>
          <a className="text-white/90 hover:text-white transition-colors" href="/#">About me</a>
        </nav>

        {/* mobile hamburger button on the right (smaller size, white) */}
        <button
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden ml-auto z-30"
        >
          {/* three lines: smaller (w-5) and elegantly transform into an X */}
          <span
            className={
              "block w-5 h-0.5 bg-white transform transition duration-300 ease-in-out " +
              (open ? "rotate-45 translate-y-1" : "-translate-y-1")
            }
          />
          <span
            className={
              "block w-5 h-0.5 bg-white my-0.5 transition-opacity duration-200 ease-in-out " +
              (open ? "opacity-0" : "opacity-100")
            }
          />
          <span
            className={
              "block w-5 h-0.5 bg-white transform transition duration-300 ease-in-out " +
              (open ? "-rotate-45 -translate-y-1" : "translate-y-1")
            }
          />
        </button>
      </div>

      {/* mobile menu overlay that reveals top-to-bottom with smooth scale-y animation
          when open it centers the links in the middle of the viewport */}
      <div
        className={
          "md:hidden fixed inset-0 top-14 bg-blue-600 z-20 origin-top transform transition-all duration-300 ease-in-out " +
          (open
            ? "scale-y-100 opacity-100 pointer-events-auto"
            : "scale-y-0 opacity-0 pointer-events-none")
        }
      >
        <nav className="h-[calc(100vh-64px)] flex flex-col items-center justify-center space-y-6">
          <a
            onClick={() => setOpen(false)}
            className="text-white text-lg hover:text-white/90 transition-colors"
            href="/#"
          >
            Home
          </a>
          <a
            onClick={() => setOpen(false)}
            className="text-white text-lg hover:text-white/90 transition-colors"
            href="/#"
          >
            My work
          </a>
          <a
            onClick={() => setOpen(false)}
            className="text-white text-lg hover:text-white/90 transition-colors"
            href="/#"
          >
            Blog
          </a>
          <a
            onClick={() => setOpen(false)}
            className="text-white text-lg hover:text-white/90 transition-colors"
            href="/#"
          >
            About me
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;