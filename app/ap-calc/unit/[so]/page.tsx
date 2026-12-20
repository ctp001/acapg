import { BaiGiangCalc } from "@/components/apcalc/BaiGiangCalc";

export function generateStaticParams() {
  return Array.from({ length: 8 }, (_, i) => ({ so: String(i + 1) }));
}

export default async function TrangUnitCalc({ params }: { params: Promise<{ so: string }> }) {
  const { so } = await params;
  return <BaiGiangCalc so={Number(so)} />;
}
