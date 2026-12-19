import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 6 (1865–1898), viết mới theo khung CED.
export const GIANG_P6: MucGiang[] = [
  {
    id: "6-2", chuDe: "6.2–6.4", tieuDe: "Westward Expansion and Native Resistance",
    doan: [
      { van: "Transcontinental railroads (the first completed in 1869), the [[Homestead Act]] and mining booms drew settlers west. The destruction of the bison and repeated wars broke the power of Plains nations, and the federal government confined Native peoples to reservations." },
      { van: "The [[Dawes Act]] (1887) divided reservation land into individual allotments to turn Native families into farmers; land left over was sold, and Native landholding fell sharply. Assimilation policy also sent children to boarding schools that suppressed Native languages and religions." },
    ],
    khaiNiem: [{ ten: "Assimilation", giai: "Federal policy aimed at replacing Native cultures with white American customs, religion and private landownership." }],
    nguon: ["dawes-1887"],
  },
  {
    id: "6-5", chuDe: "6.5–6.7", tieuDe: "Industrial Capitalism",
    doan: [
      { van: "Steel, oil and railroads grew into giant corporations. Andrew Carnegie used [[vertical integration]], controlling every stage from ore to finished steel; John D. Rockefeller used [[horizontal integration]] and the trust to dominate oil refining. Defenders invoked [[Social Darwinism]], while Carnegie's [[Gospel of Wealth]] urged the rich to use fortunes for public good." },
      { van: "Public anger at monopolies produced the [[Sherman Antitrust Act]] (1890), though courts at first enforced it weakly and sometimes used it against unions." },
    ],
    khaiNiem: [
      { ten: "Vertical vs. horizontal integration", giai: "Vertical: owning every step of production. Horizontal: buying up competitors in the same industry." },
    ],
    le: [{ neo: "Gospel of Wealth", vi: "Trong những năm Carnegie lập đế chế thép, Pháp hoàn tất việc chiếm Việt Nam: Hòa ước Patenôtre (1884), rồi lập Liên bang Đông Dương năm 1887." }],
    nguon: ["carnegie-1889", "sherman-1890"],
  },
  {
    id: "6-8", chuDe: "6.8–6.10", tieuDe: "Labor, Immigration and the City",
    doan: [
      { van: "Workers organized against long hours and low wages: the Knights of Labor welcomed all workers, while the [[American Federation of Labor]] organized skilled craftsmen. Strikes such as the Great Railroad Strike (1877), Haymarket (1886), Homestead (1892) and Pullman (1894) were often broken by state or federal force." },
      { van: "Millions of [[\"new immigrants\"]] from southern and eastern Europe filled the cities. Nativists pushed back; the [[Chinese Exclusion Act]] (1882) barred Chinese laborers. Political machines traded services for votes, while reformers such as Jane Addams founded settlement houses." },
    ],
    khaiNiem: [{ ten: "Nativism", giai: "Hostility toward immigrants, favoring the interests of native-born Americans." }],
    nguon: ["chinese-exclusion"],
  },
  {
    id: "6-11", chuDe: "6.11–6.14", tieuDe: "Populism and the Politics of the Gilded Age",
    doan: [
      { van: "Farmers squeezed by falling prices, debt and railroad rates organized the Grange and Farmers' Alliances, then the [[Populist Party]]. Its Omaha Platform (1892) demanded government ownership of railroads, a graduated income tax and the free coinage of silver. In 1896 the Democrats nominated William Jennings Bryan on a [[free silver]] platform, but he lost to William McKinley." },
      { van: "In the South, the end of Reconstruction gave way to [[Jim Crow]] segregation and disfranchisement. The Supreme Court upheld \"separate but equal\" in [[Plessy v. Ferguson]] (1896) over Justice Harlan's lone dissent. Ida B. Wells campaigned against lynching, and Booker T. Washington and W. E. B. Du Bois debated strategies for Black advancement." },
    ],
    khaiNiem: [{ ten: "Free silver", giai: "Coining silver freely to expand the money supply, which indebted farmers hoped would raise prices." }],
    le: [{ neo: "Populist Party", vi: "Cùng thời phong trào Dân túy nổi dậy ở nông thôn Mỹ, phong trào Cần Vương (từ 1885) và khởi nghĩa Hương Khê của Phan Đình Phùng kéo dài đến năm 1896." }],
    nguon: ["omaha-1892", "bryan-1896", "plessy-harlan"],
  },
];

const q = (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: 6 });

export const CAU_P6: CauTracNghiem[] = [
  q({ id: "p6-01", nguon: "dawes-1887", chuDe: "6.4", kyNang: "causation",
    hoi: "The policy in the excerpt most directly resulted in",
    luaChon: ["a large loss of land held by Native Americans", "the creation of new reservations for Plains nations", "full citizenship for all Native Americans in 1887", "the end of federal boarding schools"], dung: 0,
    giai: ["Correct. Land not allotted was sold, and Native-held land fell dramatically.", "It broke up reservations.", "Citizenship for all came in 1924.", "Boarding schools continued."] }),
  q({ id: "p6-02", nguon: "dawes-1887", chuDe: "6.4", kyNang: "context",
    hoi: "The excerpt reflects which goal of federal Indian policy in the late 1800s?",
    luaChon: ["Assimilating Native peoples into white American society through private landownership", "Protecting communal Native landholding", "Moving Native nations east of the Mississippi", "Recognizing Native nations as foreign countries"], dung: 0,
    giai: ["Correct. Individual allotments were meant to make Native families farm like white settlers.", "It ended communal holding.", "Removal moved people west, decades earlier.", "Policy moved away from treating nations as sovereign."] }),
  q({ id: "p6-03", nguon: "carnegie-1889", chuDe: "6.6", kyNang: "claims",
    hoi: "Carnegie's statement most directly reflects the belief that",
    luaChon: ["the wealthy have a duty to use their fortunes for the public good", "government should redistribute wealth through taxation", "workers should own the factories", "wealth should be left to heirs to preserve family businesses"], dung: 0,
    giai: ["Correct. This is the Gospel of Wealth: give fortunes away in one's lifetime.", "Carnegie favored private philanthropy over government action.", "He opposed socialism.", "He criticized inherited fortunes."] }),
  q({ id: "p6-04", nguon: "carnegie-1889", chuDe: "6.6", kyNang: "comparison",
    hoi: "The Populists of the 1890s would most likely have argued that Carnegie's approach",
    luaChon: ["left economic power in private hands instead of curbing it through government", "went too far in regulating business", "was identical to their platform", "ignored the needs of factory owners"], dung: 0,
    giai: ["Correct. Populists wanted government action, such as railroad ownership and an income tax.", "Carnegie proposed no regulation.", "Their solutions were governmental.", "Carnegie was a factory owner."] }),
  q({ id: "p6-05", nguon: "sherman-1890", chuDe: "6.6", kyNang: "ccot",
    hoi: "In the 1890s, the law in the excerpt was enforced most often against",
    luaChon: ["labor unions, as in the Pullman Strike", "Standard Oil, which was broken up in 1890", "farmers' cooperatives in the Populist movement", "railroads owned by the federal government"], dung: 0,
    giai: ["Correct. Courts and the government used it against strikes, such as the 1894 Pullman boycott.", "Standard Oil was broken up in 1911.", "Farm cooperatives were not the main targets.", "Railroads were privately owned."] }),
  q({ id: "p6-06", nguon: "chinese-exclusion", chuDe: "6.9", kyNang: "context",
    hoi: "The law in the excerpt was most directly a result of",
    luaChon: ["nativist pressure from white workers, especially in the West", "a shortage of laborers for the transcontinental railroad", "a treaty request from China", "the Populist Party's control of Congress"], dung: 0,
    giai: ["Correct. White workers blamed Chinese laborers for low wages, and Western politicians pushed for exclusion.", "The railroad was finished in 1869; exclusion came when labor was plentiful.", "China did not ask for it.", "Populists never controlled Congress."] }),
  q({ id: "p6-07", nguon: "chinese-exclusion", chuDe: "6.9", kyNang: "ccot",
    hoi: "The excerpt is most similar to which later policy?",
    luaChon: ["The immigration quotas of the 1920s", "The Homestead Act", "The Fourteenth Amendment", "The Wagner Act"], dung: 0,
    giai: ["Correct. Both restricted immigration by nationality.", "That gave land to settlers.", "That defined citizenship broadly.", "That protected unions."] }),
  q({ id: "p6-08", nguon: "omaha-1892", chuDe: "6.13", kyNang: "causation",
    hoi: "The demands in the excerpt arose most directly from",
    luaChon: ["farmers' anger at falling crop prices, debt and railroad rates", "factory owners' demand for higher tariffs", "the end of slavery", "immigrant workers' demands for citizenship"], dung: 0,
    giai: ["Correct. Populism grew from Southern and Western farmers' economic distress.", "Populists opposed high tariffs.", "Slavery ended in 1865.", "The platform spoke mainly for farmers."] }),
  q({ id: "p6-09", nguon: "omaha-1892", chuDe: "6.13", kyNang: "ccot",
    hoi: "Which later development reflected a Populist demand?",
    luaChon: ["The Sixteenth Amendment establishing a federal income tax", "The Chinese Exclusion Act", "The Dawes Act", "The Compromise of 1877"], dung: 0,
    giai: ["Correct. Progressives later adopted Populist ideas such as the income tax (1913).", "That came earlier, in 1882.", "That came in 1887 and concerned Native land.", "That came in 1877."] }),
  q({ id: "p6-10", nguon: "bryan-1896", chuDe: "6.13", kyNang: "sourcing",
    hoi: "Bryan's image of a \"cross of gold\" was meant mainly to",
    luaChon: ["cast the gold standard as a burden that crushed farmers and workers", "praise the gold standard as a sacred trust", "oppose the coinage of silver", "call for war with Spain"], dung: 0,
    giai: ["Correct. The religious image presented gold-backed money as martyrdom for ordinary people.", "He attacked the gold standard.", "He championed free silver.", "The speech was about money."] }),
  q({ id: "p6-11", nguon: "plessy-harlan", chuDe: "6.14", kyNang: "comparison",
    hoi: "Harlan's view in the excerpt was later most closely reflected in",
    luaChon: ["Brown v. Board of Education", "the Black Codes", "Dred Scott v. Sandford", "the Compromise of 1877"], dung: 0,
    giai: ["Correct. In 1954 the Court rejected \"separate but equal\" in public schools.", "Black Codes restricted freedpeople.", "Dred Scott denied Black citizenship.", "That ended Reconstruction."] }),
  q({ id: "p6-12", nguon: "plessy-harlan", chuDe: "6.14", kyNang: "context",
    hoi: "The excerpt was written in the context of",
    luaChon: ["the spread of segregation laws in the South after Reconstruction", "the passage of the Civil Rights Act of 1964", "the ratification of the Fifteenth Amendment", "the Great Migration of the 1920s"], dung: 0,
    giai: ["Correct. Jim Crow laws spread across the South in the 1890s.", "That came in 1964.", "That came in 1870.", "That began around 1915."] }),
];

export const LUAN_P6: DeLuan[] = [
  {
    id: "p6-dbq-1", loai: "DBQ", thoiKy: 6, phut: 60, khoang: "1877–1900",
    de: "Evaluate the extent to which Americans responded to the economic and social changes of the Gilded Age in the period from 1877 to 1900.",
    taiLieu: ["chinese-exclusion", "dawes-1887", "carnegie-1889", "sherman-1890", "omaha-1892", "bryan-1896", "plessy-harlan"],
    goiY: [
      "Group the responses: government action (Docs 1, 2, 4), private philanthropy (Doc 3), protest politics (Docs 5, 6), and the courts (Doc 7).",
      "Outside evidence ideas: the Pullman Strike, the Interstate Commerce Act, settlement houses, Ida B. Wells.",
    ],
  },
  {
    id: "p6-leq-1", loai: "LEQ", thoiKy: 6, phut: 40, khoang: "1865–1898",
    de: "Evaluate the relative importance of the causes of the growth of labor unions in the period from 1865 to 1898.",
    goiY: ["Causation: wage cuts and dangerous conditions, depressions, giant corporations, and immigration."],
  },
];
