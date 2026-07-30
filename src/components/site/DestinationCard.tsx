import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { Destination } from "@/data/travel";

export function DestinationCard({ d }: { d: Destination }) {
  const { lang, t } = useI18n();
  const [liked, setLiked] = useState(false);

  return (
    <article className="card-lift group relative overflow-hidden rounded-[26px] bg-card shadow-soft">
      <Link to="/destinations/$id" params={{ id: d.id }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={d.image}
            alt={d.name[lang]}
            loading="lazy"
            width={1024}
            height={768}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white">
            {t(`cat.${d.category}`)}
          </span>
          <div className="absolute right-4 bottom-3 left-4 text-white">
            <h3 className="text-lg font-bold">{d.name[lang]}</h3>
            <p className="flex items-center gap-1 text-xs text-white/80">
              <MapPin className="size-3" />
              {d.country[lang]}
            </p>
          </div>
        </div>
        <div className="space-y-3 p-5">
          <p className="line-clamp-2 text-sm text-muted-foreground">{d.summary[lang]}</p>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
              <Star className="size-4 fill-accent text-accent" />
              {d.rating.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground">
              {t("common.from")}{" "}
              <span className="text-base font-bold text-primary">€{d.price}</span> · {d.days}{" "}
              {t("common.days")}
            </span>
          </div>
        </div>
      </Link>
      <button
        type="button"
        aria-label="wishlist"
        onClick={() => setLiked((v) => !v)}
        className="glass absolute top-3 right-3 grid size-9 place-items-center rounded-full text-white transition-transform hover:scale-110"
      >
        <Heart className={`size-4 ${liked ? "fill-accent text-accent" : ""}`} />
      </button>
    </article>
  );
}