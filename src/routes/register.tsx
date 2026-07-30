import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Регистрация — TravelMate" },
      { name: "description", content: "Создайте аккаунт TravelMate и планируйте природные маршруты." },
      { property: "og:title", content: "Регистрация — TravelMate" },
      { property: "og:description", content: "Создайте аккаунт и планируйте природные маршруты." },
    ],
  }),
  component: () => <AuthForm mode="register" />,
});