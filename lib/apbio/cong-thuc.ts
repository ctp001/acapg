// Bảng công thức AP Biology, trình bày lại theo các mục của AP Biology Equations and Formulas.
export const CONG_THUC: { nhom: string; muc: { ten: string; ct: string; ghi?: string }[] }[] = [
  {
    nhom: "Statistics",
    muc: [
      { ten: "Mean", ct: "x̄ = (1/n) Σ xᵢ" },
      { ten: "Standard deviation", ct: "s = √[ Σ(xᵢ − x̄)² / (n − 1) ]" },
      { ten: "Standard error of the mean", ct: "SE = s / √n" },
      { ten: "Chi-square", ct: "χ² = Σ (o − e)² / e", ghi: "o = observed, e = expected" },
    ],
  },
  {
    nhom: "Genetics",
    muc: [
      { ten: "Hardy-Weinberg", ct: "p + q = 1    p² + 2pq + q² = 1", ghi: "p, q = allele frequencies" },
    ],
  },
  {
    nhom: "Rates and growth",
    muc: [
      { ten: "Rate", ct: "dY / dt" },
      { ten: "Population growth", ct: "dN/dt = B − D" },
      { ten: "Exponential growth", ct: "dN/dt = r_max N" },
      { ten: "Logistic growth", ct: "dN/dt = r_max N (K − N) / K" },
      { ten: "Temperature coefficient", ct: "Q₁₀ = (k₂ / k₁)^(10 / (t₂ − t₁))" },
      { ten: "Simpson's diversity index", ct: "D = 1 − Σ (n / N)²" },
    ],
  },
  {
    nhom: "Water potential",
    muc: [
      { ten: "Water potential", ct: "Ψ = ΨP + ΨS", ghi: "ΨP = 0 in an open container" },
      { ten: "Solute potential", ct: "ΨS = −iCRT", ghi: "i = ionization constant, C = molar concentration, R = 0.0831 L·bar/(mol·K), T = °C + 273" },
    ],
  },
  {
    nhom: "Other",
    muc: [
      { ten: "pH", ct: "pH = −log[H⁺]" },
      { ten: "Dilution", ct: "C₁V₁ = C₂V₂" },
      { ten: "Surface area and volume", ct: "Sphere: SA = 4πr², V = (4/3)πr³   Cube: SA = 6s², V = s³   Rectangular solid: SA = 2lw + 2lh + 2wh, V = lwh   Cylinder: SA = 2πrh + 2πr², V = πr²h" },
    ],
  },
];

/** Giá trị tới hạn χ² (p = 0.05 và p = 0.01) theo bậc tự do 1–8. */
export const CHI_BINH_PHUONG = {
  df: [1, 2, 3, 4, 5, 6, 7, 8],
  p05: [3.84, 5.99, 7.81, 9.49, 11.07, 12.59, 14.07, 15.51],
  p01: [6.63, 9.21, 11.34, 13.28, 15.09, 16.81, 18.48, 20.09],
};
