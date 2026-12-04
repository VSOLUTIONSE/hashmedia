import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brand } from "@/data/brand";
import logo from "@/assets/hash-media-logo.webp.asset.json";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const Wordmark = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="group flex items-center gap-3 text-foreground" aria-label="Hash Media home">
    <img src={logo.url} alt="Hash Media" className="site-logo h-9 w-auto md:h-10" width={109} height={36} />
  </Link>
);

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > window.innerHeight * 0.85);
      if (y > 160 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y <= 160) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${hidden && !isMenuOpen ? "-translate-y-full" : "translate-y-0"} ${isScrolled || location.pathname !== "/" ? "nav-cream" : "bg-transparent nav-on-hero"}`}>
        <div className="container flex h-20 items-center justify-between">
          <Wordmark />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = link.href === "/" ? location.pathname === "/" : location.pathname.startsWith(link.href.split("#")[0]) && link.href !== "/#services";
              return (
                <Link key={link.href} to={link.href} className={`group relative py-2 text-sm font-semibold transition-colors ${active ? "text-foreground" : "text-foreground/65 hover:text-foreground"}`}>
                  {link.label}
                  <span className={`absolute inset-x-0 bottom-0 h-px origin-left bg-electric transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn-pill hidden !px-6 !py-3 sm:inline-flex">
              Get A Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button onClick={() => setIsMenuOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground lg:hidden" aria-label="Open menu" aria-expanded={isMenuOpen} aria-controls="mobile-menu">
              <Menu className="h-4 w-4" /> Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div id="mobile-menu" className="spectrum-hero fixed inset-0 z-[100] overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="spectrum-grain absolute inset-0" />
            <div className="relative z-10 flex h-full flex-col">
              <div className="container flex h-20 items-center justify-between">
                <Wordmark onClick={() => setIsMenuOpen(false)} />
                <button onClick={() => setIsMenuOpen(false)} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground" aria-label="Close menu">
                  Close <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="container flex flex-1 items-center" aria-label="Menu">
                <ul className="w-full">
                  {navLinks.map((link, index) => (
                    <motion.li key={link.href} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="border-b border-primary-foreground/20">
                      <Link to={link.href} onClick={() => setIsMenuOpen(false)} className="group flex items-center justify-between py-3 text-primary-foreground">
                        <span className="display-type text-[clamp(2.7rem,9vw,5.5rem)] transition-transform duration-300 group-hover:translate-x-3">{link.label}</span>
                        <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:rotate-45" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="container flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <a href={`mailto:${brand.email}`} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">{brand.email}</a>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="btn-pill">Get A Free Quote <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
