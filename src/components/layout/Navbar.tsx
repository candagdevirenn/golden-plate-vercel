import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/lib/restaurant";
import logo from "@/assets/logo-keyfi-alem.png";

const NAV_LINKS = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/hakkimizda", label: "Hakkımızda" },
  { to: "/menu", label: "Menü" },
  { to: "/galeri", label: "Galeri" },
  { to: "/yorumlar", label: "Yorumlar" },
  { to: "/iletisim", label: "İletişim" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-background/90 backdrop-blur-xl border-b border-border/70 shadow-soft"
          : "bg-background/30 backdrop-blur-sm"
      )}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5 md:gap-3" aria-label="KEYF-İ ALEM Cafe & Restoran">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src={logo}
              alt="KEYF-İ ALEM logosu"
              width={44}
              height={44}
              className="relative h-10 w-10 md:h-12 md:w-12 object-contain drop-shadow-[0_2px_6px_hsl(var(--primary)/0.35)]"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[11px] md:text-sm tracking-[0.2em] text-primary">KEYF-İ ALEM</div>
            <div className="font-serif text-[10px] md:text-xs text-muted-foreground italic">{RESTAURANT.tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors",
                  "after:absolute after:left-1/2 after:bottom-1 after:h-px after:bg-primary after:transition-all after:duration-300 after:-translate-x-1/2",
                  isActive
                    ? "text-primary after:w-6"
                    : "text-foreground/80 hover:text-primary after:w-0 hover:after:w-6"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${RESTAURANT.phone}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
          >
            <Phone className="h-4 w-4" />
            {RESTAURANT.phoneDisplay}
          </a>
          <Button asChild variant="gold" size="sm">
            <Link to="/rezervasyon">Rezervasyon</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${RESTAURANT.phone}`}
            aria-label="Ara"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/30"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated border border-border text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menü"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container pb-6 pt-2 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-3 rounded-xl font-serif text-lg transition-colors",
                  isActive ? "bg-surface text-primary" : "text-foreground/80 hover:bg-surface/60"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button asChild variant="gold" className="mt-4">
            <Link to="/rezervasyon">Rezervasyon Yap</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
