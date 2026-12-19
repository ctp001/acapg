import type { DeLuan } from "./types";

// Đề luận do ACAPG soạn theo ba dạng câu hỏi tự luận của AP Lang. Văn bản và nguồn trích là văn bản
// phạm vi công cộng (trước 1929, hoặc văn bản của chính quyền liên bang Hoa Kỳ), đã đối chiếu nguyên văn.

export const LUAN: DeLuan[] = [
  {
    id: "lang-q1-nhan-roi",
    loai: "Q1",
    tieuDe: "The value of idle time",
    phut: 55,
    de: [
      "For centuries, writers have argued over idleness. Some treat every unused hour as a loss; others treat time left free as the condition for thinking, noticing and living well.",
      "Carefully read the following six sources. Then write an essay that synthesizes material from at least three of the sources and develops your position on the value of idle time.",
      "Your argument should be the focus of your essay. Use the sources to develop your argument and explain the reasoning for it. Avoid merely summarizing the sources. Indicate clearly which sources you are drawing from, whether through direct quotation, paraphrase or summary. You may cite the sources as Source A, Source B and so on, or by using the description in parentheses.",
    ],
    nguon: [
      {
        nhan: "A", tacGia: "Benjamin Franklin", tieuDe: "Advice to a Young Tradesman, Written by an Old One", nam: "1748",
        gioiThieu: "Franklin, a printer and businessman, wrote this short guide to getting ahead for a young man starting in trade.",
        trich: "Remember that Time is Money. He that can earn Ten Shillings a Day by his Labour, and goes abroad, or sits idle one half of that Day, tho’ he spends but Sixpence during his Diversion or Idleness, ought not to reckon That the only Expence; he has really spent or rather thrown away Five Shillings besides.",
        luuTru: { ten: "Founders Online, National Archives", url: "https://founders.archives.gov/documents/Franklin/01-03-02-0130" },
      },
      {
        nhan: "B", tacGia: "Robert Louis Stevenson", tieuDe: "An Apology for Idlers", nam: "1877",
        gioiThieu: "In this essay, collected in Virginibus Puerisque, the Scottish novelist defends a kind of idleness against the busy habits of his age.",
        trich: "Idleness so called, which does not consist in doing nothing, but in doing a great deal not recognised in the dogmatic formularies of the ruling class, has as good a right to state its position as industry itself. … Extreme busyness, whether at school or college, kirk or market, is a symptom of deficient vitality; and a faculty for idleness implies a catholic appetite and a strong sense of personal identity.",
        luuTru: { ten: "Project Gutenberg, eBook 386", url: "https://www.gutenberg.org/files/386/386-h/386-h.htm" },
      },
      {
        nhan: "C", tieuDe: "Life Without Principle", tacGia: "Henry David Thoreau", nam: "1863",
        gioiThieu: "Thoreau developed this essay from a lecture he gave in the 1850s on how Americans earn their living.",
        trich: "If a man walk in the woods for love of them half of each day, he is in danger of being regarded as a loafer; but if he spends his whole day as a speculator, shearing off those woods and making earth bald before her time, he is esteemed an industrious and enterprising citizen. As if a town had no interest in its forests but to cut them down! … Do not hire a man who does your work for money, but him who does it for love of it.",
        luuTru: { ten: "American Literature", url: "https://americanliterature.com/author/henry-david-thoreau/essay/life-without-principle" },
      },
      {
        nhan: "D", tacGia: "Jerome K. Jerome", tieuDe: "On Being Idle", nam: "1886",
        gioiThieu: "A comic essay from Idle Thoughts of an Idle Fellow by the English humorist.",
        trich: "It is impossible to enjoy idling thoroughly unless one has plenty of work to do. There is no fun in doing nothing when you have nothing to do. Wasting time is merely an occupation then, and a most exhausting one. Idleness, like kisses, to be sweet must be stolen.",
        luuTru: { ten: "Project Gutenberg, eBook 849", url: "https://www.gutenberg.org/files/849/849-h/849-h.htm" },
      },
      {
        nhan: "E", tacGia: "Theodore Roosevelt", tieuDe: "The Strenuous Life", nam: "1899",
        gioiThieu: "A speech by Roosevelt, then governor of New York, to the Hamilton Club in Chicago.",
        trich: "I wish to preach, not the doctrine of ignoble ease, but the doctrine of the strenuous life, the life of toil and effort, of labor and strife; to preach that highest form of success which comes, not to the man who desires mere easy peace, but to the man who does not shrink from danger, from hardship, or from bitter toil, and who out of these wins the splendid ultimate triumph.",
        luuTru: { ten: "Voices of Democracy, University of Maryland", url: "https://voicesofdemocracy.umd.edu/?p=927" },
      },
      {
        nhan: "F", tacGia: "Paul Lafargue", tieuDe: "The Right to Be Lazy", nam: "1883",
        gioiThieu: "A pamphlet by a French socialist writer, here in the English translation by Charles Kerr.",
        trich: "A strange delusion possesses the working classes of the nations where capitalist civilization holds its sway. This delusion drags in its train the individual and social woes which for two centuries have tortured sad humanity. This delusion is the love of work, the furious passion for work, pushed even to the exhaustion of the vital force of the individual and his progeny.",
        luuTru: { ten: "Marxists Internet Archive", url: "https://www.marxists.org/archive/lafargue/1883/lazy/ch01.htm" },
      },
    ],
  },
  {
    id: "lang-q2-kennedy",
    loai: "Q2",
    tieuDe: "John F. Kennedy, Inaugural Address",
    phut: 40,
    de: [
      "On January 20, 1961, John F. Kennedy was sworn in as president of the United States. At forty-three, he was the youngest person ever elected to the office, and he spoke at a tense moment of the Cold War between the United States and the Soviet Union. The passage below is excerpted from his inaugural address.",
      "Read the passage carefully. Write an essay that analyzes the rhetorical choices Kennedy makes to convey his message about the responsibilities his generation must accept.",
      "In your response you should: respond to the prompt with a thesis that analyzes the writer's rhetorical choices; select and use evidence to support your line of reasoning; explain how the evidence supports your line of reasoning; and demonstrate an understanding of the rhetorical situation.",
    ],
    vanBan: {
      gioiThieu: "Excerpts, in the order in which they appear in the address. Spaced dots mark omitted passages.",
      doan: [
        "[W]e observe today not a victory of party, but a celebration of freedom--symbolizing an end, as well as a beginning--signifying renewal, as well as change.",
        "The world is very different now. For man holds in his mortal hands the power to abolish all forms of human poverty and all forms of human life. And yet the same revolutionary beliefs for which our forebears fought are still at issue around the globe--the belief that the rights of man come not from the generosity of the state, but from the hand of God.",
        "We dare not forget today that we are the heirs of that first revolution. Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans--born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage--and unwilling to witness or permit the slow undoing of those human rights to which this Nation has always been committed, and to which we are committed today at home and around the world.",
        "Let every nation know, whether it wishes us well or ill, that we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe, in order to assure the survival and the success of liberty.",
        "This much we pledge--and more.",
        ". . .",
        "To those peoples in the huts and villages across the globe struggling to break the bonds of mass misery, we pledge our best efforts to help them help themselves, for whatever period is required--not because the Communists may be doing it, not because we seek their votes, but because it is right. If a free society cannot help the many who are poor, it cannot save the few who are rich.",
        ". . .",
        "So let us begin anew--remembering on both sides that civility is not a sign of weakness, and sincerity is always subject to proof. Let us never negotiate out of fear. But let us never fear to negotiate.",
        "Let both sides explore what problems unite us instead of belaboring those problems which divide us.",
        ". . .",
        "All this will not be finished in the first 100 days. Nor will it be finished in the first 1,000 days, nor in the life of this Administration, nor even perhaps in our lifetime on this planet. But let us begin.",
        "In your hands, my fellow citizens, more than in mine, will rest the final success or failure of our course.",
        ". . .",
        "Now the trumpet summons us again--not as a call to bear arms, though arms we need; not as a call to battle, though embattled we are--but a call to bear the burden of a long twilight struggle, year in and year out, \"rejoicing in hope, patient in tribulation\"--a struggle against the common enemies of man: tyranny, poverty, disease, and war itself.",
        ". . .",
        "And so, my fellow Americans: ask not what your country can do for you--ask what you can do for your country.",
        "My fellow citizens of the world: ask not what America will do for you, but what together we can do for the freedom of man.",
      ],
      luuTru: { ten: "The Avalon Project, Yale Law School", url: "https://avalon.law.yale.edu/20th_century/kennedy.asp" },
    },
  },
  {
    id: "lang-q3-tinh-yeu",
    loai: "Q3",
    tieuDe: "Work done for love, or for money",
    phut: 40,
    de: [
      "In his essay \"Life Without Principle\" (1863), Henry David Thoreau advised: \"Do not hire a man who does your work for money, but him who does it for love of it.\"",
      "Write an essay that argues your position on the extent to which Thoreau's claim about motivation and work is valid.",
      "In your response you should: respond to the prompt with a thesis that presents a defensible position; provide evidence to support your line of reasoning; explain how the evidence supports your line of reasoning; and use appropriate grammar and punctuation in communicating your argument.",
    ],
  },
  {
    id: "lang-q3-le-do",
    loai: "Q3",
    tieuDe: "Civility in disagreement",
    phut: 40,
    de: [
      "In his inaugural address of 1961, John F. Kennedy urged both sides of the Cold War to remember \"that civility is not a sign of weakness, and sincerity is always subject to proof.\"",
      "Write an essay that argues your position on the value of civility when people disagree deeply.",
      "In your response you should: respond to the prompt with a thesis that presents a defensible position; provide evidence to support your line of reasoning; explain how the evidence supports your line of reasoning; and use appropriate grammar and punctuation in communicating your argument.",
    ],
  },
  {
    id: "lang-q3-kho-khan",
    loai: "Q3",
    tieuDe: "The worth of difficulty",
    phut: 40,
    de: [
      "Many of the tools people use every day promise to remove effort: answers in seconds, meals at the door, routes that need no map. Some welcome each new convenience; others worry that a life with too little difficulty loses something important.",
      "Write an essay that argues your position on whether some difficulty is necessary for an achievement to be meaningful.",
      "In your response you should: respond to the prompt with a thesis that presents a defensible position; provide evidence to support your line of reasoning; explain how the evidence supports your line of reasoning; and use appropriate grammar and punctuation in communicating your argument.",
    ],
  },
];

export const deLuan = (id: string) => LUAN.find((d) => d.id === id);
