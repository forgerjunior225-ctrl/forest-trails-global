import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bookmark, Heart, MessageCircle, Trophy } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { IMAGES, GUIDES } from "@/data/travel";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Сообщество путешественников — TravelMate" },
      {
        name: "description",
        content: "Истории, фото и челленджи путешественников: делитесь маршрутами и вдохновляйтесь.",
      },
      { property: "og:title", content: "Сообщество путешественников — TravelMate" },
      { property: "og:description", content: "Истории, фото и челленджи путешественников." },
    ],
  }),
  component: CommunityPage,
});

const STORIES = [
  { author: "Alina K.", text: "Три дня на хребте: туман ушёл ровно к рассвету.", img: IMAGES.mountain },
  { author: "Marco B.", text: "Озеро было настолько тихим, что слышно было вёсла соседа.", img: IMAGES.lake },
  { author: "Nodira Y.", text: "Первый семейный кемпинг — дети до сих пор вспоминают костёр.", img: IMAGES.camp },
];

function CommunityPage() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t("nav.community")} subtitle={t("section.reviews.sub")} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {STORIES.map((s, i) => (
            <Reveal key={s.author} delay={i * 0.06}>
              <StoryCard {...s} />
            </Reveal>
          ))}
        </div>
        <aside className="glass h-fit rounded-[26px] p-6">
          <h2 className="flex items-center gap-2 font-bold">
            <Trophy className="size-4 text-accent" /> Leaderboard
          </h2>
          <ol className="mt-4 space-y-3">
            {GUIDES.map((g, i) => (
              <li key={g.name} className="flex items-center gap-3 text-sm">
                <span className="grid size-8 place-items-center rounded-full bg-secondary font-bold text-secondary-foreground">
                  {i + 1}
                </span>
                <span className="font-medium">{g.name}</span>
                <span className="ml-auto text-muted-foreground">{g.trips}</span>
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}

function StoryCard({ author, text, img }: { author: string; text: string; img: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <article className="overflow-hidden rounded-[26px] bg-card shadow-soft">
      <img src={img} alt="" loading="lazy" className="h-64 w-full object-cover" />
      <div className="p-6">
        <p className="font-semibold">{author}</p>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
        <div className="mt-4 flex gap-5 text-sm text-muted-foreground">
          <button
            onClick={() => setLiked((v) => !v)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            <Heart className={`size-4 ${liked ? "fill-accent text-accent" : ""}`} /> {liked ? 25 : 24}
          </button>
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="size-4" /> 8
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bookmark className="size-4" /> 3
          </span>
        </div>
      </div>
    </article>
  );
}