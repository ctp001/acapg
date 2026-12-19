import type { CauTracNghiem, DeLuan, MucGiang } from "./types";

// Period 7 (1890–1945), viết mới theo khung CED.
export const GIANG_P7: MucGiang[] = [
  {
    id: "7-2", chuDe: "7.2–7.5", tieuDe: "Imperialism and the Progressive Era",
    doan: [
      { van: "After the [[Spanish-American War]] (1898), the United States took Puerto Rico, Guam and the Philippines, and fought a long war against Filipino independence fighters. Theodore Roosevelt's corollary to the Monroe Doctrine claimed a right to police the Caribbean, and the Panama Canal opened in 1914." },
      { van: "[[Progressives]] used journalism, expertise and government to fix the problems of industrial society. Muckrakers exposed abuses; reformers won food and drug laws, antitrust suits, the income tax (16th Amendment), direct election of senators (17th) and, in 1920, women's suffrage (19th)." },
    ],
    khaiNiem: [{ ten: "Progressivism", giai: "A reform movement, about 1890–1920, that used government to address corruption, monopoly and social problems." }],
    le: [{ neo: "Spanish-American War", vi: "Năm 1905 Phan Bội Châu khởi xướng phong trào Đông Du, đưa thanh niên sang Nhật học, trong khi Philippines, láng giềng Đông Nam Á, trở thành thuộc địa của Mỹ." }],
  },
  {
    id: "7-6", chuDe: "7.6–7.7", tieuDe: "World War I and Its Aftermath",
    doan: [
      { van: "The United States entered World War I in 1917 after German submarine attacks. Wilson's [[Fourteen Points]] proposed open diplomacy, self-determination and a [[League of Nations]]. The Senate rejected the Treaty of Versailles, and the nation stayed out of the League." },
      { van: "At home, the war brought the Espionage and Sedition Acts, the first Red Scare and the [[Great Migration]] of African Americans to Northern cities." },
    ],
    khaiNiem: [{ ten: "Self-determination", giai: "The principle that peoples should choose their own government; Wilson applied it mainly in Europe." }],
    le: [{ neo: "Fourteen Points", vi: "Năm 1919, Nguyễn Ái Quốc gửi bản Yêu sách của nhân dân An Nam tới Hội nghị Versailles, dựa vào tinh thần tự quyết dân tộc mà Wilson nêu." }],
    nguon: ["wilson-1918"],
  },
  {
    id: "7-9", chuDe: "7.8–7.10", tieuDe: "The 1920s and the Great Depression",
    doan: [
      { van: "The 1920s brought consumer goods, credit buying, radio and film, along with cultural conflict: Prohibition, the revived Klan, immigration quotas and the Harlem Renaissance." },
      { van: "The stock market crash of 1929 exposed weak banks, overproduction and unequal income. By 1933 about a quarter of workers were unemployed. Herbert Hoover relied mostly on voluntary action and limited relief, and lost to Franklin D. Roosevelt in 1932." },
    ],
    khaiNiem: [{ ten: "Harlem Renaissance", giai: "A flowering of African American art, music and literature centered in New York in the 1920s." }],
    le: [{ neo: "Great Depression", vi: "Khủng hoảng kinh tế thế giới cũng đánh mạnh vào Đông Dương; năm 1930 Đảng Cộng sản Việt Nam ra đời và phong trào Xô viết Nghệ Tĩnh bùng lên (1930–1931)." }],
  },
  {
    id: "7-10", chuDe: "7.10", tieuDe: "The New Deal",
    doan: [
      { van: "Roosevelt's [[New Deal]] pursued relief, recovery and reform: bank regulation, public works, farm price supports, the [[Social Security Act]] (1935) and the [[Wagner Act]] (1935) protecting unions. The federal government took on lasting responsibility for the economy and for individual security." },
      { van: "Critics attacked from both sides. The Supreme Court struck down early programs, as in Schechter (1935), and Roosevelt's 1937 plan to enlarge the Court failed. The New Deal coalition of workers, farmers, Black voters and urban immigrants reshaped the Democratic Party." },
    ],
    khaiNiem: [{ ten: "New Deal coalition", giai: "The alliance of groups that kept Democrats in power from the 1930s to the 1960s." }],
    nguon: ["fdr-1933", "schechter-1935", "wagner-1935", "fdr-ssa"],
  },
  {
    id: "7-12", chuDe: "7.11–7.13", tieuDe: "World War II",
    doan: [
      { van: "Roosevelt moved the nation from neutrality toward aid to Britain with the Four Freedoms speech and Lend-Lease (1941). After Pearl Harbor, the United States mobilized its economy for total war. Women and minorities filled defense jobs; [[Executive Order 8802]] banned discrimination in defense industries." },
      { van: "The war also brought [[Japanese American internment]] under Executive Order 9066. Victory in 1945, including the use of atomic bombs on Hiroshima and Nagasaki, left the United States the world's leading power." },
    ],
    khaiNiem: [{ ten: "Internment", giai: "The forced removal and confinement of about 120,000 people of Japanese ancestry, most of them U.S. citizens." }],
    le: [{ neo: "Japanese American internment", vi: "Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, mở đầu bằng câu trích từ Tuyên ngôn 1776 của Hoa Kỳ." }],
    nguon: ["four-freedoms", "eo-8802", "eo-9066"],
  },
];

const q = (c: Omit<CauTracNghiem, "thoiKy">): CauTracNghiem => ({ ...c, thoiKy: 7 });

export const CAU_P7: CauTracNghiem[] = [
  q({ id: "p7-01", nguon: "wilson-1918", chuDe: "7.7", kyNang: "ccot",
    hoi: "The idea in the excerpt was most directly realized after World War II in",
    luaChon: ["the United Nations", "the Monroe Doctrine", "the Neutrality Acts", "the Truman Doctrine"], dung: 0,
    giai: ["Correct. The UN, founded in 1945, revived Wilson's vision with U.S. membership.", "That dates from 1823.", "Those kept the U.S. out of war in the 1930s.", "That pledged aid against communism."] }),
  q({ id: "p7-02", nguon: "wilson-1918", chuDe: "7.7", kyNang: "causation",
    hoi: "The proposal in the excerpt was not adopted by the United States mainly because",
    luaChon: ["the Senate rejected the Treaty of Versailles", "Germany refused to join", "the League was dissolved in 1919", "Wilson withdrew the proposal"], dung: 0,
    giai: ["Correct. Senators feared the League would commit U.S. forces without Congress's consent.", "Germany's stance did not decide U.S. membership.", "The League existed until 1946.", "Wilson fought for it."] }),
  q({ id: "p7-03", nguon: "fdr-1933", chuDe: "7.10", kyNang: "sourcing",
    hoi: "Roosevelt's purpose in the excerpt was most likely to",
    luaChon: ["restore public confidence during a banking panic", "announce American entry into World War II", "defend Hoover's policies", "call for limited government"], dung: 0,
    giai: ["Correct. In March 1933 banks were failing; he sought to calm fear.", "War came in 1941.", "He was replacing Hoover.", "He promised bold action."] }),
  q({ id: "p7-04", nguon: "schechter-1935", chuDe: "7.10", kyNang: "claims",
    hoi: "The Court's statement most directly challenged the New Deal's assumption that",
    luaChon: ["an economic emergency justified expanded federal power", "states should regulate all commerce", "the president needed Congress to declare war", "unions had no right to organize"], dung: 0,
    giai: ["Correct. The Court held that a crisis does not enlarge constitutional limits.", "The case limited federal, not state, power.", "War powers were not at issue.", "The NIRA had protected unions."] }),
  q({ id: "p7-05", nguon: "schechter-1935", chuDe: "7.10", kyNang: "causation",
    hoi: "Decisions like the one in the excerpt most directly led to",
    luaChon: ["Roosevelt's 1937 plan to add justices to the Supreme Court", "the repeal of Social Security", "the end of the Great Depression", "the Neutrality Acts"], dung: 0,
    giai: ["Correct. Frustrated by rulings against the New Deal, he proposed adding up to six justices.", "Social Security survived.", "The Depression lasted until wartime mobilization.", "Those concerned foreign policy."] }),
  q({ id: "p7-06", nguon: "wagner-1935", chuDe: "7.10", kyNang: "causation",
    hoi: "The law in the excerpt most directly contributed to",
    luaChon: ["rapid growth in union membership in the late 1930s", "the decline of organized labor", "the end of collective bargaining", "the Taft-Hartley Act's passage in 1935"], dung: 0,
    giai: ["Correct. Federal protection helped unions such as the CIO grow rapidly.", "Membership rose.", "It guaranteed collective bargaining.", "Taft-Hartley (1947) limited unions later."] }),
  q({ id: "p7-07", nguon: "fdr-ssa", chuDe: "7.10", kyNang: "ccot",
    hoi: "Compared with government policy in the 1920s, the law Roosevelt describes represented",
    luaChon: ["a new federal responsibility for individual economic security", "a continuation of laissez-faire", "a return to the gold standard", "a reduction in federal programs"], dung: 0,
    giai: ["Correct. Old-age and unemployment insurance made security a federal concern.", "It broke with laissez-faire.", "Monetary policy is unrelated.", "It expanded federal programs."] }),
  q({ id: "p7-08", nguon: "four-freedoms", chuDe: "7.11", kyNang: "context",
    hoi: "Roosevelt delivered the excerpt in the context of",
    luaChon: ["debate over aiding Britain before U.S. entry into World War II", "the end of World War I", "the start of the Cold War", "the attack on Pearl Harbor"], dung: 0,
    giai: ["Correct. In January 1941 he was building support for Lend-Lease.", "That ended in 1918.", "That began after 1945.", "Pearl Harbor came in December 1941."] }),
  q({ id: "p7-09", nguon: "eo-8802", chuDe: "7.12", kyNang: "causation",
    hoi: "The order in the excerpt was issued most directly in response to",
    luaChon: ["A. Philip Randolph's threatened march on Washington", "the Supreme Court's ruling in Brown v. Board", "the Montgomery Bus Boycott", "the attack on Pearl Harbor"], dung: 0,
    giai: ["Correct. Roosevelt issued it to head off the planned march.", "Brown came in 1954.", "The boycott began in 1955.", "The order came six months before Pearl Harbor."] }),
  q({ id: "p7-10", nguon: "eo-9066", chuDe: "7.12", kyNang: "comparison",
    hoi: "The policy in the excerpt contrasted most sharply with the ideals in",
    luaChon: ["Roosevelt's Four Freedoms speech", "the Chinese Exclusion Act", "the Sedition Act of 1798", "the Dawes Act"], dung: 0,
    giai: ["Correct. Mass removal by ancestry contradicted the freedoms Roosevelt proclaimed.", "Exclusion also targeted Asians, so it is similar, not contrasting.", "That act also curbed liberty in wartime.", "That act also restricted a minority group."] }),
];

export const LUAN_P7: DeLuan[] = [
  {
    id: "p7-dbq-1", loai: "DBQ", thoiKy: 7, phut: 60, khoang: "1933–1942",
    de: "Evaluate the extent to which the New Deal and wartime mobilization changed the role of the federal government in American life from 1933 to 1942.",
    taiLieu: ["fdr-1933", "schechter-1935", "wagner-1935", "fdr-ssa", "four-freedoms", "eo-8802", "eo-9066"],
    goiY: [
      "Group: economic security (Docs 1, 3, 4), limits on federal power (Doc 2), new rights at home and abroad (Docs 5, 6), and wartime power over civil liberties (Doc 7).",
      "Outside evidence ideas: the court-packing plan, the TVA, the CCC, Lend-Lease, the Bracero Program.",
    ],
  },
  {
    id: "p7-leq-1", loai: "LEQ", thoiKy: 7, phut: 40, khoang: "1890–1920",
    de: "Evaluate the extent to which the Progressive movement changed the role of government in the period from 1890 to 1920.",
    goiY: ["Continuity and change: antitrust, consumer protection, constitutional amendments, and the limits of Progressive reform on race."],
  },
];
