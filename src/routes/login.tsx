import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Вход в аккаунт — TravelMate" },
      { name: "description", content: "Войдите в TravelMate, чтобы открыть свои маршруты и поездки." },
      { property: "og:title", content: "Вход в аккаунт — TravelMate" },
      { property: "og:description", content: "Войдите, чтобы открыть свои маршруты и поездки." },
    ],
  }),
  component: () => <AuthForm mode="login" />,
});