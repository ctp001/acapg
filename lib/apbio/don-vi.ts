import type { DonVi } from "./types";

// 8 Unit và tỷ trọng theo trang AP Biology của College Board.
export const DON_VI: DonVi[] = [
  { so: 1, ten: "Chemistry of Life", tyTrong: "8–11%", sanSang: true, tomLuoc: "Water's polarity and the four classes of macromolecules: how structure at the scale of atoms sets function in cells." },
  { so: 2, ten: "Cells", tyTrong: "10–13%", sanSang: true, tomLuoc: "Organelles, surface area and volume, membranes, and how water and solutes cross them." },
  { so: 3, ten: "Cellular Energetics", tyTrong: "12–16%", sanSang: false, tomLuoc: "Enzymes, photosynthesis and cellular respiration: how cells capture and use energy." },
  { so: 4, ten: "Cell Communication and Cell Cycle", tyTrong: "10–15%", sanSang: false, tomLuoc: "Signal transduction, feedback, and the regulated cycle of cell division." },
  { so: 5, ten: "Heredity", tyTrong: "8–11%", sanSang: false, tomLuoc: "Meiosis, Mendelian and non-Mendelian inheritance, and the chi-square test." },
  { so: 6, ten: "Gene Expression and Regulation", tyTrong: "12–16%", sanSang: true, tomLuoc: "From DNA to protein, how expression is switched on and off, mutation, and biotechnology." },
  { so: 7, ten: "Natural Selection", tyTrong: "13–20%", sanSang: false, tomLuoc: "Evolution by natural selection, Hardy-Weinberg, phylogeny and speciation." },
  { so: 8, ten: "Ecology", tyTrong: "10–15%", sanSang: false, tomLuoc: "Energy flow, population growth, communities and the effects of disruption." },
];

export const donVi = (so: number) => DON_VI.find((d) => d.so === so);
