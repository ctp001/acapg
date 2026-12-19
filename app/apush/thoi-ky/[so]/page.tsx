import { BaiGiang } from "@/components/apush/BaiGiang";

export function generateStaticParams() {
  return Array.from({ length: 9 }, (_, i) => ({ so: String(i + 1) }));
}

export default async function TrangThoiKy({ params }: { params: Promise<{ so: string }> }) {
  const { so } = await params;
  return <BaiGiang so={Number(so)} />;
}
