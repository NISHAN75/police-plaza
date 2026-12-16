import { useState } from "react";
import { Building2, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../data/siteData.js";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";

function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 text-navy"
      aria-label="Police Plaza home"
    >
      <Building2 aria-hidden="true" className="h-8 w-8 text-gold" strokeWidth={1.7} />
      <span className="font-heading text-lg font-bold tracking-[0.08em]">
        POLICE <span className="text-gold-dark">PLAZA</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-30 border-b border-gold-border bg-cream">
      <Container className="flex min-h-[76px] items-center justify-between gap-5">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-gold-dark ${isActive ? "text-gold-dark" : "text-text-dark"}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Button to="/contact" arrow>
            Get in touch
          </Button>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-gold-border text-navy lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </Container>
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full border-t border-gold-border bg-cream px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 md:px-4">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={label}
                to={to}
                end={to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded px-3 py-3 text-sm font-medium ${isActive ? "text-gold-dark" : "text-text-dark"}`
                }
              >
                {label}
              </NavLink>
            ))}
            <Button to="/contact" arrow className="mt-2" onClick={closeMenu}>
              Get in touch
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
