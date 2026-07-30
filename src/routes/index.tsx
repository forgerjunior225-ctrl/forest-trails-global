import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Bike,
  Camera,
  Compass,
  Fish,
  Flame,
  Mountain,
  Star,
  Tent,
  TreePine,
  Waves,
} from "lucide-react";
import { toast } from "sonner";
import { Hero } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DestinationCard } from "@/components/site/DestinationCard";
import { Counter } from "@/components/site/Counter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";
import { DESTINATIONS, FAQ, GUIDES, IMAGES, POSTS, REVIEWS, TOURS } from "@/data/travel";

export const Route = createFileRoute("/")({
  component: Index,
});

const CATEGORY_ICONS = [
  { key: "cat.mountains", Icon: Mountain },
  { key: "cat.forests", Icon: TreePine },
  { key: "cat.camping", Icon: Tent },
  { key: "cat.lakes", Icon: Waves },
  { key: "cat.adventure", Icon: Compass },
  { key: "cat.family", Icon: Flame },
  { key: "cat.historical", Icon: Camera },
  { key: "cat.luxury", Icon: Fish },
];

function Index() {
  const { t, lang } = useI18n();
  const [email, setEmail] = useState("");

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="mx-auto -mt-16 max-w-7xl px-5">
        <Reveal className="glass grid grid-cols-2 gap-6 rounded-[28px] p-8 lg:grid-cols-4">
          {[
            { to: 128000, label: t("stats.travelers") },
            { to: 2400, label: t("stats.routes") },
            { to: 380, label: t("stats.guides") },
            { to: 64, label: t("stats.countries") },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-gradient sm:text-4xl">
                <Counter to={s.to} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Destinations */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading
          eyebrow="TravelMate"
          title={t("section.destinations")}
          subtitle={t("section.destinations.sub")}
          action={
            <Button asChild variant="outline">
              <Link to="/destinations">{t("common.explore")}</Link>
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.06}>
              <DestinationCard d={d} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 opacity-15 animate-river" style={{ backgroundImage: "var(--gradient-river)" }} />
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading
            title={t("section.categories")}
            subtitle={t("section.categories.sub")}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CATEGORY_ICONS.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 0.04}>
                <Link
                  to="/destinations"
                  className="card-lift flex flex-col items-center gap-3 rounded-[24px] bg-card p-6 text-center shadow-soft"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-semibold">{t(key)}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tours */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading
          title={t("section.tours")}
          subtitle={t("section.tours.sub")}
          action={
            <Button asChild variant="outline">
              <Link to="/tours">{t("common.explore")}</Link>
            </Button>
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {TOURS.slice(0, 3).map((tour, i) => {
            const dest = DESTINATIONS.find((d) => d.id === tour.destinationId)!;
            return (
              <Reveal key={tour.id} delay={i * 0.06}>
                <div className="card-lift flex h-full flex-col overflow-hidden rounded-[26px] bg-card shadow-soft">
                  <img
                    src={dest.image}
                    alt={tour.title[lang]}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-lg font-bold">{tour.title[lang]}</h3>
                    <p className="text-sm text-muted-foreground">
                      {tour.guide} · {tour.level[lang]} · {tour.days} {t("common.days")}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="text-xl font-extrabold text-primary">€{tour.price}</span>
                      <Button size="sm" onClick={() => toast.success(t("common.book"))}>
                        {t("common.book")}
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <SectionHeading title={t("section.guides")} subtitle={t("section.guides.sub")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.05}>
              <div className="card-lift rounded-[24px] bg-card p-6 text-center shadow-soft">
                <span className="mx-auto grid size-16 place-items-center rounded-full surface-forest text-xl font-bold">
                  {g.initials}
                </span>
                <h3 className="mt-4 font-bold">{g.name}</h3>
                <p className="text-sm text-muted-foreground">{g.spec[lang]}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                  <Star className="size-4 fill-accent text-accent" /> {g.rating} · {g.trips}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading title={t("section.reviews")} subtitle={t("section.reviews.sub")} />
          <div className="grid gap-6 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.07}>
                <figure className="glass h-full rounded-[26px] p-7">
                  <div className="flex gap-1">
                    {Array.from({ length: r.rating }).map((_, k) => (
                      <Star key={k} className="size-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                    “{r.text[lang]}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">
                    {r.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading title={t("section.gallery")} subtitle={t("section.gallery.sub")} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Object.entries(IMAGES).map(([key, src], i) => (
            <Reveal key={key} delay={i * 0.05}>
              <motion.img
                whileHover={{ scale: 1.03 }}
                src={src}
                alt={key}
                loading="lazy"
                className={`w-full rounded-[24px] object-cover shadow-soft ${
                  i % 5 === 0 ? "h-72" : "h-56"
                }`}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <SectionHeading
          title={t("section.blog")}
          subtitle={t("section.blog.sub")}
          action={
            <Button asChild variant="outline">
              <Link to="/blog">{t("common.explore")}</Link>
            </Button>
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <article className="card-lift overflow-hidden rounded-[26px] bg-card shadow-soft">
                <img src={p.image} alt={p.title[lang]} loading="lazy" className="h-48 w-full object-cover" />
                <div className="p-6">
                  <span className="text-xs font-bold tracking-wide text-primary uppercase">
                    {p.tag[lang]}
                  </span>
                  <h3 className="mt-2 text-lg font-bold">{p.title[lang]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt[lang]}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <SectionHeading title={t("section.faq")} subtitle={t("section.faq.sub")} />
        <Accordion type="single" collapsible className="space-y-3">
          {FAQ.map((f, i) => (
            <AccordionItem
              key={i}
              value={`i${i}`}
              className="rounded-[22px] border border-border bg-card px-5"
            >
              <AccordionTrigger className="text-left font-semibold">{f.q[lang]}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a[lang]}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-5 pb-8">
        <Reveal className="surface-forest overflow-hidden rounded-[32px] px-8 py-14 text-center shadow-lift">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t("section.newsletter")}</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-85">{t("section.newsletter.sub")}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success(t("newsletter.done"));
              setEmail("");
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("newsletter.placeholder")}
              className="h-12 rounded-full border-white/25 bg-white/15 text-current placeholder:text-current/60"
            />
            <Button type="submit" variant="glass" size="lg">
              {t("newsletter.cta")}
            </Button>
          </form>
        </Reveal>
      </section>
    </>
  );
}
