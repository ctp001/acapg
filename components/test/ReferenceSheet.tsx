"use client";

import { X } from "lucide-react";
import { t } from "@/lib/i18n";

export const FORMULAS: [string, string][] = [
  ["Circle area", "A = πr²"],
  ["Circle circumference", "C = 2πr"],
  ["Rectangle area", "A = ℓw"],
  ["Triangle area", "A = ½bh"],
  ["Pythagorean theorem", "c² = a² + b²"],
  ["Special right triangle", "30°-60°-90°: x, x√3, 2x"],
  ["Special right triangle", "45°-45°-90°: s, s, s√2"],
  ["Rectangular prism volume", "V = ℓwh"],
  ["Cylinder volume", "V = πr²h"],
  ["Sphere volume", "V = ⁴⁄₃πr³"],
  ["Cone volume", "V = ⅓πr²h"],
  ["Pyramid volume", "V = ⅓ℓwh"],
  ["Angles", "A circle has 360° (2π radians); a triangle’s angles sum to 180°."],
];

export function ReferenceSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[20px] font-bold">{t("Reference")}</h2>
          <button onClick={onClose} aria-label={t("Close")}><X /></button>
        </div>
        <div className="divide-y divide-line">
          {FORMULAS.map(([k, v], i) => (
            <div key={i} className="flex justify-between gap-4 py-2 text-[14px]">
              <span className="text-muted">{k}</span>
              <span className="text-right font-semibold">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
