import OrderClient from "./OrderClient";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <OrderClient code={code} />;
}
