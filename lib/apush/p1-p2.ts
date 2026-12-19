import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 1 (1491–1607) và Period 2 (1607–1754), viết mới theo khung CED.
export const GIANG_P1: MucGiang[] = [
  {
    id: "1-2", chuDe: "1.2", tieuDe: "Native American Societies Before Contact",
    doan: [
      { van: "Long before 1492, Native peoples adapted to very different environments. In the Southwest, the spread of [[maize cultivation]] supported settled villages and irrigation; the Pueblo built multistory dwellings. In the Northeast and along the Atlantic seaboard, many peoples combined farming with hunting and gathering, while on the Great Plains and in the Great Basin mobile groups followed game and seasonal resources." },
      { van: "These were not static societies. Trade networks, alliances and conflicts linked them across long distances, and diverse political systems ranged from small bands to large confederacies." },
    ],
    khaiNiem: [{ ten: "Maize cultivation", giai: "The spread of corn farming from Mexico northward, which allowed larger, settled populations." }],
    le: [{ neo: "maize", vi: "Cùng lúc ấy, Đại Việt dưới thời Lê Thánh Tông (1460–1497) là một nhà nước nông nghiệp lúa nước tập quyền, có bộ luật Hồng Đức và bộ Đại Việt sử ký toàn thư (1479)." }],
  },
  {
    id: "1-4", chuDe: "1.3–1.5", tieuDe: "Contact and the Columbian Exchange",
    doan: [
      { van: "European exploration was driven by the search for new sources of wealth, rivalry among monarchies, and the spread of Christianity. Columbus's voyages for Spain in 1492 opened sustained contact. The [[Columbian Exchange]] moved plants, animals and diseases between hemispheres: maize and potatoes fed Europe's growing population, while horses, cattle and pigs reshaped the Americas, and smallpox killed a large share of Native peoples." },
      { van: "Spain built an empire on [[encomienda]] labor, mining and missions. A [[caste system]] ranked people by ancestry. Spanish thinkers debated how Native peoples should be treated: Bartolomé de las Casas condemned abuses, while Juan Ginés de Sepúlveda defended conquest." },
    ],
    khaiNiem: [
      { ten: "Encomienda", giai: "A Spanish grant of Native labor and tribute to colonists, in exchange for nominal protection and Christian instruction." },
      { ten: "Columbian Exchange", giai: "The transfer of crops, livestock, people and diseases between the Americas and Afro-Eurasia after 1492." },
    ],
    le: [{ neo: "Columbian Exchange", vi: "Trong lúc Tây Ban Nha dựng đế quốc ở châu Mỹ, năm 1527 Mạc Đăng Dung lên ngôi ở Thăng Long, mở đầu thời Nam – Bắc triều của Đại Việt." }],
    nguon: ["columbus"],
  },
];

export const GIANG_P2: MucGiang[] = [
  {
    id: "2-2", chuDe: "2.2–2.3", tieuDe: "European Colonization",
    doan: [
      { van: "Spain, France, the Netherlands and Britain built different colonies. The French and Dutch relied on trade, especially the fur trade, and formed alliances with Native peoples. The English came in larger numbers to settle and farm. In the Chesapeake, [[tobacco]] and [[indentured servitude]] shaped Virginia and Maryland; in New England, Puritan families formed tight communities around towns and churches." },
      { van: "Early English colonists built self-government. The [[Mayflower Compact]] (1620) bound settlers to obey laws they would make together, and the Virginia House of Burgesses (1619) was the first elected assembly in English America." },
    ],
    khaiNiem: [{ ten: "Indentured servitude", giai: "Laborers who agreed to work for a set number of years in exchange for passage to the colonies." }],
    le: [{ neo: "Mayflower Compact", vi: "Thế kỷ 17, thương nhân Nhật, Hà Lan, Bồ Đào Nha buôn bán ở Hội An dưới quyền chúa Nguyễn, trong khi Đàng Trong và Đàng Ngoài giao tranh (1627–1672)." }],
    nguon: ["mayflower", "winthrop"],
  },
  {
    id: "2-4", chuDe: "2.4–2.5", tieuDe: "Transatlantic Trade and Native Resistance",
    doan: [
      { van: "Under [[mercantilism]], colonies were expected to supply raw materials and buy manufactured goods from the mother country; the Navigation Acts required that colonial trade pass through English ports and ships. The Atlantic economy linked Europe, Africa and the Americas through the trade in enslaved Africans." },
      { van: "Native peoples resisted expansion: [[Metacom's War]] (King Philip's War, 1675–1676) devastated New England, and the [[Pueblo Revolt]] (1680) drove the Spanish out of New Mexico for over a decade. In Virginia, [[Bacon's Rebellion]] (1676) set landless colonists against the governor and Native peoples, and planters turned increasingly to enslaved labor." },
    ],
    khaiNiem: [{ ten: "Mercantilism", giai: "The theory that a nation grows rich by exporting more than it imports, using colonies as protected markets and sources of raw materials." }],
    le: [{ neo: "Pueblo Revolt", vi: "Năm 1651, giáo sĩ Alexandre de Rhodes in cuốn từ điển Việt – Bồ – La ở Rome, một mốc của chữ Quốc ngữ; châu Mỹ và Đông Nam Á cùng chịu tác động của người châu Âu theo những cách rất khác nhau." }],
  },
  {
    id: "2-6", chuDe: "2.6–2.7", tieuDe: "Slavery and Colonial Society",
    doan: [
      { van: "Slavery existed in every British colony but was central to the plantation economies of the South and the Caribbean. Colonial laws made slavery [[hereditary]] and race-based, as Virginia's law of 1662 tied a child's status to the mother. Enslaved Africans resisted through work slowdowns, flight, preserving cultures, and revolts such as the [[Stono Rebellion]] (1739)." },
      { van: "By the mid-1700s, the [[Great Awakening]] spread emotional, revival-based Protestantism, and the Enlightenment spread ideas of reason. A rapidly growing colonial population, noted by Benjamin Franklin, increasingly saw itself as both British and distinctly American." },
    ],
    khaiNiem: [
      { ten: "Great Awakening", giai: "A wave of religious revivals in the 1730s–1740s that challenged established churches and encouraged individual faith." },
      { ten: "Partus sequitur ventrem", giai: "The legal rule, adopted in Virginia in 1662, that a child's status as free or enslaved followed the mother's." },
    ],
    nguon: ["virginia-1662", "franklin-1751"],
  },
];

const q = (so: number) => (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: so });
const q1 = q(1), q2 = q(2);

export const CAU_P1P2: CauTracNghiem[] = [
  q1({
    id: "p1-01", nguon: "columbus", chuDe: "1.4", kyNang: "context",
    hoi: "Columbus's observations in the excerpt most directly reflect which motive for European exploration?",
    luaChon: ["Gaining labor and spreading Christianity", "Escaping religious persecution in Europe", "Establishing representative government", "Ending the Atlantic slave trade"],
    dung: 0,
    giai: ["Correct. He judges the people as potential servants and converts, two aims of Spanish expansion.", "Religious refuge motivated some later English settlers, not Columbus.", "Self-government was not a goal of Spanish exploration.", "The Atlantic slave trade expanded after contact."],
  }),
  q1({
    id: "p1-02", nguon: "columbus", chuDe: "1.5", kyNang: "causation",
    hoi: "Attitudes like those in the excerpt contributed most directly to which development in the Spanish colonies?",
    luaChon: ["The encomienda system of forced Native labor", "The Mayflower Compact", "The Proclamation of 1763", "The rise of the fur trade alliances of New France"],
    dung: 0,
    giai: ["Correct. Viewing Native peoples as laborers and converts led to grants of Native labor to Spanish colonists.", "That was an English agreement among settlers in 1620.", "That British order concerned western settlement after 1763.", "French fur-trade alliances relied on partnership, not forced labor."],
  }),
  q1({
    id: "p1-03", nguon: "columbus", chuDe: "1.4", kyNang: "sourcing",
    hoi: "Historians reading this excerpt should most carefully consider that",
    luaChon: ["the journal survives through a later summary and was written for Spanish monarchs who funded the voyage", "Columbus wrote it after living among the Taíno for many years", "it was published as propaganda by English rivals", "it records Native peoples' own descriptions of themselves"],
    dung: 0,
    giai: ["Correct. Las Casas's summary and the royal audience both shape what the text says.", "The entries were written within days of arrival.", "It is a Spanish source, not English.", "It records Columbus's impressions, not Native voices."],
  }),
  q2({
    id: "p2-01", nguon: "mayflower", chuDe: "2.3", kyNang: "claims",
    hoi: "The excerpt most directly reflects which development in English colonies?",
    luaChon: ["Colonists creating their own institutions of self-government", "The Crown appointing royal governors for every colony", "The adoption of the encomienda system", "Religious toleration for all faiths"],
    dung: 0,
    giai: ["Correct. The signers agree to form a \"civil Body Politick\" and make laws together.", "Royal control came later and unevenly.", "Encomienda was Spanish.", "Plymouth and Massachusetts were not tolerant of other faiths."],
  }),
  q2({
    id: "p2-02", nguon: "winthrop", chuDe: "2.3", kyNang: "comparison",
    hoi: "The vision in the excerpt differed most from the goals of early settlers in the Chesapeake in that it emphasized",
    luaChon: ["a religious community meant as a model to others", "profit from tobacco grown with indentured labor", "trade with Native peoples for furs", "conquest of large Native empires for gold"],
    dung: 0,
    giai: ["Correct. Winthrop imagines a godly community watched by the world; the Chesapeake centered on tobacco profits.", "That describes the Chesapeake itself.", "That describes New France and New Netherland.", "That describes Spanish conquest."],
  }),
  q2({
    id: "p2-03", nguon: "winthrop", chuDe: "2.3", kyNang: "ccot",
    hoi: "Later American leaders who used the image in the excerpt were most likely arguing that",
    luaChon: ["the United States should serve as an example to the world", "the colonies should remain loyal to Britain", "government should not support religion", "westward expansion should stop at the Appalachians"],
    dung: 0,
    giai: ["Correct. The \"city upon a hill\" became a lasting image of American exceptionalism.", "The image is about example, not loyalty.", "Winthrop's community joined church and government closely.", "The image has nothing to do with frontiers."],
  }),
  q2({
    id: "p2-04", nguon: "virginia-1662", chuDe: "2.6", kyNang: "causation",
    hoi: "The law in the excerpt most directly contributed to",
    luaChon: ["making slavery hereditary and increasingly race-based", "ending indentured servitude immediately", "granting freedom to children of enslaved women", "creating a single legal status for all laborers"],
    dung: 0,
    giai: ["Correct. Tying status to the mother meant children of enslaved women were born enslaved.", "Indentured servitude declined gradually over decades.", "It did the opposite.", "It sharpened the line between free and enslaved."],
  }),
  q2({
    id: "p2-05", nguon: "virginia-1662", chuDe: "2.5", kyNang: "context",
    hoi: "Which context best explains why Virginia passed the law in the excerpt?",
    luaChon: ["Planters were relying more on enslaved Africans to grow tobacco", "Puritan ministers demanded stricter moral laws", "The Spanish Crown required its colonies to adopt slave codes", "Native nations had ended all trade with Virginia"],
    dung: 0,
    giai: ["Correct. As tobacco expanded, planters sought a stable, inherited labor force.", "Virginia was Anglican, not Puritan.", "Virginia was an English colony.", "The law concerned enslaved Africans, not Native trade."],
  }),
  q2({
    id: "p2-06", nguon: "franklin-1751", chuDe: "2.7", kyNang: "causation",
    hoi: "The population trend Franklin describes most directly contributed to which later conflict?",
    luaChon: ["Pressure on Native lands west of the colonies", "The Glorious Revolution in England", "The Pueblo Revolt", "The end of the Great Awakening"],
    dung: 0,
    giai: ["Correct. A doubling population pushed settlers toward the Ohio Valley, helping to start the Seven Years' War.", "That English event took place in 1688.", "That took place in New Mexico in 1680.", "Population growth did not end religious revivals."],
  }),
];

export const LUAN_P1P2: DeLuan[] = [
  {
    id: "p1-leq-1", loai: "LEQ", thoiKy: 1, phut: 40, khoang: "1491–1607",
    de: "Evaluate the extent to which the Columbian Exchange changed societies in the Americas in the period from 1491 to 1607.",
    goiY: ["Continuity and change: compare Native societies before contact with the effects of disease, livestock, new crops and Spanish labor systems."],
  },
  {
    id: "p2-leq-1", loai: "LEQ", thoiKy: 2, phut: 40, khoang: "1607–1754",
    de: "Evaluate the extent of difference between the Chesapeake and New England colonies in the period from 1607 to 1754.",
    goiY: ["Comparison: labor (indentured servants and slavery vs. family farms), religion, settlement patterns and government."],
  },
];
