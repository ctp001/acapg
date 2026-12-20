import type { DonVi, MocThoiGian } from "./types";

// Chín Unit của AP World History: Modern và bốn mốc thời gian lớn (theo Course and Exam Description).
export const MOC: MocThoiGian[] = [
  { ma: "I", ten: "Global tapestry and networks", nam: "c. 1200–1450", donVi: [1, 2] },
  { ma: "II", ten: "Land and sea empires", nam: "c. 1450–1750", donVi: [3, 4] },
  { ma: "III", ten: "Revolutions and industry", nam: "c. 1750–1900", donVi: [5, 6] },
  { ma: "IV", ten: "Global conflict to globalization", nam: "c. 1900–present", donVi: [7, 8, 9] },
];

export const DON_VI: DonVi[] = [
  { so: 1, ten: "The Global Tapestry", nam: "c. 1200–1450", tyTrong: "8–10%", sanSang: true, tomLuoc: "States and belief systems across Afro-Eurasia and the Americas: Song China, Dar al-Islam, South and Southeast Asia, the Americas, Africa and Europe." },
  { so: 2, ten: "Networks of Exchange", nam: "c. 1200–1450", tyTrong: "8–10%", sanSang: true, tomLuoc: "The Silk Roads, the Mongol Empire, the Indian Ocean and the trans-Saharan routes, and what moved along them: goods, faiths, technologies and disease." },
  { so: 3, ten: "Land-Based Empires", nam: "c. 1450–1750", tyTrong: "12–15%", sanSang: true, tomLuoc: "The Ottoman, Safavid, Mughal and Qing empires: how they expanded with gunpowder, governed diverse peoples and used religion to legitimize power." },
  { so: 4, ten: "Transoceanic Interconnections", nam: "c. 1450–1750", tyTrong: "12–15%", sanSang: false, tomLuoc: "Maritime empires, the Columbian Exchange, the Atlantic slave trade and resistance to European expansion." },
  { so: 5, ten: "Revolutions", nam: "c. 1750–1900", tyTrong: "12–15%", sanSang: false, tomLuoc: "Enlightenment ideas, Atlantic revolutions, nationalism and the first Industrial Revolution." },
  { so: 6, ten: "Consequences of Industrialization", nam: "c. 1750–1900", tyTrong: "12–15%", sanSang: false, tomLuoc: "New imperialism, resistance, migration and economic dependence in an industrial world." },
  { so: 7, ten: "Global Conflict", nam: "c. 1900–present", tyTrong: "8–10%", sanSang: false, tomLuoc: "The world wars, revolutions and the Great Depression." },
  { so: 8, ten: "Cold War and Decolonization", nam: "c. 1900–present", tyTrong: "8–10%", sanSang: false, tomLuoc: "Superpower rivalry, independence movements and new states." },
  { so: 9, ten: "Globalization", nam: "c. 1900–present", tyTrong: "8–10%", sanSang: false, tomLuoc: "Technology, trade, human rights and the environment in a connected world." },
];

export const donVi = (so: number) => DON_VI.find((d) => d.so === so);
