import { Link } from "@tanstack/react-router";
import { Bell, Heart, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LANGS, useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { DESTINATIONS } from "@/data/travel";

const NAV = [
  { to: "/", key: "nav.home" },
  { to: "/destinations", key: "nav.destinations" },
  { to: "/tours", key: "nav.tours" },
  { to: "/map", key: "nav.map" },
  { to: "/planner", key: "nav.routes" },
  { to: "/community", key: "nav.community" },
  { to: "/blog", key: "nav.blog" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = DESTINATIONS.filter((d) =>
    d.name[lang].toLowerCase().includes(query.trim().toLowerCase()),
  );
  const current = LANGS.find((l) => l.code === lang)!;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        className={`mx-auto flex max-w-7xl items-center gap-3 rounded-[26px] px-4 py-2.5 transition-all duration-500 ${
          scrolled ? "glass" : "border border-transparent bg-transparent"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-lg font-extrabold tracking-tight text-foreground">TravelMate</span>
        </Link>

        <ul className="mx-auto hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-secondary-foreground" }}
                className="rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:bg-secondary hover:text-secondary-foreground"
              >
                {t(item.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1.5 xl:ml-0">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t("common.search")}>
                <Search className="size-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-3xl sm:max-w-lg">
              <DialogTitle className="sr-only">{t("nav.search")}</DialogTitle>
              <Input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("nav.search")}
                className="h-12 rounded-2xl"
              />
              <ul className="max-h-72 space-y-1 overflow-y-auto">
                {results.map((d) => (
                  <li key={d.id}>
                    <Link
                      to="/destinations/$id"
                      params={{ id: d.id }}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-secondary"
                    >
                      <img
                        src={d.image}
                        alt=""
                        loading="lazy"
                        className="size-11 rounded-xl object-cover"
                      />
                      <span>
                        <span className="block text-sm font-semibold">{d.name[lang]}</span>
                        <span className="block text-xs text-muted-foreground">
                          {d.country[lang]}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
                {results.length === 0 ? (
                  <li className="py-6 text-center text-sm text-muted-foreground">
                    {t("common.empty")}
                  </li>
                ) : null}
              </ul>
            </DialogContent>
          </Dialog>

          <Button variant="ghost" size="icon" aria-label="Wishlist" className="hidden sm:inline-flex">
            <Heart className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative hidden sm:inline-flex"
          >
            <Bell className="size-4" />
            <span className="absolute top-2 right-2 size-2 rounded-full bg-accent" />
          </Button>
          <Button variant="ghost" size="icon" onClick={toggle} aria-label={t("theme.toggle")}>
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1.5">
                <span aria-hidden>{current.flag}</span>
                <span className="hidden text-xs sm:inline">{current.label}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-2xl">
              {LANGS.map((l) => (
                <DropdownMenuItem key={l.code} onClick={() => setLang(l.code)} className="gap-2">
                  <span aria-hidden>{l.flag}</span>
                  {l.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild variant="ghost" size="sm" className="hidden lg:inline-flex">
            <Link to="/login">{t("nav.login")}</Link>
          </Button>
          <Button asChild variant="hero" size="sm" className="hidden lg:inline-flex">
            <Link to="/register">{t("nav.register")}</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm">
              <div className="mt-8 flex flex-col gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-2xl px-4 py-3 text-base font-medium transition-colors hover:bg-secondary"
                  >
                    {t(item.key)}
                  </Link>
                ))}
                <div className="mt-4 flex gap-2">
                  <Button asChild variant="outline" className="flex-1">
                    <Link to="/login">{t("nav.login")}</Link>
                  </Button>
                  <Button asChild variant="hero" className="flex-1">
                    <Link to="/register">{t("nav.register")}</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}