import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import KnightMark from "@/components/KnightMark";
import { useTheme } from "@/components/ThemeProvider";
import { goToHomeSection } from "@/lib/scroll-to-section";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Off the clock", href: "#off-the-clock" },
  { label: "Contact", href: "#contact" },
];

/**
 * The nav link for whatever is a third of the way down the screen. Sections
 * without a link count towards the one before (client work under Projects).
 */
function currentSection() {
  const page = document.documentElement;
  const last = NAV_LINKS[NAV_LINKS.length - 1].href;
  if (
    document.querySelector(last) &&
    window.scrollY > 10 &&
    window.scrollY + window.innerHeight >= page.scrollHeight - 2
  ) {
    return last;
  }
  const line = window.innerHeight / 3;
  let current: string | null = null;
  for (const { href } of NAV_LINKS) {
    const section = document.querySelector(href);
    if (section && section.getBoundingClientRect().top <= line) current = href;
  }
  return current;
}

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setActiveHref(currentSection());
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location]);

  const go = (href: string) => {
    setMenuOpen(false);
    goToHomeSection(href, () => setLocation("/"));
  };

  const link = ({ label, href }: { label: string; href: string }, className: string) => (
    <a
      key={href}
      href={`/${href}`}
      aria-current={activeHref === href ? "location" : undefined}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        go(href);
      }}
    >
      {label}
    </a>
  );

  const solid = isScrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid
          ? "bg-background text-foreground shadow-[0_1px_0_hsl(var(--border))]"
          : location === "/"
            ? "text-pool-ink"
            : "text-foreground",
      )}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a
          href="/#home"
          aria-label="Avi Watwani, home"
          className="flex min-h-11 items-center gap-2.5"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
        >
          <KnightMark className="h-10 w-10" />
          {(solid || location !== "/") && <span className="font-display text-2xl">Avi</span>}
        </a>

        <div className="hidden items-center gap-7 font-semibold lg:flex">
          {NAV_LINKS.map((item) =>
            link(item, "decoration-rope decoration-2 underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-4"),
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to day" : "Switch to night"}
            className="flex h-11 w-11 items-center justify-center rounded-full"
          >
            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          >
            {menuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="wrap flex flex-col pb-6 lg:hidden">
          {NAV_LINKS.map((item) => link(item, "py-2 font-display text-3xl decoration-rope decoration-4 underline-offset-4 aria-[current]:underline"))}
        </div>
      )}
    </header>
  );
}
