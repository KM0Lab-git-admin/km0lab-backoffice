import { createFileRoute } from "@tanstack/react-router";
import { RegistrePage } from "@/pages/Registre";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Registra el teu comerç · KM0 LAB" },
      {
        name: "description",
        content: "Uneix el teu comerç a KM0 LAB i comença a fidelitzar els veïns del teu barri.",
      },
      { property: "og:title", content: "Registra el teu comerç · KM0 LAB" },
      {
        property: "og:description",
        content: "Uneix el teu comerç a KM0 LAB i comença a fidelitzar els veïns del teu barri.",
      },
    ],
  }),
  component: RegistrePage,
});
