import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 8 (1945–1980) và Period 9 (1980–nay), viết mới theo khung CED.
export const GIANG_P8: MucGiang[] = [
  {
    id: "8-2", chuDe: "8.2–8.4", tieuDe: "The Early Cold War",
    doan: [
      { van: "After 1945 the United States and the Soviet Union became rivals. The [[Truman Doctrine]] (1947) promised aid to nations resisting communism, the [[Marshall Plan]] rebuilt Western Europe, and NATO (1949) bound the West in a military alliance. [[Containment]] guided policy through the Korean War (1950–1953)." },
      { van: "At home, fear of communism produced loyalty oaths, the Rosenberg trial and Senator Joseph McCarthy's accusations. Eisenhower relied on nuclear deterrence and covert action, and in his farewell warned of the [[military-industrial complex]]." },
    ],
    khaiNiem: [{ ten: "Containment", giai: "The policy of preventing the spread of Soviet influence, outlined by George Kennan in 1947." }],
    le: [{ neo: "Containment", vi: "Chính sách ngăn chặn dẫn Mỹ vào Việt Nam: sau Điện Biên Phủ và Hiệp định Genève (1954), Mỹ ủng hộ chính quyền Ngô Đình Diệm ở miền Nam." }],
    nguon: ["truman-1947", "ike-1961"],
  },
  {
    id: "8-5", chuDe: "8.5–8.8", tieuDe: "The Civil Rights Movement",
    doan: [
      { van: "Truman desegregated the armed forces with [[Executive Order 9981]] (1948). In [[Brown v. Board of Education]] (1954) the Supreme Court rejected \"separate but equal\" in public schools. Activists used nonviolent protest: the Montgomery Bus Boycott (1955–1956), sit-ins, the Freedom Rides and the March on Washington (1963)." },
      { van: "Congress passed the [[Civil Rights Act of 1964]], banning segregation in public accommodations, the Twenty-fourth Amendment against poll taxes, and the [[Voting Rights Act of 1965]]. By the late 1960s some activists turned to Black Power, and Mexican Americans, Native Americans and women built their own movements." },
    ],
    khaiNiem: [{ ten: "Nonviolent direct action", giai: "Boycotts, sit-ins and marches that drew attention to injustice and pressured governments to act." }],
    nguon: ["eo-9981", "brown-1954", "cra-1964", "amend-24", "vra-1965"],
  },
  {
    id: "8-9", chuDe: "8.9–8.10", tieuDe: "The Great Society and Vietnam",
    doan: [
      { van: "Lyndon Johnson's [[Great Society]] created Medicare, Medicaid and federal aid to education, and the Immigration Act of 1965 ended national-origin quotas." },
      { van: "After the [[Gulf of Tonkin Resolution]] (1964) Johnson escalated the war in Vietnam. The Tet Offensive (1968) undermined official optimism, and the antiwar movement grew. Nixon withdrew U.S. troops by 1973, and Congress passed the War Powers Act to limit presidential war-making." },
    ],
    khaiNiem: [{ ten: "Credibility gap", giai: "Growing public distrust of official claims about progress in the Vietnam War." }],
    le: [{ neo: "Gulf of Tonkin Resolution", vi: "Với Việt Nam, đây là cuộc kháng chiến chống Mỹ; ngày 30/4/1975 chiến tranh kết thúc và năm 1976 đất nước thống nhất." }],
    nguon: ["tonkin-1964"],
  },
];

export const GIANG_P9: MucGiang[] = [
  {
    id: "9-2", chuDe: "9.2–9.3", tieuDe: "The Conservative Turn",
    doan: [
      { van: "Inflation, energy crises and distrust after Watergate helped Ronald Reagan win in 1980. [[Reaganomics]] cut taxes and regulation, while defense spending rose and deficits grew. A coalition of free-market conservatives and the religious right reshaped the Republican Party." },
      { van: "The debate over the size of government continued under later presidents: welfare reform (1996) and balanced budgets in the late 1990s showed the conservative turn's reach." },
    ],
    khaiNiem: [{ ten: "Supply-side economics", giai: "The theory that tax cuts for producers spur investment and growth." }],
    le: [{ neo: "Reaganomics", vi: "Năm 1986, Đại hội VI khởi xướng Đổi mới, chuyển sang kinh tế thị trường định hướng xã hội chủ nghĩa." }],
    nguon: ["reagan-1981"],
  },
  {
    id: "9-4", chuDe: "9.4–9.7", tieuDe: "The End of the Cold War and a Global Age",
    doan: [
      { van: "Reagan combined a military buildup with negotiations with Mikhail Gorbachev. The Berlin Wall fell in 1989 and the Soviet Union dissolved in 1991. Globalization, the internet and new immigration from Latin America and Asia changed the economy and society." },
      { van: "The attacks of September 11, 2001 led to a [[war on terror]], wars in Afghanistan and Iraq, and debates over security and civil liberties." },
    ],
    khaiNiem: [{ ten: "Globalization", giai: "The growing integration of economies, cultures and populations across national borders." }],
    le: [{ neo: "Globalization", vi: "Tháng 7/1995, Việt Nam và Hoa Kỳ bình thường hóa quan hệ ngoại giao; năm 2023 hai nước nâng quan hệ lên Đối tác chiến lược toàn diện." }],
    nguon: ["reagan-1987", "bush-2001"],
  },
];

const q = (so: number) => (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: so });
const q8 = q(8), q9 = q(9);

export const CAU_P8P9: CauTracNghiem[] = [
  q8({ id: "p8-01", nguon: "truman-1947", chuDe: "8.3", kyNang: "claims",
    hoi: "The policy in the excerpt is best described as",
    luaChon: ["containment of communist expansion", "isolationism", "détente with the Soviet Union", "rollback through direct invasion of the Soviet Union"], dung: 0,
    giai: ["Correct. Aid to free peoples resisting subjugation was the core of containment.", "It committed the U.S. abroad.", "Détente came in the 1970s.", "Truman did not seek war with the USSR."] }),
  q8({ id: "p8-02", nguon: "truman-1947", chuDe: "8.3", kyNang: "causation",
    hoi: "The principle in the excerpt was later used most directly to justify",
    luaChon: ["U.S. involvement in Korea and Vietnam", "the Marshall Plan's end", "withdrawal from NATO", "the Neutrality Acts"], dung: 0,
    giai: ["Correct. Both wars were framed as stopping communist expansion.", "The Marshall Plan fit the doctrine.", "The U.S. stayed in NATO.", "Those came in the 1930s."] }),
  q8({ id: "p8-03", nguon: "eo-9981", chuDe: "8.5", kyNang: "context",
    hoi: "Which context best explains the order in the excerpt?",
    luaChon: ["Black veterans' demands for equal rights and Cold War concerns about America's image abroad", "the Supreme Court's ruling in Plessy v. Ferguson", "the end of the Vietnam War", "the passage of the Voting Rights Act"], dung: 0,
    giai: ["Correct. Activists pressed Truman, and segregation hurt the U.S. in its contest with the USSR.", "Plessy upheld segregation in 1896.", "That came in 1973.", "That came in 1965."] }),
  q8({ id: "p8-04", nguon: "brown-1954", chuDe: "8.5", kyNang: "ccot",
    hoi: "The decision in the excerpt directly reversed which earlier ruling?",
    luaChon: ["Plessy v. Ferguson", "Dred Scott v. Sandford", "Marbury v. Madison", "Schechter v. United States"], dung: 0,
    giai: ["Correct. Brown rejected the \"separate but equal\" doctrine set in 1896.", "Dred Scott was overturned by the 14th Amendment.", "Marbury established judicial review.", "Schechter concerned the NIRA."] }),
  q8({ id: "p8-05", nguon: "brown-1954", chuDe: "8.6", kyNang: "causation",
    hoi: "In the years right after the excerpt, many Southern states responded with",
    luaChon: ["massive resistance, including closing schools rather than integrating", "immediate and complete school integration", "passage of the Civil Rights Act", "the creation of the NAACP"], dung: 0,
    giai: ["Correct. Officials resisted, as at Little Rock in 1957, where Eisenhower sent troops.", "Integration was slow.", "That federal law came in 1964.", "The NAACP was founded in 1909 and brought the case."] }),
  q8({ id: "p8-06", nguon: "ike-1961", chuDe: "8.4", kyNang: "sourcing",
    hoi: "Eisenhower's warning carried particular weight because he",
    luaChon: ["was a former general who had led Allied forces in World War II", "was a peace activist who opposed all military spending", "had served in the Soviet government", "was beginning his first term"], dung: 0,
    giai: ["Correct. A five-star general warning about military influence spoke with authority.", "He supported a strong defense.", "He did not.", "He was leaving office."] }),
  q8({ id: "p8-07", nguon: "cra-1964", chuDe: "8.8", kyNang: "causation",
    hoi: "Which development most directly led to the law in the excerpt?",
    luaChon: ["Nonviolent protests such as the Birmingham campaign and the March on Washington", "the Compromise of 1877", "the Great Migration of the 1920s", "the Truman Doctrine"], dung: 0,
    giai: ["Correct. Televised violence against peaceful protesters built pressure for federal action.", "That ended Reconstruction.", "The migration was earlier and indirect.", "That concerned foreign policy."] }),
  q8({ id: "p8-08", nguon: "vra-1965", chuDe: "8.8", kyNang: "comparison",
    hoi: "The excerpt most directly enforced the promise of which earlier amendment?",
    luaChon: ["The Fifteenth Amendment", "The Thirteenth Amendment", "The Nineteenth Amendment", "The Eighteenth Amendment"], dung: 0,
    giai: ["Correct. The 15th Amendment (1870) barred racial discrimination in voting, long evaded in the South.", "The 13th abolished slavery.", "The 19th concerned women's suffrage.", "The 18th established Prohibition."] }),
  q8({ id: "p8-09", nguon: "amend-24", chuDe: "8.8", kyNang: "context",
    hoi: "The amendment in the excerpt was aimed most directly at",
    luaChon: ["a practice used to keep Black and poor white Southerners from voting", "voting restrictions on women", "property requirements in colonial America", "barriers to voting for eighteen-year-olds"], dung: 0,
    giai: ["Correct. Poll taxes were a Jim Crow disfranchisement tool.", "Women won the vote in 1920.", "Those disappeared in the 1800s.", "The 26th Amendment (1971) addressed that."] }),
  q8({ id: "p8-10", nguon: "tonkin-1964", chuDe: "8.9", kyNang: "causation",
    hoi: "The resolution in the excerpt most directly led to",
    luaChon: ["a major escalation of U.S. military involvement in Vietnam", "the end of the Korean War", "the immediate withdrawal of U.S. advisors", "the signing of the Paris Peace Accords"], dung: 0,
    giai: ["Correct. Johnson used it to send hundreds of thousands of troops.", "Korea ended in 1953.", "Involvement grew.", "The accords came in 1973."] }),
  q8({ id: "p8-11", nguon: "tonkin-1964", chuDe: "8.10", kyNang: "ccot",
    hoi: "Congress later responded to concerns raised by the excerpt by passing",
    luaChon: ["the War Powers Act of 1973", "the Neutrality Act of 1935", "the Lend-Lease Act", "the Patriot Act"], dung: 0,
    giai: ["Correct. It limited the president's power to commit forces without congressional approval.", "That came earlier.", "That came in 1941.", "That came in 2001."] }),
  q9({ id: "p9-01", nguon: "reagan-1981", chuDe: "9.2", kyNang: "comparison",
    hoi: "Reagan's view in the excerpt contrasts most sharply with that of",
    luaChon: ["Franklin Roosevelt's New Deal", "Calvin Coolidge's policies in the 1920s", "the Federalists' warnings about debt", "Jefferson's limited-government philosophy"], dung: 0,
    giai: ["Correct. The New Deal made government the solution to economic crisis.", "Coolidge also favored limited government.", "That is not a contrast.", "Jefferson also favored limited government."] }),
  q9({ id: "p9-02", nguon: "reagan-1981", chuDe: "9.2", kyNang: "context",
    hoi: "Reagan's statement was most directly a response to",
    luaChon: ["high inflation and economic stagnation in the 1970s", "the Great Depression", "the fall of the Berlin Wall", "the September 11 attacks"], dung: 0,
    giai: ["Correct. Stagflation discredited the activist government many associated with it.", "That came in the 1930s.", "That came in 1989.", "That came in 2001."] }),
  q9({ id: "p9-03", nguon: "reagan-1987", chuDe: "9.4", kyNang: "context",
    hoi: "Reagan's challenge in the excerpt came in the context of",
    luaChon: ["reforms in the Soviet Union under Mikhail Gorbachev", "the building of the Berlin Wall", "the Cuban Missile Crisis", "the Korean War"], dung: 0,
    giai: ["Correct. Gorbachev's openness gave Reagan an opening to press for change.", "The wall went up in 1961.", "That came in 1962.", "That ended in 1953."] }),
  q9({ id: "p9-04", nguon: "bush-2001", chuDe: "9.7", kyNang: "ccot",
    hoi: "The excerpt marked a change in U.S. foreign policy from the 1990s mainly in that it",
    luaChon: ["defined a broad campaign against terrorist networks rather than rival states", "returned to isolationism", "renewed containment of the Soviet Union", "ended U.S. involvement in the Middle East"], dung: 0,
    giai: ["Correct. The war on terror targeted non-state networks across many countries.", "It expanded involvement abroad.", "The USSR no longer existed.", "Involvement deepened."] }),
];

export const LUAN_P8P9: DeLuan[] = [
  {
    id: "p8-dbq-1", loai: "DBQ", thoiKy: 8, phut: 60, khoang: "1945–1968",
    de: "Evaluate the extent to which the Cold War shaped the policies of the United States government at home and abroad from 1945 to 1968.",
    taiLieu: ["truman-1947", "eo-9981", "brown-1954", "ike-1961", "tonkin-1964", "cra-1964", "vra-1965"],
    goiY: [
      "Group: foreign policy (Docs 1, 4, 5) and civil rights (Docs 2, 3, 6, 7). For complexity, weigh whether civil rights gains came from Cold War pressure or from the movement itself.",
      "Outside evidence ideas: the Marshall Plan, McCarthyism, Little Rock, the March on Washington, the Great Society.",
    ],
  },
  {
    id: "p8-leq-1", loai: "LEQ", thoiKy: 8, phut: 40, khoang: "1945–1975",
    de: "Evaluate the relative importance of the causes of growing opposition to the Vietnam War in the period from 1964 to 1975.",
    goiY: ["Causation: the draft, casualties, the Tet Offensive and credibility gap, television coverage, and the Pentagon Papers."],
  },
  {
    id: "p9-leq-1", loai: "LEQ", thoiKy: 9, phut: 40, khoang: "1980–2001",
    de: "Evaluate the extent to which the role of the federal government changed in the period from 1980 to 2001.",
    goiY: ["Continuity and change: tax and regulatory cuts, welfare reform and deficits versus the persistence of Social Security, Medicare and a large military."],
  },
];
