import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 4 (1800–1848), viết mới theo khung CED.
export const GIANG_P4: MucGiang[] = [
  {
    id: "4-2", chuDe: "4.2–4.3", tieuDe: "The Rise of Political Parties and the Era of Jefferson",
    doan: [
      { van: "The election of 1800 brought the first peaceful transfer of power between parties, which Jefferson called a revolution. Yet in office he expanded federal power: the [[Louisiana Purchase]] (1803) doubled the nation's size though the Constitution said nothing about buying territory. Under Chief Justice John Marshall, the Supreme Court claimed [[judicial review]] in Marbury v. Madison (1803) and strengthened federal authority over the states." },
      { van: "The War of 1812 against Britain ended in a stalemate but boosted nationalism. The Federalists faded, leaving a brief [[Era of Good Feelings]] under James Monroe, whose [[Monroe Doctrine]] (1823) warned Europe against new colonization in the Americas." },
    ],
    khaiNiem: [
      { ten: "Judicial review", giai: "The power of courts to strike down laws that conflict with the Constitution, asserted in Marbury v. Madison (1803)." },
      { ten: "Monroe Doctrine", giai: "Monroe's 1823 declaration that the Americas were closed to new European colonization." },
    ],
    le: [{ neo: "Louisiana Purchase", vi: "Năm 1802 Gia Long thống nhất đất nước, lập nhà Nguyễn; năm 1815 ban hành Hoàng Việt luật lệ. Hai quốc gia cùng đặt lại nền móng pháp lý ở đầu thế kỷ." }],
    nguon: ["jefferson-1801", "monroe-1823"],
  },
  {
    id: "4-5", chuDe: "4.5–4.6", tieuDe: "The Market Revolution",
    doan: [
      { van: "Roads, canals such as the [[Erie Canal]] (1825), steamboats and later railroads linked farms to distant markets. New England textile mills like those at Lowell hired young women and later immigrants. The [[market revolution]] tied the Northeast's factories, the Northwest's grain and the South's cotton into one national economy." },
      { van: "Henry Clay's [[American System]] proposed a protective tariff, a national bank and internal improvements to knit the regions together. Cotton, grown by enslaved people, became the nation's leading export, deepening the South's commitment to slavery." },
    ],
    khaiNiem: [{ ten: "Market revolution", giai: "The shift from local, household production to production for regional and national markets, driven by transportation and manufacturing." }],
  },
  {
    id: "4-8", chuDe: "4.8–4.9", tieuDe: "Jacksonian Democracy",
    doan: [
      { van: "By the 1820s most states had dropped property requirements for white male voters, and party conventions replaced caucuses. Andrew Jackson presented himself as the champion of the common man: he vetoed the recharter of the [[Second Bank of the United States]] as a tool of the rich, and rewarded supporters through the [[spoils system]]." },
      { van: "Jackson also expanded presidential power at others' expense. He enforced the [[Indian Removal Act]] (1830), ignoring the Supreme Court's ruling in Worcester v. Georgia; thousands of Cherokee died on the [[Trail of Tears]]. In the [[Nullification Crisis]] (1832–1833), he faced down South Carolina's claim that a state could void a federal tariff. Opponents organized as the Whig Party." },
    ],
    khaiNiem: [
      { ten: "Nullification", giai: "The claim, argued by John C. Calhoun, that a state could declare a federal law void within its borders." },
      { ten: "Spoils system", giai: "Giving government jobs to party supporters." },
    ],
    le: [{ neo: "Nullification Crisis", vi: "Cùng thời Jackson củng cố quyền liên bang, Minh Mạng tập trung quyền lực: cải cách hành chính 1831–1832 chia cả nước thành các tỉnh do triều đình bổ nhiệm quan cai trị." }],
    nguon: ["jackson-removal", "jackson-veto", "jackson-nullification"],
  },
  {
    id: "4-10", chuDe: "4.10–4.12", tieuDe: "Reform and the Second Great Awakening",
    doan: [
      { van: "The [[Second Great Awakening]] taught that individuals could choose salvation and perfect society. Reformers campaigned for temperance, public schools, asylums and prisons. Abolitionism grew more radical: William Lloyd Garrison demanded [[immediate abolition]], and formerly enslaved people such as Frederick Douglass became leading voices." },
      { van: "Women active in reform began to demand their own rights. The [[Seneca Falls Convention]] (1848) adopted a Declaration of Sentiments modeled on the Declaration of Independence. Writers of the [[American Renaissance]] such as Emerson and Thoreau celebrated individual conscience." },
    ],
    khaiNiem: [{ ten: "Second Great Awakening", giai: "A wave of Protestant revivals in the early 1800s that fueled social reform movements." }],
    nguon: ["garrison-1831", "douglass-1845", "seneca-falls"],
  },
];

const q = (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: 4 });

export const CAU_P4: CauTracNghiem[] = [
  q({ id: "p4-01", nguon: "jefferson-1801", chuDe: "4.2", kyNang: "context",
    hoi: "Jefferson's statement was most directly a response to",
    luaChon: ["bitter partisan conflict in the election of 1800", "the War of 1812", "the Missouri Compromise", "the Nullification Crisis"], dung: 0,
    giai: ["Correct. After a fierce contest with the Federalists, Jefferson appealed for unity.", "The war began in 1812.", "That came in 1820.", "That came in 1832."] }),
  q({ id: "p4-02", nguon: "jefferson-1801", chuDe: "4.2", kyNang: "ccot",
    hoi: "Which later action by Jefferson most complicated his reputation as a defender of limited federal power?",
    luaChon: ["The Louisiana Purchase", "Repeal of the Alien and Sedition Acts' effects", "Reducing the national debt", "Cutting the size of the army"], dung: 0,
    giai: ["Correct. Nothing in the Constitution authorized buying territory, yet Jefferson did it.", "That fit his limited-government views.", "That fit his views.", "That fit his views."] }),
  q({ id: "p4-03", nguon: "monroe-1823", chuDe: "4.3", kyNang: "context",
    hoi: "The excerpt was most directly shaped by",
    luaChon: ["independence movements in Spain's American colonies", "the start of the Mexican-American War", "the purchase of Alaska", "the outbreak of the Civil War"], dung: 0,
    giai: ["Correct. Monroe warned European powers not to recolonize newly independent Latin American nations.", "That war began in 1846.", "Alaska was bought in 1867.", "That began in 1861."] }),
  q({ id: "p4-04", nguon: "jackson-removal", chuDe: "4.9", kyNang: "sourcing",
    hoi: "Jackson's description of removal is best understood as",
    luaChon: ["a justification that presented forced relocation as beneficial to Native peoples", "a neutral report written by the Cherokee Nation", "an apology for the Trail of Tears", "a court ruling protecting Cherokee sovereignty"], dung: 0,
    giai: ["Correct. Writing to Congress, Jackson framed removal as protection to win support for it.", "Jackson wrote it, not the Cherokee.", "It was written before the Trail of Tears (1838).", "Worcester v. Georgia (1832) was the court ruling, which Jackson ignored."] }),
  q({ id: "p4-05", nguon: "jackson-removal", chuDe: "4.9", kyNang: "comparison",
    hoi: "Jackson's position in the excerpt contrasts most sharply with",
    luaChon: ["the Supreme Court's decision in Worcester v. Georgia", "the Indian Removal Act of 1830", "Georgia's claims to Cherokee lands", "the views of most white settlers in the Southeast"], dung: 0,
    giai: ["Correct. The Court held that Georgia law had no force in Cherokee territory.", "Jackson championed that act.", "Jackson supported Georgia.", "Most settlers wanted removal."] }),
  q({ id: "p4-06", nguon: "garrison-1831", chuDe: "4.11", kyNang: "comparison",
    hoi: "Garrison's approach differed most from that of the American Colonization Society in that Garrison",
    luaChon: ["demanded immediate emancipation rather than gradual removal of Black Americans to Africa", "opposed any end to slavery", "called for armed rebellion by enslaved people", "relied on Southern slaveholders to lead reform"], dung: 0,
    giai: ["Correct. Garrison rejected colonization and gradualism.", "He was an abolitionist.", "Garrison was a pacifist who relied on moral persuasion.", "He condemned slaveholders."] }),
  q({ id: "p4-07", nguon: "garrison-1831", chuDe: "4.10", kyNang: "causation",
    hoi: "Reform movements like the one in the excerpt drew most directly on",
    luaChon: ["the Second Great Awakening's belief that individuals and society could be perfected", "Social Darwinism", "the Gospel of Wealth", "mercantilist economic thought"], dung: 0,
    giai: ["Correct. Revivalism encouraged reformers to fight sin, including slavery.", "Social Darwinism came after 1870.", "Carnegie's essay dates from 1889.", "Mercantilism concerned colonial trade."] }),
  q({ id: "p4-08", nguon: "jackson-veto", chuDe: "4.8", kyNang: "claims",
    hoi: "Jackson's argument in the excerpt most directly reflects",
    luaChon: ["Jacksonian Democrats' claim to defend ordinary people against privileged elites", "Whig support for Henry Clay's American System", "Federalist faith in a strong national bank", "abolitionist demands for emancipation"], dung: 0,
    giai: ["Correct. He cast the bank as a tool of the rich and powerful.", "Whigs supported the bank.", "Federalists created the first bank.", "The veto said nothing about slavery."] }),
  q({ id: "p4-09", nguon: "jackson-nullification", chuDe: "4.9", kyNang: "ccot",
    hoi: "The constitutional argument in the excerpt was most directly challenged again in",
    luaChon: ["the secession of Southern states in 1860–1861", "the Louisiana Purchase", "the Monroe Doctrine", "the Seneca Falls Convention"], dung: 0,
    giai: ["Correct. Secessionists claimed state sovereignty, the idea Jackson rejected.", "That concerned territory, not state power.", "That concerned foreign policy.", "That concerned women's rights."] }),
  q({ id: "p4-10", nguon: "douglass-1845", chuDe: "4.11", kyNang: "sourcing",
    hoi: "Douglass's purpose in the excerpt was most likely to",
    luaChon: ["show readers that enslaved people claimed their own humanity, strengthening the case for abolition", "persuade Southern planters to treat enslaved workers more gently", "promote colonization in Liberia", "defend the Fugitive Slave Act"], dung: 0,
    giai: ["Correct. Published by abolitionists, the narrative shows resistance turning a slave into a man.", "Douglass sought abolition, not milder slavery.", "He opposed colonization.", "That law came later, in 1850, and he opposed it."] }),
  q({ id: "p4-11", nguon: "seneca-falls", chuDe: "4.12", kyNang: "comparison",
    hoi: "The excerpt is most similar to which earlier document in its strategy?",
    luaChon: ["The Declaration of Independence", "The Articles of Confederation", "The Monroe Doctrine", "The Northwest Ordinance"], dung: 0,
    giai: ["Correct. It rewrites Jefferson's words to include women, claiming the founding's authority.", "The Articles set up a government; they made no claim of rights.", "That concerned foreign policy.", "That governed western territory."] }),
  q({ id: "p4-12", nguon: "seneca-falls", chuDe: "4.12", kyNang: "causation",
    hoi: "Which development most directly encouraged the women who wrote the excerpt?",
    luaChon: ["Women's participation in abolition and other reform movements", "The ratification of the Nineteenth Amendment", "The rise of the Populist Party", "The Market Revolution's end"], dung: 0,
    giai: ["Correct. Women such as Stanton and Mott met through abolitionism and faced exclusion there.", "That came in 1920.", "Populism arose in the 1890s.", "The market revolution was still expanding."] }),
];

export const LUAN_P4: DeLuan[] = [
  {
    id: "p4-dbq-1", loai: "DBQ", thoiKy: 4, phut: 60, khoang: "1800–1848",
    de: "Evaluate the extent to which ideas about democracy and equality changed in the United States from 1800 to 1848.",
    taiLieu: ["jefferson-1801", "jackson-removal", "garrison-1831", "jackson-veto", "jackson-nullification", "douglass-1845", "seneca-falls"],
    goiY: [
      "Sort the documents: democracy expanded for white men (Docs 1, 4), was denied to Native peoples (Doc 2), and was demanded by abolitionists and women (Docs 3, 6, 7).",
      "Contextualize with the end of property requirements for voting, or with the Second Great Awakening.",
      "Outside evidence ideas: the spoils system, the Trail of Tears, Worcester v. Georgia, the Lowell mills, the Missouri Compromise.",
    ],
  },
  {
    id: "p4-leq-1", loai: "LEQ", thoiKy: 4, phut: 40, khoang: "1800–1848",
    de: "Evaluate the extent to which the market revolution changed the economy of the United States in the period from 1800 to 1848.",
    goiY: ["Continuity and change: transportation, factories and wage labor versus continued farming and the growth of slavery."],
  },
];
