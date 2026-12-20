import type { DeViet, Saq } from "./types";

// Đề viết của AP World History: SAQ (3 phần, mỗi phần 1 điểm), DBQ (7 điểm, 7 tài liệu), LEQ (6 điểm).
// Rubric DBQ và LEQ dùng chung với APUSH (lib/apush/rubric.ts) vì College Board chấm hai môn bằng một rubric.

export const SAQ: Saq[] = [
  {
    id: "w-saq-1", donVi: [3], tieuDe: "Ottoman officials and merit", kichThich: "busbecq",
    phan: [
      { ma: "a", hoi: "Identify ONE claim Busbecq makes about how the Ottoman state chose its officials.", huongDan: "1 point: identifies a claim in the passage, e.g. appointments were based on ability and service rather than birth, wealth or recommendations." },
      { ma: "b", hoi: "Explain ONE way the Ottoman state's methods of recruiting officials or soldiers helped it consolidate power in the period c. 1450–1750.", huongDan: "1 point: explains a method and how it strengthened the state, e.g. the devshirme created administrators and Janissaries loyal only to the sultan, weakening rival elites." },
      { ma: "c", hoi: "Explain ONE way Busbecq's position as a Habsburg ambassador might affect his description of the Ottoman court.", huongDan: "1 point: explains how his point of view, purpose or audience shapes the account, e.g. he contrasts Ottoman merit with European noble privilege to comment on his own society, so he may idealize the Ottomans." },
    ],
  },
  {
    id: "w-saq-2", donVi: [2], tieuDe: "The haven of Zayton", kichThich: "polo-zayton",
    phan: [
      { ma: "a", hoi: "Describe ONE cause of the growth of Indian Ocean trade in the period c. 1200–1450.", huongDan: "1 point: describes a cause, e.g. knowledge of the monsoon winds, the compass and larger ships such as junks and dhows, or rising demand in a commercialized China." },
      { ma: "b", hoi: "Explain ONE way that ports such as Zayton (Quanzhou) were affected by Indian Ocean trade in this period.", huongDan: "1 point: explains an effect on port cities, e.g. communities of foreign merchants settled and built mosques or temples, or the state gained revenue from customs duties." },
      { ma: "c", hoi: "Explain ONE way that the Indian Ocean trade network differed from the overland Silk Roads in the period c. 1200–1450.", huongDan: "1 point: explains a difference, e.g. sea trade carried bulk goods while the Silk Roads mostly carried light luxury goods, or sea trade depended on monsoon winds rather than caravans." },
    ],
  },
  {
    id: "w-saq-3", donVi: [3], tieuDe: "Religion and empire",
    phan: [
      { ma: "a", hoi: "Identify ONE way a land-based empire in the period c. 1450–1750 used religion to legitimize its rule.", huongDan: "1 point: identifies a way, e.g. Ottoman sultans claimed the title of caliph, the Safavids made Shi'a Islam the state faith, or Qing emperors supported Confucian rituals." },
      { ma: "b", hoi: "Explain ONE similarity in how two land-based empires managed religiously diverse populations in this period.", huongDan: "1 point: explains a similarity, e.g. the Ottoman millet system and Akbar's policies both allowed religious minorities to practice their faith in exchange for loyalty and taxes." },
      { ma: "c", hoi: "Explain ONE way religious divisions created conflict between states in this period.", huongDan: "1 point: explains a conflict, e.g. the Sunni Ottomans and Shi'a Safavids fought for control of Iraq and the Caucasus, or the Reformation led to wars among European states." },
    ],
  },
];

export const DE_VIET: DeViet[] = [
  {
    id: "w-dbq-1", loai: "DBQ", donVi: 2, khoang: "c. 1200–1350", phut: 60,
    de: "Evaluate the extent to which the Mongol Empire changed trade and communication across Eurasia in the period circa 1200 to 1350.",
    taiLieu: ["ibn-battuta", "polo-tien-giay", "montecorvino", "odoric-yam", "pegolotti", "polo-zayton", "polo-aden"],
  },
  { id: "w-leq-1", loai: "LEQ", donVi: 1, khoang: "c. 1200–1450", phut: 40, de: "Evaluate the extent to which economic innovations transformed Song China in the period circa 1200 to 1450." },
  { id: "w-leq-2", loai: "LEQ", donVi: 2, khoang: "c. 1200–1450", phut: 40, de: "Evaluate the relative importance of the causes of the growth of the Indian Ocean trade network in the period circa 1200 to 1450." },
  { id: "w-leq-3", loai: "LEQ", donVi: 3, khoang: "c. 1450–1750", phut: 40, de: "Evaluate the extent to which rulers of land-based empires used religion to consolidate their power in the period circa 1450 to 1750." },
];
