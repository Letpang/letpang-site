import { notFound } from "next/navigation";
import GameDetailPage from "@/components/GameDetailPage";
import { findGamePage, gamePageMetadata, gamePages } from "@/lib/gamePages";

export const dynamicParams = false;
export function generateStaticParams() { return gamePages.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  return page ? gamePageMetadata(page) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  if (!page) notFound();
  return <GameDetailPage page={page} />;
}
