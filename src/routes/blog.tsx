import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { POSTS } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Блог о природных путешествиях — TravelMate" },
      {
        name: "description",
        content: "Гиды по маршрутам, советы по кемпингу и съёмке природы от команды TravelMate.",
      },
      { property: "og:title", content: "Блог о природных путешествиях — TravelMate" },
      { property: "og:description", content: "Гиды, советы по кемпингу и фотографии природы." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { t, lang } = useI18n();
  return (
    <>
      <PageHeader title={t("page.blog.title")} subtitle={t("page.blog.sub")} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 lg:grid-cols-3">
        {POSTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <article className="card-lift h-full overflow-hidden rounded-[26px] bg-card shadow-soft">
              <img src={p.image} alt={p.title[lang]} loading="lazy" className="h-52 w-full object-cover" />
              <div className="p-6">
                <span className="text-xs font-bold tracking-wide text-primary uppercase">
                  {p.tag[lang]}
                </span>
                <h2 className="mt-2 text-xl font-bold">{p.title[lang]}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt[lang]}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}