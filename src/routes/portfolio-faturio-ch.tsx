import { createFileRoute } from "@tanstack/react-router";
import ClientPage from "../components/ClientPage";

const html = ``;

export const Route = createFileRoute("/portfolio-faturio-ch")({
  ssr: false,
  component: () => <ClientPage html={html} />,
});
