import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data.js";
import logo from '../assets/logo.png'


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur border-b border-line"
          : "bg-transparent"
      }`}
    >
      <nav className="section-pad flex items-center justify-between h-16 lg:h-20">
        <a href="#home" className="flex items-center gap-2">
  <img src={logo} alt="Pushpendra Rajput" className="h-12 w-auto" />
</a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-muted">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-lime transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-olive px-4 py-2 text-sm font-medium text-bone hover:bg-olive hover:text-ink transition-colors"
        >
          Let's talk
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-bone p-2 -mr-2"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink border-t border-line">
          <ul className="flex flex-col section-pad py-4 gap-1 font-mono text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3 text-muted hover:text-lime transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="inline-flex items-center rounded-full border border-olive px-4 py-2 text-sm font-medium text-bone"
              >
                Let's talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
