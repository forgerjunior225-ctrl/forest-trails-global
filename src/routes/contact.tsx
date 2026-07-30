import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Контакты TravelMate — поддержка путешественников" },
      {
        name: "description",
        content: "Напишите команде TravelMate: помощь с маршрутами, турами и бронированием.",
      },
      { property: "og:title", content: "Контакты TravelMate" },
      { property: "og:description", content: "Помощь с маршрутами, турами и бронированием." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t("page.contact.title")} subtitle={t("page.contact.sub")} />
      <section className="mx-auto grid max-w-5xl gap-6 px-5 pb-24 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success(t("contact.sent"));
              (e.target as HTMLFormElement).reset();
            }}
            className="space-y-4 rounded-[26px] bg-card p-7 shadow-soft"
          >
            <div>
              <Label className="mb-2 block">{t("contact.name")}</Label>
              <Input required className="h-11 rounded-2xl" />
            </div>
            <div>
              <Label className="mb-2 block">{t("auth.email")}</Label>
              <Input type="email" required className="h-11 rounded-2xl" />
            </div>
            <div>
              <Label className="mb-2 block">{t("contact.message")}</Label>
              <Textarea required rows={5} className="rounded-2xl" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">
              {t("contact.send")}
            </Button>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass space-y-4 rounded-[26px] p-7 text-sm">
            <p className="flex items-center gap-3">
              <Mail className="size-4 text-primary" /> hello@travelmate.app
            </p>
            <p className="flex items-center gap-3">
              <Phone className="size-4 text-primary" /> +41 22 000 11
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="size-4 text-primary" /> Interlaken, Switzerland
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}