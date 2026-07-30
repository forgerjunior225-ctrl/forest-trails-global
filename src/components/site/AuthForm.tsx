import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Apple, Chrome, Github } from "lucide-react";
import { motion } from "motion/react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/lib/i18n";
import hero from "@/assets/hero-forest.jpg";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-32">
      <img src={hero} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-background/80 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass w-full max-w-md rounded-[30px] p-8"
      >
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-extrabold">TravelMate</span>
        </div>
        <h1 className="mt-6 text-2xl font-extrabold">
          {mode === "login" ? t("auth.login") : t("auth.register")}
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.info(t("auth.demo"));
          }}
          className="mt-6 space-y-4"
        >
          {mode === "register" ? (
            <div>
              <Label className="mb-2 block">{t("auth.name")}</Label>
              <Input required className="h-11 rounded-2xl" />
            </div>
          ) : null}
          <div>
            <Label className="mb-2 block">{t("auth.email")}</Label>
            <Input type="email" required className="h-11 rounded-2xl" />
          </div>
          <div>
            <Label className="mb-2 block">{t("auth.password")}</Label>
            <Input type="password" required className="h-11 rounded-2xl" />
          </div>
          {mode === "login" ? (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <Checkbox /> {t("auth.remember")}
              </label>
              <button type="button" className="text-primary hover:underline">
                {t("auth.forgot")}
              </button>
            </div>
          ) : null}
          <Button type="submit" variant="hero" size="lg" className="w-full">
            {mode === "login" ? t("nav.login") : t("nav.register")}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">{t("auth.or")}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[Chrome, Apple, Github].map((Icon, i) => (
            <Button key={i} variant="outline" onClick={() => toast.info(t("auth.demo"))}>
              <Icon className="size-4" />
            </Button>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "login" ? t("auth.noAccount") : t("auth.haveAccount")}{" "}
          <Link
            to={mode === "login" ? "/register" : "/login"}
            className="font-semibold text-primary hover:underline"
          >
            {mode === "login" ? t("nav.register") : t("nav.login")}
          </Link>
        </p>
      </motion.div>
    </section>
  );
}