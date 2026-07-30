import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  CloudSun,
  Droplets,
  Flame,
  Info,
  MapPin,
  Phone,
  ShieldAlert,
  Star,
  Sunrise,
  Utensils,
  Wind,
} from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DESTINATIONS, IMAGES, REVIEWS } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/destinations/$id")({
  loader: ({ params }) => {
    const d = DESTINATIONS.find((x) => x.id === params.id);
    if (!d) throw notFound();
    return { id: d.id, name: d.name.ru, summary: d.summary.ru };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — TravelMate` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `${loaderData.name} — TravelMate` },
          { property: "og:description", content: loaderData.summary },
        ]
      : [
          { title: "Направление не найдено — TravelMate" },
          { name: "robots", content: "noindex" },
        ],
  }),
  component: DestinationDetail,
});

function DestinationDetail() {
  const { id } = Route.useParams();
  const { t, lang } = useI18n();
  const d = DESTINATIONS.find((x) => x.id === id)!;
  const gallery = Object.values(IMAGES).slice(0, 5);

  return (
    <>
      <section className="relative h-[62vh] min-h-[420px] overflow-hidden">
        <img src={d.image} alt={d.name[lang]} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-10">
          <p className="inline-flex items-center gap-1 text-sm text-white/85">
            <MapPin className="size-4" /> {d.country[lang]}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-6xl">{d.name[lang]}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold text-white">
              <Star className="size-4 fill-accent text-accent" /> {d.rating}
            </span>
            <span className="glass rounded-full px-3 py-1.5 text-sm text-white">
              {t(`cat.${d.category}`)}
            </span>
            <Button variant="hero" onClick={() => toast.success(t("common.book"))}>
              {t("common.book")} · €{d.price}
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">{d.summary[lang]}</p>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-36 w-full rounded-[20px] object-cover shadow-soft transition-transform duration-500 hover:scale-[1.03]"
                />
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Tabs defaultValue="attractions">
              <TabsList className="rounded-full">
                <TabsTrigger value="attractions">Attractions</TabsTrigger>
                <TabsTrigger value="food">Food</TabsTrigger>
                <TabsTrigger value="stay">Stay</TabsTrigger>
                <TabsTrigger value="tips">Tips</TabsTrigger>
              </TabsList>
              <TabsContent value="attractions" className="pt-5">
                <InfoList
                  icon={<Info className="size-4" />}
                  items={[
                    "Смотровая площадка на восточном склоне",
                    "Старый мост через реку",
                    "Тропа к водопаду (4.2 км)",
                  ]}
                />
              </TabsContent>
              <TabsContent value="food" className="pt-5">
                <InfoList
                  icon={<Utensils className="size-4" />}
                  items={["Лесная таверна «Кедр»", "Пекарня у озера", "Фермерский рынок по субботам"]}
                />
              </TabsContent>
              <TabsContent value="stay" className="pt-5">
                <InfoList
                  icon={<Flame className="size-4" />}
                  items={["Эко-отель Pine Retreat", "Кемпинг «Звёздный луг»", "Горный домик у тропы"]}
                />
              </TabsContent>
              <TabsContent value="tips" className="pt-5">
                <InfoList
                  icon={<ShieldAlert className="size-4" />}
                  items={[
                    "Берите слои одежды: перепад до 12°C",
                    "Вода на маршруте — только на 2 стоянках",
                    "Экстренный номер спасателей: 112",
                  ]}
                />
              </TabsContent>
            </Tabs>
          </Reveal>

          <Reveal>
            <h2 className="mb-4 text-2xl font-bold">{t("section.reviews")}</h2>
            <div className="space-y-4">
              {REVIEWS.map((r) => (
                <div key={r.name} className="rounded-[22px] bg-card p-5 shadow-soft">
                  <p className="font-semibold">{r.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text[lang]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <aside className="space-y-5">
          <div className="glass rounded-[26px] p-6">
            <h3 className="flex items-center gap-2 font-bold">
              <CloudSun className="size-4" /> 14°C
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Droplets className="size-4" /> 18%
              </li>
              <li className="flex items-center gap-2">
                <Wind className="size-4" /> 6 m/s
              </li>
              <li className="flex items-center gap-2">
                <Sunrise className="size-4" /> 05:42 / 20:18
              </li>
            </ul>
          </div>
          <div className="rounded-[26px] bg-card p-6 shadow-soft">
            <h3 className="flex items-center gap-2 font-bold">
              <Phone className="size-4" /> SOS
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">112 · 103 · Ranger +41 22 000 11</p>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link to="/map">{t("nav.map")}</Link>
          </Button>
        </aside>
      </section>
    </>
  );
}

function InfoList({ icon, items }: { icon: React.ReactNode; items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-center gap-3 rounded-2xl bg-card p-4 text-sm shadow-soft">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
            {icon}
          </span>
          {i}
        </li>
      ))}
    </ul>
  );
}