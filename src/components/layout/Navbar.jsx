import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Building2, ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { floorLinks, navLinks } from "../../data/siteData.js";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";

const activeLinkClass =
  "relative text-gold after:absolute after:-bottom-[27px] after:left-0 after:h-0.5 after:w-full after:bg-gold after:content-['']";

function Brand({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-2.5 rounded-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
      aria-label="Police Plaza Sreenagar, Munshigonj home"
    >
      <Building2
        aria-hidden="true"
        className="h-9 w-9 text-gold"
        strokeWidth={1.6}
      />
      <span className="flex flex-col font-heading text-base font-semibold leading-[1.05] tracking-[0.08em] sm:text-lg">
        <span>Police Plaza </span>
        <span className="text-gold">Sreenagar, Munshigonj</span>
      </span>
    </Link>
  );
}

function ProjectMenu({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const location = useLocation();
  const isProjectActive = location.pathname.startsWith("/projects");
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="desktop-project-menu"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 rounded-sm text-sm font-medium transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy ${
          isProjectActive ? activeLinkClass : "text-white"
        }`}
      >
        Projects
        <ChevronDown
          aria-hidden="true"
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="desktop-project-menu"
            role="menu"
            aria-label="Project floors"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 top-[calc(100%-1px)] z-50 w-64 -translate-x-1/2 overflow-hidden rounded-b-md border-t-2 border-gold bg-navy-darker py-2 shadow-xl"
          >
            {floorLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                role="menuitem"
                onClick={onNavigate}
                className={({ isActive }) =>
                  `block px-5 py-3 text-sm transition-colors hover:bg-white/5 hover:text-gold focus-visible:bg-white/5 focus-visible:text-gold focus-visible:outline-none ${
                    isActive ? "text-gold" : "text-white/85"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({ onClose }) {
  const [projectsOpen, setProjectsOpen] = useState(false);
  const location = useLocation();
  const isProjectActive = location.pathname.startsWith("/projects");

  return (
    <nav aria-label="Mobile navigation" className="flex h-full flex-col bg-navy px-5 pb-7 pt-4">
      <div className="flex flex-col gap-1">
        {navLinks.map(({ label, to }) =>
          label === "Projects" ? (
            <div key={label}>
              <button
                type="button"
                aria-expanded={projectsOpen}
                aria-controls="mobile-project-menu"
                onClick={() => setProjectsOpen((value) => !value)}
                className={`flex w-full items-center justify-between rounded-sm px-3 py-3.5 text-left text-base font-medium transition-colors hover:bg-white/5 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isProjectActive
                    ? "relative text-gold after:absolute after:bottom-1 after:left-3 after:h-0.5 after:w-8 after:bg-gold after:content-['']"
                    : "text-white"
                }`}
              >
                Projects
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className={`transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {projectsOpen && (
                  <motion.div
                    id="mobile-project-menu"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-3 border-l border-gold/40 py-1 pl-3">
                      {floorLinks.map(({ label, to }) => (
                        <NavLink
                          key={to}
                          to={to}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `block rounded-sm px-3 py-3 text-sm transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                              isActive ? "text-gold" : "text-white/80"
                            }`
                          }
                        >
                          {label}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `relative rounded-sm px-3 py-3.5 text-base font-medium transition-colors hover:bg-white/5 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? "text-gold after:absolute after:bottom-1 after:left-3 after:h-0.5 after:w-8 after:bg-gold after:content-['']"
                    : "text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ),
        )}
      </div>

      <div className="mt-auto pt-8">
        <Button
          to="/contact"
          variant="outline"
          arrow
          onClick={onClose}
          className="w-full justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          Contact Us
        </Button>
      </div>
    </nav>
  );
}

export default function Navbar() {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event) => {
      if (event.matches) closeMenu();
    };
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, [closeMenu]);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      lenis?.start();
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu, lenis]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [menuOpen, closeMenu]);

  const fixed = scrolled || menuOpen;

  return (
    <>
      <header
        className={`${fixed ? "fixed" : "absolute"} inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          fixed
            ? "bg-navy/95 shadow-lg shadow-black/15 backdrop-blur-md"
            : "bg-navy/35 backdrop-blur-[2px] lg:bg-transparent lg:shadow-none"
        }`}
      >
        <Container className="flex min-h-[76px] items-center justify-between gap-5">
          <Brand onClick={closeMenu} />

          <nav
            aria-label="Main navigation"
            className="hidden h-[76px] items-center gap-6 lg:flex"
          >
            {navLinks.map(({ label, to }) =>
              label === "Projects" ? (
                <ProjectMenu key={label} onNavigate={closeMenu} />
              ) : (
                <NavLink
                  key={label}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `rounded-sm text-sm font-medium transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy ${
                      isActive ? activeLinkClass : "text-white"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ),
            )}
          </nav>

          <Button
            to="/contact"
            variant="outline"
            arrow
            className="ml-auto hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy lg:ml-0 lg:inline-flex"
          >
            Contact Us
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-gold/60 text-gold transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-5 w-5" aria-hidden="true">
              <Menu
                size={20}
                className={`absolute inset-0 transition-all duration-200 ${
                  menuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                size={20}
                className={`absolute inset-0 transition-all duration-200 ${
                  menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 cursor-default bg-black/50 lg:hidden"
            />
            <motion.div
              ref={drawerRef}
              id="mobile-navigation-drawer"
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24 }}
              className="fixed bottom-0 right-0 top-[76px] z-40 w-full max-w-sm overflow-y-auto bg-navy shadow-2xl lg:hidden"
            >
              <MobileMenu onClose={closeMenu} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}