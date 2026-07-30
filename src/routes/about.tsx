import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Map, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { IMAGES } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "О TravelMate — команда и миссия" },
      {
        name: "description",
        content: "TravelMate — платформа природных путешествий: маршруты, гиды и ответственный туризм.",
      },
      { property: "og:title", content: "О TravelMate — команда и миссия" },
      { property: "og:description", content: "Платформа природных путешествий и ответственного туризма." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  const values = [
    { Icon: Leaf, title: "Eco first", text: "Маршруты проверены на минимальное воздействие на природу." },
    { Icon: Users, title: "Local guides", text: "380 гидов, которые живут рядом со своими тропами." },
    { Icon: ShieldCheck, title: "Safety", text: "Каждый маршрут содержит план безопасности и контакты." },
    { Icon: Map, title: "Offline ready", text: "Карты и чек-листы доступны без связи в горах." },
  ];

  return (
    <>
      <PageHeader title={t("page.about.title")} subtitle={t("page.about.sub")} />
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Reveal>
          <img
            src={IMAGES.waterfall}
            alt=""
            loading="lazy"
            className="h-80 w-full rounded-[30px] object-cover shadow-lift"
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="card-lift h-full rounded-[24px] bg-card p-6 shadow-soft">
                <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary">
                  <v.Icon className="size-5" />
                </span>
                <h2 className="mt-4 font-bold">{v.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}