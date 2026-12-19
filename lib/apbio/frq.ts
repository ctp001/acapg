import type { Frq, KichThich } from "./types";

// Câu tự luận theo khuôn đề AP Biology: Long FRQ 9 điểm, Short FRQ 4 điểm.
// Hướng dẫn chấm (huongDan) do ACAPG viết theo cách College Board chấm: mỗi dòng là một ý được điểm.
export const KICH_THICH_FRQ: KichThich[] = [
  {
    id: "f-aqp", loai: "bang", tieuDe: "Relative volume of frog oocytes after transfer to a hypotonic solution",
    cot: ["Time (min)", "Injected with water", "Injected with aquaporin mRNA", "Aquaporin mRNA + HgCl₂"],
    hang: [[0, "1.00", "1.00", "1.00"], [1, "1.01", "1.12", "1.03"], [2, "1.02", "1.25", "1.06"], [3, "1.03", "1.38", "1.09"]],
    chuThich: "Hypothetical data, mean of 10 oocytes per group. Mercury chloride (HgCl₂) blocks the water channel of the aquaporin. Oocytes injected with aquaporin mRNA burst shortly after 3 minutes.",
  },
];

export const FRQ: Frq[] = [
  {
    id: "bio-long-1", loai: "Long", donVi: [2, 6], phut: 25, kichThich: ["f-aqp"],
    tieuDe: "Water channels in frog oocytes",
    boiCanh: "Frog oocytes (egg cells) let water cross their plasma membrane very slowly. Researchers injected one group of oocytes with water and a second group with mRNA coding for an aquaporin, a membrane channel protein. After three days, they moved the oocytes into a hypotonic solution and measured oocyte volume. A third group was injected with aquaporin mRNA and then treated with HgCl₂ before the transfer.",
    phan: [
      { ma: "a", dongTu: "Describe", hoi: "(a) Describe the property of the phospholipid bilayer that limits how fast water crosses a membrane without aquaporins. Explain how injected mRNA results in aquaporin proteins in the plasma membrane.", toiDa: 2, huongDan: [
        "1 point: the interior of the bilayer is hydrophobic (nonpolar fatty acid tails), which polar water molecules cross slowly.",
        "1 point: the mRNA is translated by ribosomes on the rough ER; the protein moves through the Golgi in vesicles that fuse with the plasma membrane (or an equivalent account of the endomembrane pathway).",
      ] },
      { ma: "b", dongTu: "Identify", hoi: "(b) Identify the independent variable in the comparison between the first two groups. Identify the purpose of the oocytes injected with water. State a null hypothesis for that comparison.", toiDa: 3, huongDan: [
        "1 point: independent variable is the presence of aquaporin (injection of aquaporin mRNA vs. water).",
        "1 point: water-injected oocytes control for the effect of injection itself (a baseline without aquaporin).",
        "1 point: null hypothesis: injecting aquaporin mRNA has no effect on the rate of oocyte swelling (or volume change) in a hypotonic solution.",
      ] },
      { ma: "c", dongTu: "Calculate", hoi: "(c) Calculate the mean rate of volume increase, per minute, for oocytes injected with aquaporin mRNA between 0 and 3 minutes. Describe the effect of HgCl₂ on swelling.", toiDa: 2, huongDan: [
        "1 point: (1.38 − 1.00) / 3 ≈ 0.13 relative volume units per minute (accept 0.12–0.13).",
        "1 point: HgCl₂ greatly reduces swelling (1.09 vs. 1.38 at 3 min), close to the water-injected controls but slightly higher.",
      ] },
      { ma: "d", dongTu: "Predict", hoi: "(d) Predict the change in volume of oocytes injected with aquaporin mRNA if they were moved into a hypertonic solution instead. Justify your prediction.", toiDa: 2, huongDan: [
        "1 point: they shrink (lose volume), faster than water-injected oocytes.",
        "1 point: the solution has lower water potential than the cytoplasm, so water leaves by osmosis, and aquaporins allow facilitated diffusion of water in either direction down its gradient.",
      ] },
    ],
  },
  {
    id: "bio-short-1", loai: "Short", donVi: [6], phut: 10,
    tieuDe: "Regulating the lac operon",
    boiCanh: "In E. coli, the genes for lactose use are organized in the lac operon. A repressor protein can bind the operator. When lactose is present, allolactose (a form of lactose) binds the repressor.",
    phan: [
      { ma: "a", dongTu: "Describe", hoi: "(a) Describe the role of the repressor when lactose is absent.", toiDa: 1, huongDan: ["1 point: the repressor binds the operator and blocks RNA polymerase, so the lac genes are not transcribed."] },
      { ma: "b", dongTu: "Explain", hoi: "(b) Explain why expressing the lac genes only when lactose is present benefits the cell.", toiDa: 1, huongDan: ["1 point: the cell saves energy and resources (amino acids, ATP) by not making enzymes it cannot use."] },
      { ma: "c", dongTu: "Predict", hoi: "(c) A mutation changes the repressor so it can no longer bind allolactose but can still bind the operator. Predict the expression of the lac genes when lactose is present.", toiDa: 1, huongDan: ["1 point: the lac genes stay off (little or no expression) even with lactose."] },
      { ma: "d", dongTu: "Justify", hoi: "(d) Justify your prediction.", toiDa: 1, huongDan: ["1 point: allolactose cannot release the repressor from the operator, so RNA polymerase remains blocked."] },
    ],
  },
  {
    id: "bio-short-2", loai: "Short", donVi: [1], phut: 10,
    tieuDe: "One amino acid, one enzyme",
    boiCanh: "An enzyme folds so that most of its nonpolar amino acids are buried inside. In a mutant form, a glutamic acid (charged, hydrophilic R group) on the surface is replaced by valine (nonpolar R group).",
    phan: [
      { ma: "a", dongTu: "Identify", hoi: "(a) Identify the level of protein structure directly changed by the mutation.", toiDa: 1, huongDan: ["1 point: primary structure (the amino acid sequence)."] },
      { ma: "b", dongTu: "Describe", hoi: "(b) Describe how the substitution could change the enzyme's tertiary structure.", toiDa: 1, huongDan: ["1 point: the nonpolar valine on the surface interacts differently with water and with other R groups (for example, hydrophobic interactions, or loss of an ionic bond), so the protein may fold differently or clump with other proteins."] },
      { ma: "c", dongTu: "Predict", hoi: "(c) Predict the effect on the normal enzyme's activity of raising the temperature from 37 °C to 80 °C.", toiDa: 1, huongDan: ["1 point: activity decreases sharply (the enzyme denatures)."] },
      { ma: "d", dongTu: "Justify", hoi: "(d) Justify your prediction.", toiDa: 1, huongDan: ["1 point: heat disrupts hydrogen bonds and other weak interactions that hold the tertiary shape, changing the active site so the substrate no longer fits."] },
    ],
  },
];
