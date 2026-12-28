import BoothClient from "./BoothClient";

export default async function BoothPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BoothClient slug={slug} />;
}
