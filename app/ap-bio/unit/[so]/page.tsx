import { BaiGiangBio } from "@/components/apbio/BaiGiangBio";

export function generateStaticParams() {
  return Array.from({ length: 8 }, (_, i) => ({ so: String(i + 1) }));
}

export default async function TrangUnit({ params }: { params: Promise<{ so: string }> }) {
  const { so } = await params;
  return <BaiGiangBio so={Number(so)} />;
}
