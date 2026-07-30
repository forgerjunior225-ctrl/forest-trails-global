import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { Compass, Route as RouteIcon, Sparkle } from "lucide-react";
import hero from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

const LEAVES = [12, 28, 44, 61, 77, 89];
const CLOUDS = [
  { top: "18%", size: 180, duration: 70, delay: 0 },
  { top: "28%", size: 120, duration: 95, delay: -30 },
  { top: "12%", size: 240, duration: 120, delay: -60 },
];

export function Hero() {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 140]);
  const contentY = useTransform(scrollY, [0, 700], [0, -60]);
  const fade = useTransform(scrollY, [0, 520], [1, 0]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <motion.img
        src={hero}
        alt="Туманный лес на рассвете с рекой и горами"
        width={1920}
        height={1088}
        style={{ y: imageY }}
        className="absolute inset-0 -z-20 size-full scale-110 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-background" />

      {/* clouds */}
      {CLOUDS.map((c, i) => (
        <span
          key={i}
          className="animate-drift pointer-events-none absolute -z-10 rounded-full bg-white/25 blur-3xl"
          style={{
            top: c.top,
            width: c.size,
            height: c.size / 2.6,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}

      {/* light rays */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 mix-blend-screen"
        style={{
          backgroundImage:
            "conic-gradient(from 200deg at 18% -10%, transparent 0deg, rgba(255,236,190,0.55) 12deg, transparent 26deg, rgba(255,236,190,0.35) 40deg, transparent 60deg)",
        }}
      />

      {/* birds */}
      {[0, 1, 2].map((i) => (
        <motion.svg
          key={i}
          viewBox="0 0 40 12"
          className="pointer-events-none absolute -z-10 h-3 w-10 text-white/70"
          style={{ top: `${20 + i * 6}%` }}
          initial={{ x: "-10vw" }}
          animate={{ x: "110vw", y: [0, -18, 6, 0] }}
          transition={{
            duration: 26 + i * 7,
            repeat: Infinity,
            delay: i * 5,
            ease: "linear",
          }}
        >
          <path
            d="M2 8c5-6 8-6 12 0 4-6 7-6 12 0"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
        </motion.svg>
      ))}

      {/* falling leaves */}
      {LEAVES.map((left, i) => (
        <span
          key={left}
          className="animate-leaf pointer-events-none absolute -z-10 size-3 rounded-tl-full rounded-br-full bg-moss/70"
          style={{
            left: `${left}%`,
            animationDuration: `${16 + i * 3}s`,
            animationDelay: `${i * 3.5}s`,
          }}
        />
      ))}

      {/* fog */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="mx-auto w-full max-w-7xl px-5 pt-28 pb-20"
      >
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
        >
          <Sparkle className="size-3.5" />
          {t("hero.badge")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl text-5xl leading-[1.05] font-extrabold tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl"
        >
          {t("hero.title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-white/85"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Button asChild variant="hero" size="lg">
            <Link to="/destinations">
              <Compass className="size-4" />
              {t("hero.cta1")}
            </Link>
          </Button>
          <Button asChild variant="glass" size="lg" className="text-white">
            <Link to="/map">
              <RouteIcon className="size-4" />
              {t("hero.cta2")}
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}