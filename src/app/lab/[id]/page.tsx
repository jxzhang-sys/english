import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PlaygroundDemo } from "@/interactions/PlaygroundDemo";
import { interactionCatalog } from "@/interactions/catalog";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return interactionCatalog.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const item = interactionCatalog.find((i) => i.id === id);
  return {
    title: item ? `${item.name} · Life in English` : "Life in English",
  };
}

export default async function LabDemoPage({ params }: Props) {
  const { id } = await params;
  const item = interactionCatalog.find((i) => i.id === id);
  if (!item) notFound();
  return (
    <Suspense fallback={<div className="lab-demo" />}>
      <PlaygroundDemo id={id} />
    </Suspense>
  );
}
