import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-24 border-t border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-lg font-extrabold tracking-tight">TravelMate</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{t("footer.tagline")}</p>
        </div>
        <FooterCol
          title={t("footer.explore")}
          links={[
            { to: "/destinations", label: t("nav.destinations") },
            { to: "/tours", label: t("nav.tours") },
            { to: "/map", label: t("nav.map") },
            { to: "/planner", label: t("nav.routes") },
          ]}
        />
        <FooterCol
          title={t("footer.company")}
          links={[
            { to: "/about", label: t("nav.about") },
            { to: "/blog", label: t("nav.blog") },
            { to: "/community", label: t("nav.community") },
          ]}
        />
        <FooterCol
          title={t("footer.support")}
          links={[
            { to: "/contact", label: t("nav.contact") },
            { to: "/login", label: t("nav.login") },
            { to: "/register", label: t("nav.register") },
          ]}
        />
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TravelMate. {t("footer.rights")}
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide text-foreground uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}