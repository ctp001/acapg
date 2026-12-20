import { BaiGiangWorld } from "@/components/apworld/BaiGiangWorld";

export function generateStaticParams() {
  return Array.from({ length: 9 }, (_, i) => ({ so: String(i + 1) }));
}

export default async function TrangUnit({ params }: { params: Promise<{ so: string }> }) {
  const { so } = await params;
  return <BaiGiangWorld so={Number(so)} />;
}
