import type { DeLuan } from "./types";

// Đề DBQ và LEQ cho Period 3, viết theo khuôn đề của College Board.
export const LUAN_P3: DeLuan[] = [
  {
    id: "p3-dbq-1", loai: "DBQ", thoiKy: 3, phut: 60, khoang: "1781–1800",
    de: "Evaluate the extent to which debates over the power of the central government shaped the political development of the United States from 1781 to 1800.",
    taiLieu: ["articles-ii", "jefferson-rebellion", "brutus-1", "federalist-10", "federalist-51", "farewell-party", "sedition-act"],
    goiY: [
      "Group the documents: who wanted more central power, who feared it, and how the argument changed after 1789.",
      "Contextualize with the Revolution's distrust of distant authority, or with the debts and disorder of the 1780s.",
      "Outside evidence ideas: Shays' Rebellion's aftermath, the Great Compromise, Hamilton's bank, the Whiskey Rebellion, the Virginia and Kentucky Resolutions.",
      "For sourcing, ask why a Paris letter, a newspaper essay or a farewell address would argue as it does.",
    ],
  },
  {
    id: "p3-leq-1", loai: "LEQ", thoiKy: 3, phut: 40, khoang: "1754–1776",
    de: "Evaluate the relative importance of the causes of the movement for American independence in the period from 1754 to 1776.",
    goiY: [
      "Rank the causes: war debt and new taxes, the Proclamation line, Enlightenment ideas, British military measures.",
      "Causation is the reasoning skill; say which cause mattered most and why.",
    ],
  },
  {
    id: "p3-leq-2", loai: "LEQ", thoiKy: 3, phut: 40, khoang: "1775–1800",
    de: "Evaluate the extent to which the American Revolution changed American society in the period from 1775 to 1800.",
    goiY: [
      "Continuity and change: weigh what changed (state constitutions, Northern emancipation, religious disestablishment) against what did not (slavery in the South, women's legal status, Native dispossession).",
    ],
  },
  {
    id: "p3-leq-3", loai: "LEQ", thoiKy: 3, phut: 40, khoang: "1781–1800",
    de: "Evaluate the extent of similarity between the Articles of Confederation and the Constitution in how they organized political power in the period from 1781 to 1800.",
    goiY: [
      "Comparison: both kept a republic and a role for the states, but differ on taxation, commerce, the executive and amendment.",
    ],
  },
];
