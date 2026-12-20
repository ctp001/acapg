import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 5 (1844–1877), viết mới theo khung CED.
export const GIANG_P5: MucGiang[] = [
  {
    id: "5-2", chuDe: "5.2–5.3", tieuDe: "Manifest Destiny and the Mexican-American War",
    doan: [
      { van: "The idea of [[Manifest Destiny]] held that the United States was meant to spread across the continent. The nation annexed Texas (1845), divided Oregon with Britain (1846), and won the [[Mexican-American War]] (1846–1848), gaining California and the Southwest in the Treaty of Guadalupe Hidalgo." },
      { van: "Every new territory reopened the question of slavery. The [[Wilmot Proviso]] proposed to ban slavery in land taken from Mexico; it never passed the Senate but split Congress along sectional lines." },
    ],
    khaiNiem: [{ ten: "Manifest Destiny", giai: "The belief that American expansion across North America was inevitable and justified." }],
    le: [{ neo: "Manifest Destiny", vi: "Khi Hoa Kỳ mở rộng lãnh thổ, Đại Nam lại mất đất: năm 1858 liên quân Pháp – Tây Ban Nha nổ súng ở Đà Nẵng, năm 1862 Hòa ước Nhâm Tuất cắt ba tỉnh miền Đông Nam Kỳ." }],
    nguon: ["wilmot-1846"],
  },
  {
    id: "5-4", chuDe: "5.4–5.6", tieuDe: "Sectional Conflict",
    doan: [
      { van: "The [[Compromise of 1850]] admitted California as a free state but included a stronger [[Fugitive Slave Act]] that required Northerners to help return people who escaped slavery. The [[Kansas-Nebraska Act]] (1854) let settlers decide on slavery by popular sovereignty, setting off violence in Kansas and creating the Republican Party." },
      { van: "In [[Dred Scott v. Sandford]] (1857) the Supreme Court ruled that Black Americans could not be citizens and that Congress could not ban slavery in the territories. Abolitionists such as Frederick Douglass attacked the nation's hypocrisy, and John Brown's raid (1859) convinced many Southerners the North meant to destroy slavery." },
    ],
    khaiNiem: [{ ten: "Popular sovereignty", giai: "Letting settlers of a territory vote on whether to allow slavery." }],
    nguon: ["fugitive-1850", "douglass-1852", "dred-scott"],
  },
  {
    id: "5-4b", chuDe: "5.4–5.5", tieuDe: "From the Compromise of 1850 to Kansas-Nebraska",
    doan: [
      { van: "The Mexican Cession reopened the question Congress had settled in 1820. In 1848 Democrat Lewis Cass proposed [[popular sovereignty]], letting settlers decide on slavery; antislavery Northerners formed the [[Free Soil Party]], and the Whig Zachary Taylor won the presidency. The [[California Gold Rush]] then brought enough settlers for California to write a constitution banning slavery and ask for statehood, threatening the balance of free and slave states in the Senate." },
      { van: "After months of debate among Henry Clay, John C. Calhoun and Daniel Webster, Stephen Douglas steered the [[Compromise of 1850]] through Congress as separate bills: California entered as a free state, popular sovereignty applied in the New Mexico and Utah territories, the slave trade (not slavery) ended in the District of Columbia, and a far stricter [[Fugitive Slave Act]] forced Northern officials and citizens to help return people who had escaped. Harriet Beecher Stowe's Uncle Tom's Cabin (1852) turned many Northerners against that law." },
      { van: "Expansionists looked south and west: the [[Ostend Manifesto]] (1854) urged seizing Cuba and was disowned when made public, and the [[Gadsden Purchase]] (1853) bought land for a southern railroad route. To open the central route, Douglas's [[Kansas-Nebraska Act]] (1854) let settlers decide on slavery north of 36°30', repealing the Missouri Compromise line. Outraged Northerners founded the [[Republican Party]], the Whigs collapsed, and proslavery and free-state settlers fought for Kansas." },
    ],
    khaiNiem: [
      { ten: "Popular sovereignty", giai: "Letting the settlers of a territory vote on whether to allow slavery." },
      { ten: "Compromise of 1850", giai: "A package of laws that admitted California as a free state and enacted a stricter Fugitive Slave Act." },
      { ten: "Kansas-Nebraska Act", giai: "Douglas's 1854 law applying popular sovereignty to Kansas and Nebraska, repealing the Missouri Compromise line." },
    ],
    le: [{ neo: "Kansas-Nebraska Act", vi: "Hai năm sau đạo luật Kansas-Nebraska, năm 1856, tàu chiến Pháp bắn phá Đà Nẵng. Trong khi nước Mỹ vỡ ra vì chuyện mở rộng lãnh thổ, triều Tự Đức bắt đầu đối mặt với sức ép mở rộng thuộc địa của Pháp." }],
    nguon: ["fugitive-1850", "kansas-nebraska"],
  },
  {
    id: "5-7", chuDe: "5.7–5.8", tieuDe: "Secession and the Civil War",
    doan: [
      { van: "Lincoln's victory in 1860, without a single Southern electoral vote, led South Carolina and six other Deep South states to secede before he took office. The Union's advantages in population, industry and railroads, and the [[Emancipation Proclamation]] (1863), which turned the war into a fight against slavery and brought nearly 200,000 Black soldiers into Union forces, helped decide the war." },
      { van: "Lincoln's Second Inaugural Address (1865) explained the war as judgment for slavery and promised a peace without malice. The [[Thirteenth Amendment]] (1865) abolished slavery throughout the nation." },
    ],
    khaiNiem: [{ ten: "Emancipation Proclamation", giai: "Lincoln's 1863 order freeing enslaved people in areas in rebellion; it made emancipation a Union war aim." }],
    nguon: ["house-divided", "sc-secession", "lincoln-1865"],
  },
  {
    id: "5-10", chuDe: "5.10–5.12", tieuDe: "Reconstruction",
    doan: [
      { van: "Congressional Republicans passed the [[Fourteenth Amendment]] (1868), granting citizenship and equal protection, and the [[Fifteenth Amendment]] (1870), barring racial discrimination in voting. Black men voted and held office across the South, and freedpeople built schools and churches." },
      { van: "White Southerners resisted with [[Black Codes]], the Ku Klux Klan, and political violence. As Northern commitment faded, the [[Compromise of 1877]] withdrew federal troops from the South, ending Reconstruction; sharecropping and later segregation laws limited the gains of freedom." },
    ],
    khaiNiem: [{ ten: "Compromise of 1877", giai: "The deal settling the disputed 1876 election: Rutherford Hayes became president and federal troops left the South." }],
    le: [{ neo: "Fourteenth Amendment", vi: "Năm 1867, khi Hoa Kỳ tranh luận về quyền công dân của người được giải phóng, Pháp chiếm nốt ba tỉnh miền Tây Nam Kỳ." }],
    nguon: ["amend-14"],
  },
];

const q = (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: 5 });

export const CAU_P5: CauTracNghiem[] = [
  q({ id: "p5-01", nguon: "wilmot-1846", chuDe: "5.3", kyNang: "causation",
    hoi: "The proposal in the excerpt most directly contributed to",
    luaChon: ["increasing sectional division over slavery in the territories", "the end of the Mexican-American War", "the Monroe Doctrine", "the rise of the Populist Party"], dung: 0,
    giai: ["Correct. Votes on the Proviso split along North-South lines rather than party lines.", "The treaty ended the war; the Proviso concerned what came after.", "That came in 1823.", "That came in the 1890s."] }),
  q({ id: "p5-02", nguon: "fugitive-1850", chuDe: "5.4", kyNang: "causation",
    hoi: "The provision in the excerpt led most directly to",
    luaChon: ["growing Northern resistance, including personal liberty laws and rescues", "the end of the Underground Railroad", "Southern opposition to the Compromise of 1850", "the admission of Kansas as a slave state"], dung: 0,
    giai: ["Correct. Forcing Northerners to help capture fugitives turned many against slavery's reach.", "The network continued.", "The act was the South's main gain in the Compromise.", "Kansas entered as a free state in 1861."] }),
  q({ id: "p5-03", nguon: "douglass-1852", chuDe: "5.5", kyNang: "claims",
    hoi: "Douglass's main argument in the excerpt is that",
    luaChon: ["the nation's celebration of liberty exposes its hypocrisy toward enslaved people", "enslaved people should be colonized in Africa", "slavery would end soon without political action", "the Fourth of July should be abolished"], dung: 0,
    giai: ["Correct. He contrasts the holiday's ideals with slavery's injustice.", "Douglass opposed colonization.", "He urged action.", "He criticized hypocrisy, not the holiday itself."] }),
  q({ id: "p5-04", nguon: "douglass-1852", chuDe: "5.5", kyNang: "sourcing",
    hoi: "Douglass's audience in 1852 most likely shaped his speech in that he",
    luaChon: ["spoke to Northern antislavery supporters whom he challenged to act", "addressed Southern planters to win their trust", "spoke to Congress during debate on the Wilmot Proviso", "addressed freedpeople after the Civil War"], dung: 0,
    giai: ["Correct. Speaking to a Rochester antislavery society, he pressed sympathizers to confront national hypocrisy.", "He spoke in New York.", "The speech was not to Congress.", "It was delivered in 1852, before the war."] }),
  q({ id: "p5-05", nguon: "dred-scott", chuDe: "5.5", kyNang: "causation",
    hoi: "The decision in the excerpt most directly",
    luaChon: ["strengthened the Republican Party by alarming Northerners about slavery's expansion", "settled the slavery question peacefully", "led Congress to pass the Wilmot Proviso", "ended the Kansas-Nebraska conflict"], dung: 0,
    giai: ["Correct. By denying Congress power to bar slavery from territories, it undercut the Republican platform and alarmed the North.", "It inflamed the conflict.", "The Proviso was proposed in 1846 and never passed.", "Violence in Kansas continued."] }),
  q({ id: "p5-06", nguon: "dred-scott", chuDe: "5.12", kyNang: "ccot",
    hoi: "Which later development most directly overturned the citizenship ruling in the excerpt?",
    luaChon: ["The Fourteenth Amendment", "The Compromise of 1877", "Plessy v. Ferguson", "The Emancipation Proclamation"], dung: 0,
    giai: ["Correct. It made all persons born in the United States citizens.", "That ended Reconstruction.", "Plessy upheld segregation in 1896.", "It freed people in rebel areas but did not define citizenship."] }),
  q({ id: "p5-07", nguon: "house-divided", chuDe: "5.6", kyNang: "claims",
    hoi: "Lincoln's claim in the excerpt is that",
    luaChon: ["the nation would eventually become all slave or all free", "the South should secede peacefully", "popular sovereignty would resolve the slavery issue", "slavery should be abolished immediately by Congress"], dung: 0,
    giai: ["Correct. A divided house cannot last; the conflict must be resolved one way.", "He argued the Union must endure.", "He opposed Douglas's popular sovereignty.", "In 1858 he opposed slavery's spread, not immediate abolition."] }),
  q({ id: "p5-08", nguon: "sc-secession", chuDe: "5.7", kyNang: "causation",
    hoi: "According to the excerpt, the immediate cause of South Carolina's secession was",
    luaChon: ["the election of a president opposed to slavery's expansion", "the passage of the Thirteenth Amendment", "the Supreme Court's decision in Dred Scott", "a federal tariff on cotton exports"], dung: 0,
    giai: ["Correct. The declaration points to Lincoln's election by Northern states alone.", "That came in 1865.", "Dred Scott favored the South.", "The Constitution forbids export taxes."] }),
  q({ id: "p5-09", nguon: "lincoln-1865", chuDe: "5.10", kyNang: "comparison",
    hoi: "The approach in the excerpt is most similar to which later policy?",
    luaChon: ["Presidential Reconstruction's lenient terms for former Confederate states", "Radical Republicans' military occupation of the South", "The Black Codes", "The Compromise of 1877's removal of troops"], dung: 0,
    giai: ["Correct. Lincoln's call for reconciliation matched lenient plans for readmitting the South.", "Radicals favored stricter terms.", "Black Codes were Southern laws restricting freedpeople.", "That came at Reconstruction's end, for political reasons."] }),
  q({ id: "p5-10", nguon: "amend-14", chuDe: "5.11", kyNang: "ccot",
    hoi: "The provision in the excerpt was later used most directly to",
    luaChon: ["challenge segregation in Brown v. Board of Education", "justify the Chinese Exclusion Act", "end the Compromise of 1877", "establish the Freedmen's Bureau"], dung: 0,
    giai: ["Correct. Civil rights lawyers relied on the Fourteenth Amendment's citizenship and equal protection clauses.", "Exclusion restricted immigration.", "The Compromise was a political bargain.", "The Bureau was created in 1865, before the amendment."] }),
  q({ id: "p5-11", nguon: "kansas-nebraska", chuDe: "5.5", kyNang: "causation",
    hoi: "The provision in the excerpt had which of the following effects?",
    luaChon: ["It repealed the Missouri Compromise line and set off violent conflict over slavery in Kansas", "It ended the domestic slave trade between Southern states", "It admitted California to the Union as a free state", "It confirmed that Congress could ban slavery in all territories"], dung: 0,
    giai: ["Correct. Letting settlers north of 36°30' choose slavery undid the 1820 line; rival settlers fought for Kansas.", "The act did not touch the domestic slave trade.", "California was admitted in 1850.", "The act left the question to settlers; the Dred Scott decision later denied Congress the power to ban slavery in territories."] }),
  q({ id: "p5-12", nguon: "kansas-nebraska", chuDe: "5.6", kyNang: "causation",
    hoi: "Northern opposition to the act most directly led to",
    luaChon: ["the formation of the Republican Party", "the creation of the Free Soil Party", "the Missouri Compromise", "the Wilmot Proviso"], dung: 0,
    giai: ["Correct. Anti-Nebraska Whigs, Free Soilers and Northern Democrats founded the Republican Party in 1854.", "The Free Soil Party formed in 1848, before the act.", "That came in 1820.", "That was proposed in 1846."] }),
  q({ id: "p5-13", nguon: "kansas-nebraska", chuDe: "5.5", kyNang: "comparison",
    hoi: "The principle in the excerpt most closely resembles which earlier proposal?",
    luaChon: ["Lewis Cass's call for popular sovereignty in the territories in 1848", "The Wilmot Proviso's ban on slavery in land taken from Mexico", "The Northwest Ordinance's ban on slavery north of the Ohio River", "The gag rule on antislavery petitions"], dung: 0,
    giai: ["Correct. Cass, and later Douglas, proposed leaving slavery to the territory's settlers.", "The Proviso would have banned slavery outright.", "The Ordinance banned slavery by federal law.", "The gag rule concerned petitions to Congress."] }),
  q({ id: "p5-14", nguon: "fugitive-1850", chuDe: "5.4", kyNang: "ccot",
    hoi: "Compared with earlier federal law, the Fugitive Slave Act of 1850 was different mainly because it",
    luaChon: ["required Northern officials and citizens to assist in returning people who had escaped", "abolished slavery in the District of Columbia", "allowed accused fugitives a jury trial", "applied only to territories, not states"], dung: 0,
    giai: ["Correct. The 1850 law penalized those who refused to help, drawing Northerners into enforcing slavery.", "The Compromise ended the slave trade in D.C., not slavery, and not through this act.", "The act denied accused fugitives a jury trial.", "It applied throughout the Union, including free states."] }),
];

export const LUAN_P5: DeLuan[] = [
  {
    id: "p5-dbq-1", loai: "DBQ", thoiKy: 5, phut: 60, khoang: "1846–1865",
    de: "Evaluate the extent to which the conflict over slavery shaped the United States from 1846 to 1865.",
    taiLieu: ["wilmot-1846", "fugitive-1850", "douglass-1852", "dred-scott", "house-divided", "sc-secession", "lincoln-1865"],
    goiY: [
      "Group by stage: territorial expansion (Doc 1), federal power over fugitives and citizenship (Docs 2, 4), moral argument (Doc 3), political breakdown (Docs 5, 6), war's meaning (Doc 7).",
      "Outside evidence ideas: Kansas-Nebraska Act, Bleeding Kansas, John Brown's raid, the Emancipation Proclamation.",
    ],
  },
  {
    id: "p5-leq-1", loai: "LEQ", thoiKy: 5, phut: 40, khoang: "1865–1877",
    de: "Evaluate the extent to which Reconstruction changed the lives of African Americans in the South in the period from 1865 to 1877.",
    goiY: ["Continuity and change: amendments, voting and office-holding, schools and churches versus Black Codes, Klan violence and sharecropping."],
  },
];
