import type { VanBan } from "./types";

// Ba đoạn trích đọc hiểu (phạm vi công cộng, đối chiếu nguyên văn với bản lưu trữ ghi kèm,
// giữ chính tả và dấu câu của bản đó) và ba bản nháp học sinh do ACAPG tự viết cho câu hỏi Writing.

export const VAN_BAN: VanBan[] = [
  {
    id: "johnson",
    loai: "reading",
    tieuDe: "Samuel Johnson, letter to the Earl of Chesterfield (1755)",
    gioiThieu:
      "In 1747 Samuel Johnson sought the support of Lord Chesterfield, a famous patron of writers, for his Dictionary of the English Language. Chesterfield gave him little. Shortly before the Dictionary appeared in 1755, Chesterfield published two essays praising it in the magazine The World. Johnson answered with the following letter.",
    doan: [
      "My Lord,",
      "I have been lately informed by the proprietor of ‘The World,’ that two papers, in which my ‘Dictionary’ is recommended to the public, were written by your lordship. To be so distinguished, is an honour, which, being very little accustomed to favours from the great, I know not well how to receive, or in what terms to acknowledge.",
      "When, upon some slight encouragement, I first visited your lordship, I was overpowered like the rest of mankind, by the enchantment of your address, and could not forbear to wish that I might boast myself Le vainqueur du vainqueur de la terre;—that I might obtain that regard for which I saw the world contending; but I found my attendance so little encouraged, that neither pride nor modesty would suffer me to continue it. When I had once addressed your lordship in public, I had exhausted all the art of pleasing which a retired and uncourtly scholar can possess. I had done all that I could; and no man is well pleased to have his all neglected, be it ever so little.",
      "Seven years, my lord, have now past, since I waited in your outward rooms, or was repulsed from your door; during which time I have been pushing on my work through difficulties, of which it is useless to complain, and have brought it, at last, to the verge of publication, without one act of assistance, one word of encouragement, or one smile of favour. Such treatment I did not expect, for I never had a patron before.",
      "The shepherd in Virgil grew at last acquainted with Love, and found him a native of the rocks.",
      "Is not a patron, my lord, one who looks with unconcern on a man struggling for life in the water, and when he has reached ground, encumbers him with help? The notice which you have been pleased to take of my labours, had it been early, had been kind; but it has been delayed till I am indifferent, and cannot enjoy it; till I am solitary, and cannot impart it; till I am known, and do not want it. I hope it is no very cynical asperity not to confess obligations where no benefit has been received, or to be unwilling that the public should consider me as owing that to a patron, which Providence has enabled me to do for myself.",
      "Having carried on my work thus far with so little obligation to any favourer of learning, I shall not be disappointed though I should conclude it, if less be possible, with less; for I have been long wakened from that dream of hope, in which I once boasted myself with so much exultation.",
      "My Lord, your lordship's most humble, most obedient servant,",
      "SAM. JOHNSON.",
    ],
    nguon: { ten: "Luminarium, from Boswell's Life of Johnson", url: "https://www.luminarium.org/eightlit/johnson/chesterfield.htm" },
  },
  {
    id: "thoreau",
    loai: "reading",
    tieuDe: "Henry David Thoreau, “Resistance to Civil Government” (1849)",
    gioiThieu:
      "The following passage opens an essay first delivered as a lecture in Concord, Massachusetts, and published in 1849; it is now known as “Civil Disobedience.” Thoreau had spent a night in jail for refusing to pay a poll tax, in protest against slavery and the war with Mexico.",
    doan: [
      "I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have. Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient. The objections which have been brought against a standing army, and they are many and weighty, and deserve to prevail, may also at last be brought against a standing government. The standing army is only an arm of the standing government. The government itself, which is only the mode which the people have chosen to execute their will, is equally liable to be abused and perverted before the people can act through it. Witness the present Mexican war, the work of comparatively a few individuals using the standing government as their tool; for, in the outset, the people would not have consented to this measure.",
      "This American government,—what is it but a tradition, though a recent one, endeavoring to transmit itself unimpaired to posterity, but each instant losing some of its integrity? It has not the vitality and force of a single living man; for a single man can bend it to his will. It is a sort of wooden gun to the people themselves; and, if ever they should use it in earnest as a real one against each other, it will surely split. But it is not the less necessary for this; for the people must have some complicated machinery or other, and hear its din, to satisfy that idea of government which they have. Governments show thus how successfully men can be imposed on, even impose on themselves, for their own advantage. It is excellent, we must all allow; yet this government never of itself furthered any enterprise, but by the alacrity with which it got out of its way. It does not keep the country free. It does not settle the West. It does not educate. The character inherent in the American people has done all that has been accomplished; and it would have done somewhat more, if the government had not sometimes got in its way. For government is an expedient, by which men would fain succeed in letting one another alone; and, as has been said, when it is most expedient, the governed are most let alone by it.",
    ],
    nguon: { ten: "Project Gutenberg, eBook 71", url: "https://www.gutenberg.org/files/71/71-h/71-h.htm" },
  },
  {
    id: "douglass",
    loai: "reading",
    tieuDe: "Frederick Douglass, “What to the Slave Is the Fourth of July?” (1852)",
    gioiThieu:
      "On July 5, 1852, Frederick Douglass, who had escaped from slavery in 1838, addressed the Ladies’ Anti-Slavery Society of Rochester, New York, at a gathering held to mark Independence Day. The following paragraph comes from the middle of the speech.",
    doan: [
      "What, to the American slave, is your 4th of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless; your denunciations of tyrants, brass fronted impudence; your shouts of liberty and equality, hollow mockery; your prayers and hymns, your sermons and thanksgivings, with all your religious parade, and solemnity, are, to him, mere bombast, fraud, deception, impiety, and hypocrisy—a thin veil to cover up crimes which would disgrace a nation of savages. There is not a nation on the earth guilty of practices, more shocking and bloody, than are the people of these United States, at this very hour.",
    ],
    nguon: { ten: "Teaching American History", url: "https://teachingamericanhistory.org/document/what-to-the-slave-is-the-fourth-of-july/" },
  },
  {
    id: "vuon",
    loai: "writing",
    tieuDe: "Draft: a garden behind the school",
    gioiThieu: "The following is a draft of a letter that a student is writing to the members of the local school board, who will vote on a student council proposal.",
    doan: [
      [
        "Every spring, the empty lot behind our school fills with weeds and broken bottles.",
        "Our student council has proposed turning that lot into a vegetable garden run by students.",
        "The school board should approve the garden, because it would give students a place to learn science by doing it, connect the school to the neighborhood, and cost far less than its critics assume.",
      ],
      [
        "Science classes already study plant growth, soil and the water cycle, but most of that learning happens on paper.",
        "In a garden, students could measure how fast beans grow in different soils and record the results over a whole season.",
        "My cousin attends a school with a garden, and she says it is her favorite place on campus.",
        "Experiments like these turn a textbook diagram into evidence that students gather themselves.",
      ],
      [
        "The garden would also reach beyond the school fence.",
        "Several families on our street already grow herbs and greens in pots on their balconies.",
        "Students could invite these neighbors to share what they know, and the harvest could be donated to the food pantry at the community center.",
      ],
      [
        "Some board members worry about cost.",
        "However, the council has already found volunteers to build raised beds from donated lumber, and a local hardware store has offered seeds and tools.",
        "The largest ongoing expense, water, could be reduced by collecting rain from the gym roof.",
        "For these reasons, the garden is a good idea.",
      ],
    ],
  },
  {
    id: "quoc-ngu",
    loai: "writing",
    tieuDe: "Draft: the alphabet on a Vietnamese street sign",
    gioiThieu: "The following is a draft of an article that a student is writing for an English-language school magazine read mostly by students who know little about Vietnam.",
    doan: [
      [
        "Visitors to Vietnam are often surprised that Vietnamese is written in the Latin alphabet, the same letters used for English and French.",
        "Unlike Chinese characters, which Vietnamese scholars used for centuries, this script, called chữ Quốc ngữ, records the sounds of the spoken language.",
        "Its story shows that a writing system can begin as one group’s tool and become a whole nation’s possession.",
      ],
      [
        "The script was developed in the seventeenth century by European missionaries working with Vietnamese collaborators, who needed a way to write the language for religious teaching.",
        "In 1651, the Jesuit Alexandre de Rhodes published a dictionary of Vietnamese, Portuguese and Latin in Rome that recorded the system.",
        "Marks were added above and below the letters to show the tones of spoken Vietnamese.",
        "For a long time, however, the script was used by only a small community.",
      ],
      [
        "During the colonial period, French authorities promoted the script in schools and government offices, partly to weaken the influence of Chinese learning.",
        "Vietnamese reformers, too, saw that a phonetic alphabet could be learned in months rather than years.",
        "Newspapers and novels in Quốc ngữ multiplied in the early twentieth century.",
        "After independence was declared in 1945, a national literacy campaign used the script to teach a great many adults to read.",
      ],
      [
        "Today, the script is so familiar that few Vietnamese think of it as borrowed.",
        "Its history suggests that ownership of a writing system comes from use, not from origin.",
      ],
    ],
  },
  {
    id: "ghi-chep",
    loai: "writing",
    tieuDe: "Draft: pens in the lecture hall",
    gioiThieu: "The following is a draft of an opinion piece that a student is writing for the school newsletter, which is read by both students and teachers.",
    doan: [
      [
        "In many of our classes, the glow of laptop screens has replaced the scratch of pencils.",
        "Typing notes feels efficient: most students can type faster than they write, and typed notes are easy to search later.",
        "But speed is not the same as learning, and in lectures, students should take notes by hand.",
      ],
      [
        "In a 2014 study published in Psychological Science, the researchers Pam Mueller and Daniel Oppenheimer compared students who took lecture notes on laptops with students who wrote them by hand.",
        "The laptop users wrote more words, and their notes more often copied the lecturer’s sentences word for word.",
        "On questions that asked them to apply ideas rather than recall facts, the students who wrote by hand did better.",
        "The researchers suggested that because writing is slower, students must decide what matters and put it in their own words.",
      ],
      [
        "Laptops also bring distractions.",
        "A message, a game or a video is always one click away.",
        "Even students who stay focused can be distracted by a classmate’s screen.",
      ],
      [
        "Of course, some students need laptops, such as those with disabilities that make handwriting difficult, and teachers should continue to allow them.",
        "For everyone else, picking up a pen is a small change that could make a large difference.",
      ],
    ],
  },
];

export const vanBan = (id: string) => VAN_BAN.find((v) => v.id === id)!;

/** Chia một đoạn thành các dòng khoảng `rong` ký tự, ngắt ở khoảng trắng. Dùng chung cho giao diện và cho việc soạn câu hỏi. */
export function chiaDong(doan: string, rong = 64): string[] {
  const tu = doan.split(" ");
  const dong: string[] = [];
  let cur = "";
  for (const w of tu) {
    if (cur && (cur + " " + w).length > rong) { dong.push(cur); cur = w; }
    else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) dong.push(cur);
  return dong;
}

/** Các dòng của một đoạn trích đọc hiểu, đánh số liên tục; `dau` đánh dấu dòng mở đoạn. */
export function dongCua(v: Extract<VanBan, { loai: "reading" }>) {
  const out: { so: number; van: string; dau: boolean }[] = [];
  for (const d of v.doan) chiaDong(d).forEach((s, i) => out.push({ so: out.length + 1, van: s, dau: i === 0 }));
  return out;
}
