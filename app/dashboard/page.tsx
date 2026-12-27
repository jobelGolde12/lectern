import type { Metadata } from "next";
import { DashboardShell } from "@/components/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard — Lectern",
  description: "Build a deck from a topic, approve the outline, edit the slides, present them, or export PowerPoint.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
