import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Star, UserRound } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { DESTINATIONS, TOURS } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/tours")({
  head: () => ({
    meta: [
      { title: "Туры и экспедиции — TravelMate" },
      {
        name: "description",
        content: "Готовые природные программы с гидами: горы, озёра, кемпинг и фототуры.",
      },
      { property: "og:title", content: "Туры и экспедиции — TravelMate" },
      { property: "og:description", content: "Готовые природные программы с гидами." },
    ],
  }),
  component: ToursPage,
});

function ToursPage() {
  const { t, lang } = useI18n();
  const [max, setMax] = useState(800);
  const list = TOURS.filter((x) => x.price <= max);

  return (
    <>
      <PageHeader title={t("page.tours.title")} subtitle={t("page.tours.sub")}>
        <div className="glass mt-8 max-w-md rounded-[26px] p-6">
          <p className="mb-4 text-sm font-semibold">
            {t("planner.budget")}: <span className="text-primary">€{max}</span>
          </p>
          <Slider value={[max]} min={150} max={800} step={10} onValueChange={([v]) => setMax(v)} />
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {list.map((tour, i) => {
            const dest = DESTINATIONS.find((d) => d.id === tour.destinationId)!;
            return (
              <Reveal key={tour.id} delay={i * 0.05}>
                <div className="card-lift flex flex-col overflow-hidden rounded-[26px] bg-card shadow-soft sm:flex-row">
                  <img
                    src={dest.image}
                    alt={tour.title[lang]}
                    loading="lazy"
                    className="h-48 w-full object-cover sm:h-auto sm:w-52"
                  />
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h2 className="text-lg font-bold">{tour.title[lang]}</h2>
                    <p className="text-sm text-muted-foreground">{dest.name[lang]}</p>
                    <ul className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <li className="inline-flex items-center gap-1">
                        <UserRound className="size-3.5" /> {tour.guide}
                      </li>
                      <li className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" /> {tour.days} {t("common.days")}
                      </li>
                      <li className="inline-flex items-center gap-1">
                        <Star className="size-3.5 fill-accent text-accent" /> {tour.rating}
                      </li>
                    </ul>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <span className="text-xl font-extrabold text-primary">€{tour.price}</span>
                      <div className="flex gap-2">
                        <Button asChild variant="outline" size="sm">
                          <Link to="/destinations/$id" params={{ id: dest.id }}>
                            {t("common.details")}
                          </Link>
                        </Button>
                        <Button size="sm" onClick={() => toast.success(t("common.book"))}>
                          {t("common.book")}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}