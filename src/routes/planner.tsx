import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Планировщик путешествий и бюджета — TravelMate" },
      {
        name: "description",
        content: "Соберите маршрут, чек-лист вещей и рассчитайте бюджет поездки по категориям.",
      },
      { property: "og:title", content: "Планировщик путешествий — TravelMate" },
      { property: "og:description", content: "Маршрут, чек-лист и бюджет поездки в одном месте." },
    ],
  }),
  component: PlannerPage,
});

const CATS = ["Hotels", "Food", "Transport", "Activities", "Shopping"];

function PlannerPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [budget, setBudget] = useState(1200);
  const [expenses, setExpenses] = useState<number[]>([420, 180, 260, 150, 90]);
  const [items, setItems] = useState([
    { label: "Палатка", done: true },
    { label: "Термос", done: false },
    { label: "Аптечка", done: false },
  ]);
  const [draft, setDraft] = useState("");

  const total = useMemo(() => expenses.reduce((a, b) => a + b, 0), [expenses]);

  return (
    <>
      <PageHeader title={t("page.planner.title")} subtitle={t("page.planner.sub")} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="rounded-[26px] bg-card p-7 shadow-soft">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label className="mb-2 block">{t("planner.trip")}</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alpine Autumn"
                  className="h-11 rounded-2xl"
                />
              </div>
              <div>
                <Label className="mb-2 block">{t("planner.dates")}</Label>
                <Input type="date" className="h-11 rounded-2xl" />
              </div>
              <div>
                <Label className="mb-2 block">{t("planner.budget")} (€)</Label>
                <Input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="h-11 rounded-2xl"
                />
              </div>
              <div>
                <Label className="mb-2 block">{t("planner.transport")}</Label>
                <Input placeholder="Train + shuttle" className="h-11 rounded-2xl" />
              </div>
            </div>

            <h2 className="mt-8 mb-4 text-lg font-bold">{t("planner.expenses")}</h2>
            <div className="space-y-4">
              {CATS.map((c, i) => (
                <div key={c}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium">{c}</span>
                    <span className="text-muted-foreground">€{expenses[i]}</span>
                  </div>
                  <Progress value={Math.min((expenses[i] / Math.max(budget, 1)) * 100, 100)} />
                  <input
                    type="range"
                    min={0}
                    max={900}
                    step={10}
                    value={expenses[i]}
                    onChange={(e) =>
                      setExpenses((prev) =>
                        prev.map((v, k) => (k === i ? Number(e.target.value) : v)),
                      )
                    }
                    className="mt-2 w-full accent-[var(--primary)]"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between rounded-[22px] surface-forest px-6 py-5">
              <span className="font-semibold">{t("planner.total")}</span>
              <span className="text-2xl font-extrabold">€{total}</span>
            </div>
            <Button
              className="mt-5 w-full"
              variant="hero"
              size="lg"
              onClick={() => toast.success(t("planner.saved"))}
            >
              {t("planner.save")}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass rounded-[26px] p-7">
            <h2 className="mb-4 text-lg font-bold">{t("planner.checklist")}</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.trim()) return;
                setItems((prev) => [...prev, { label: draft.trim(), done: false }]);
                setDraft("");
              }}
              className="flex gap-2"
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t("planner.addItem")}
                className="h-10 rounded-2xl"
              />
              <Button size="icon" type="submit" aria-label={t("planner.addItem")}>
                <Plus className="size-4" />
              </Button>
            </form>
            <ul className="mt-5 space-y-2">
              {items.map((item, i) => (
                <li
                  key={`${item.label}-${i}`}
                  className="flex items-center gap-3 rounded-2xl bg-card p-3 text-sm shadow-soft"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((x, k) => (k === i ? { ...x, done: !x.done } : x)),
                      )
                    }
                    className={`grid size-6 place-items-center rounded-lg border ${
                      item.done ? "bg-primary text-primary-foreground" : "border-border"
                    }`}
                    aria-label={item.label}
                  >
                    {item.done ? <Check className="size-3.5" /> : null}
                  </button>
                  <span className={item.done ? "line-through opacity-60" : ""}>{item.label}</span>
                  <button
                    type="button"
                    onClick={() => setItems((prev) => prev.filter((_, k) => k !== i))}
                    className="ml-auto text-muted-foreground transition-colors hover:text-destructive"
                    aria-label="delete"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}