import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Droplet, Mountain, Tent, TreePine, Waves } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { MAP_POINTS } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Интерактивная карта маршрутов — TravelMate" },
      {
        name: "description",
        content: "Тропы, кемпинги, водопады, озёра и национальные парки на одной живой карте.",
      },
      { property: "og:title", content: "Интерактивная карта маршрутов — TravelMate" },
      { property: "og:description", content: "Тропы, кемпинги и парки на одной карте." },
    ],
  }),
  component: MapPage,
});

const TYPES = {
  peak: { Icon: Mountain, color: "text-wood" },
  lake: { Icon: Waves, color: "text-river" },
  camp: { Icon: Tent, color: "text-primary" },
  waterfall: { Icon: Droplet, color: "text-sky" },
  park: { Icon: TreePine, color: "text-emerald" },
} as const;

function MapPage() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<string | null>(null);
  const [layers, setLayers] = useState<string[]>(Object.keys(TYPES));

  const toggle = (k: string) =>
    setLayers((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));

  return (
    <>
      <PageHeader title={t("page.map.title")} subtitle={t("page.map.sub")} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 lg:grid-cols-[1fr_300px]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] shadow-lift">
          <div className="absolute inset-0 animate-river" style={{ backgroundImage: "var(--gradient-forest)" }} />
          <svg viewBox="0 0 100 62" className="absolute inset-0 size-full" preserveAspectRatio="none">
            <path
              d="M8 60 Q22 40 30 44 T54 30 T78 24 T96 6"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="0.8"
              strokeDasharray="2 1.4"
            />
            <path
              d="M0 46 Q20 38 34 48 T70 44 T100 52"
              fill="none"
              stroke="rgba(56,189,248,0.65)"
              strokeWidth="1.6"
            />
          </svg>
          {MAP_POINTS.filter((p) => layers.includes(p.type)).map((p) => {
            const { Icon } = TYPES[p.type as keyof typeof TYPES];
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id === active ? null : p.id)}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                aria-label={p.label[lang]}
              >
                <motion.span
                  whileHover={{ scale: 1.15 }}
                  animate={active === p.id ? { scale: 1.2 } : { scale: 1 }}
                  className="glass grid size-10 place-items-center rounded-full text-white shadow-lift"
                >
                  <Icon className="size-4" />
                </motion.span>
                {active === p.id ? (
                  <span className="glass absolute top-12 left-1/2 w-40 -translate-x-1/2 rounded-2xl p-3 text-xs font-semibold text-white">
                    {p.label[lang]}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <aside className="glass h-fit rounded-[26px] p-6">
          <h2 className="mb-4 font-bold">{t("map.layers")}</h2>
          <div className="space-y-2">
            {Object.entries(TYPES).map(([key, { Icon, color }]) => (
              <Button
                key={key}
                variant={layers.includes(key) ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => toggle(key)}
              >
                <Icon className={`size-4 ${layers.includes(key) ? "" : color}`} />
                <span className="capitalize">{key}</span>
              </Button>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}