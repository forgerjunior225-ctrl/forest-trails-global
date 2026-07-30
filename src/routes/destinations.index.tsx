import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { DestinationCard } from "@/components/site/DestinationCard";
import { Reveal } from "@/components/site/Reveal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CATEGORIES, DESTINATIONS } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/destinations/")({
  head: () => ({
    meta: [
      { title: "Направления — TravelMate" },
      {
        name: "description",
        content: "Озёра, горы, леса и кемпинги: подберите природное направление по фильтрам.",
      },
      { property: "og:title", content: "Направления — TravelMate" },
      { property: "og:description", content: "Подберите природное направление по фильтрам." },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState<"rating" | "price">("rating");

  const list = useMemo(() => {
    return DESTINATIONS.filter(
      (d) =>
        (cat === "all" || d.category === cat) &&
        (d.name[lang].toLowerCase().includes(q.toLowerCase()) ||
          d.country[lang].toLowerCase().includes(q.toLowerCase())),
    ).sort((a, b) => (sort === "rating" ? b.rating - a.rating : a.price - b.price));
  }, [q, cat, sort, lang]);

  return (
    <>
      <PageHeader title={t("page.destinations.title")} subtitle={t("page.destinations.sub")}>
        <div className="glass mt-8 flex flex-col gap-4 rounded-[26px] p-5">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("common.search")}
            className="h-12 rounded-2xl"
          />
          <div className="flex flex-wrap gap-2">
            <Chip active={cat === "all"} onClick={() => setCat("all")}>
              {t("common.all")}
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
                {t(`cat.${c}`)}
              </Chip>
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={sort === "rating" ? "default" : "outline"}
              onClick={() => setSort("rating")}
            >
              ★ {t("common.rating")}
            </Button>
            <Button
              size="sm"
              variant={sort === "price" ? "default" : "outline"}
              onClick={() => setSort("price")}
            >
              € {t("common.from")}
            </Button>
          </div>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.05}>
                <DestinationCard d={d} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-dashed border-border py-24 text-center">
            <SearchX className="mx-auto size-10 text-muted-foreground" />
            <p className="mt-4 text-lg font-semibold">{t("common.empty")}</p>
            <p className="text-sm text-muted-foreground">{t("common.emptyHint")}</p>
          </div>
        )}
      </section>
    </>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
        active
          ? "bg-primary text-primary-foreground shadow-soft"
          : "bg-card text-foreground hover:bg-secondary"
      }`}
    >
      {children}
    </button>
  );
}