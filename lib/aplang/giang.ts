import type { MucGiang } from "./types";

// Bài giảng 9 Unit. Thân bài bằng tiếng Anh như bài thi; thẻ lề "Liên hệ nghị luận Việt" bằng tiếng Việt.
// Câu trích mẫu chỉ lấy từ văn bản phạm vi công cộng đã đối chiếu (xem van-ban.ts và luan.ts).

/** Thuật ngữ tu từ được tự động gạch son trong bài giảng, kèm định nghĩa ngắn hiện khi rê chuột. */
export const THUAT_NGU: Record<string, string> = {
  exigence: "The problem, event or need that prompts a writer to write now.",
  audience: "The particular readers or listeners a writer is trying to reach, with their values and beliefs.",
  purpose: "What the writer wants the audience to understand, feel or do.",
  claim: "A statement that can be argued, which the writer supports with evidence and reasoning.",
  thesis: "The main claim of a whole argument, which an essay defends.",
  evidence: "Facts, examples, details, data or testimony offered to support a claim.",
  commentary: "Explanation of how evidence supports a claim: the reasoning a reader cannot see on their own.",
  "line of reasoning": "The order of claims and evidence that leads a reader from the thesis to its conclusion.",
  synthesis: "Combining several sources so they speak to one another in support of your own argument.",
  anaphora: "Repeating the same word or phrase at the start of successive clauses or sentences.",
  parallelism: "Using the same grammatical structure for related ideas.",
  antithesis: "Setting opposed ideas side by side in parallel form.",
  juxtaposition: "Placing two ideas, images or details next to each other so the contrast makes a point.",
  chiasmus: "Repeating ideas in reverse order (A B, B A), often with the same words reversed.",
  tricolon: "A series of three parallel words, phrases or clauses.",
  asyndeton: "Leaving out conjunctions in a list, which speeds it up and makes it feel unfinished.",
  "rhetorical question": "A question asked for effect, whose answer the writer expects the audience to supply.",
  allusion: "A brief reference to a well-known text, person or event that the audience is expected to recognize.",
  analogy: "An extended comparison that explains or argues by showing how one thing is like another.",
  diction: "Word choice, especially for its connotations and level of formality.",
  connotation: "The feelings and associations a word carries beyond its dictionary meaning.",
  syntax: "The arrangement of words, phrases and clauses in sentences.",
  tone: "The writer's attitude toward the subject or audience, shown through diction, detail and syntax.",
  irony: "Saying one thing while meaning another, or a gap between what is expected and what happens.",
  concession: "Acknowledging that part of an opposing view is true or reasonable.",
  rebuttal: "Answering an opposing view by showing why it is wrong or incomplete.",
  qualify: "To limit a claim so it states exactly what the evidence supports.",
  sophistication: "On the AP rubric, a complex understanding of the rhetorical situation or a nuanced argument, shown throughout the essay.",
};

export const GIANG: Record<number, MucGiang[]> = {
  1: [
    {
      id: "1-1", tieuDe: "Exigence, purpose and audience",
      doan: [
        "Every piece of rhetoric begins with a [[rhetorical situation]]: a writer, an audience, a purpose, a context and an exigence. The exigence is the spark, the reason this text had to exist at this moment. A eulogy's exigence is a death; a letter to the school board's might be a vote next month.",
        "On the exam, the first sentence of a rhetorical analysis should name these elements, because every choice you analyze later is a choice made for this audience and purpose. Ask: what does the speaker know about the listeners, what do they already believe, and what must change?",
        "Frederick Douglass, asked to speak at an Independence Day gathering in 1852, opened his most famous paragraph with a question aimed straight at his audience's celebration.",
      ],
      trich: { van: "What, to the American slave, is your 4th of July?", nguon: "Frederick Douglass, 1852", nhan: [{ cum: "your 4th of July", thuat: "audience" }, { cum: "What, to the American slave", thuat: "rhetorical question" }] },
      khaiNiem: [
        { ten: "Rhetorical situation", giai: "Writer, audience, purpose, context and exigence, taken together." },
        { ten: "Exigence", giai: "The problem or occasion that makes the text necessary now." },
        { ten: "Purpose", giai: "The change in understanding, feeling or action the writer seeks." },
        { ten: "Audience", giai: "The specific readers or listeners, with their beliefs and needs." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "Douglass turns the occasion itself into his exigence. The audience came to celebrate liberty; he makes them see it from the position of those denied it. \"Your\" draws the line between speaker and celebration." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Hịch tướng sĩ (Trần Quốc Tuấn, khoảng năm 1284) có hoàn cảnh cấp bách rất rõ: quân Nguyên sắp tràn sang lần thứ hai. Người nghe là tướng sĩ dưới quyền; mục đích là khích lệ họ học binh thư, luyện quân. Khi phân tích bài AP, hãy gọi tên đủ năm yếu tố như ta vẫn nêu \"hoàn cảnh ra đời\" của một bài hịch." },
      ],
    },
    {
      id: "1-2", tieuDe: "Claims and evidence: the unit of argument",
      doan: [
        "An argument is built from [[claims]] supported by evidence and connected by reasoning. A claim must be arguable: \"The war began in 1846\" is a fact; \"the war was the work of a few individuals\" is a claim, because someone could deny it.",
        "Notice how quickly a skilled writer moves from claim to evidence. In \"Resistance to Civil Government,\" Thoreau claims that government is \"liable to be abused and perverted\" and then, with a single word, points to proof his audience is living through.",
      ],
      trich: { van: "Witness the present Mexican war, the work of comparatively a few individuals using the standing government as their tool", nguon: "Henry David Thoreau, 1849", nhan: [{ cum: "Witness the present Mexican war", thuat: "evidence" }, { cum: "the work of comparatively a few individuals", thuat: "claim" }] },
      khaiNiem: [
        { ten: "Claim", giai: "An arguable statement the writer defends." },
        { ten: "Evidence", giai: "Facts, examples, details or testimony offered in support." },
        { ten: "Reasoning", giai: "The explanation of why the evidence supports the claim." },
        { ten: "Defensible", giai: "Able to be supported with evidence, yet open to disagreement." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "Multiple-choice questions often ask what a detail \"serves as.\" Locate the claim it supports first; the answer is almost always \"evidence that…\" plus that claim." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Luận điểm, luận cứ, lập luận trong Ngữ văn tương ứng khá sát với claim, evidence và reasoning. Khác biệt: bài AP chấm nặng phần reasoning (commentary), tức là giải thích vì sao dẫn chứng chứng minh được luận điểm, chứ không chỉ đặt dẫn chứng cạnh luận điểm." },
      ],
    },
  ],
  2: [
    {
      id: "2-1", tieuDe: "Choosing evidence for an audience",
      doan: [
        "The best evidence is not the most impressive evidence in general; it is the evidence this [[audience]] will find most credible. A scientist persuades other scientists with data, a parent with an anecdote about a child, a nation with its own founding documents.",
        "Samuel Johnson, writing to the patron who had ignored him, chose evidence Chesterfield could not deny because Chesterfield had been there: the waiting rooms, the closed door, the seven years.",
      ],
      trich: { van: "Seven years, my lord, have now past, since I waited in your outward rooms, or was repulsed from your door", nguon: "Samuel Johnson, 1755", nhan: [{ cum: "Seven years", thuat: "evidence" }, { cum: "waited in your outward rooms", thuat: "diction" }] },
      khaiNiem: [
        { ten: "Credibility", giai: "How far an audience trusts the writer and the evidence." },
        { ten: "Shared values", giai: "Beliefs the audience already holds, which a writer can build on." },
        { ten: "Anecdote", giai: "A brief story used as evidence; vivid but limited." },
        { ten: "Testimony", giai: "Evidence from someone with knowledge or authority." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "Concrete, shared memories are hard to argue with. Johnson does not complain in general; he names places Chesterfield knows." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Tuyên ngôn Độc lập (2/9/1945) mở đầu bằng lời trích Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Pháp (năm 1791, theo văn bản). Chọn dẫn chứng từ chính văn kiện của các nước mà bản tuyên ngôn hướng tới là chọn bằng chứng người nghe khó bác bỏ nhất." },
      ],
    },
    {
      id: "2-2", tieuDe: "Thesis and the line of reasoning",
      doan: [
        "A [[line of reasoning]] is the path from thesis to conclusion: claims in an order that makes each one easier to accept than it would be alone. Often the path starts from something the audience already believes.",
        "Thoreau starts with a motto his listeners know and accept, then carries it one step further. The audience has agreed to the first step before it sees where the second leads.",
      ],
      trich: { van: "Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;”", nguon: "Henry David Thoreau, 1849", nhan: [{ cum: "Carried out, it finally amounts to this", thuat: "line of reasoning" }, { cum: "which also I believe", thuat: "claim" }] },
      khaiNiem: [
        { ten: "Thesis", giai: "The essay's central, defensible claim." },
        { ten: "Line of reasoning", giai: "The ordered sequence of claims that supports the thesis." },
        { ten: "Premise", giai: "A starting assumption the argument builds on." },
        { ten: "Topic sentence", giai: "The claim that opens a body paragraph and links it to the thesis." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "In Q2, trace the order: what does the writer do first, then next, then last, and why in that order? Topic sentences built on \"begins by… then shifts to… concludes by…\" show the line of reasoning." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Bình Ngô đại cáo (Nguyễn Trãi, 1428) đi theo một mạch rất chặt: nêu luận đề chính nghĩa, tố cáo tội ác giặc, kể lại cuộc khởi nghĩa, rồi tuyên bố hòa bình. Mỗi phần chuẩn bị cho phần sau, đúng tinh thần line of reasoning." },
      ],
    },
  ],
  3: [
    {
      id: "3-1", tieuDe: "Commentary: from summary to analysis",
      doan: [
        "Most essays that stall at 2 points in Row B do so for one reason: they summarize. Summary tells the reader what the text says. [[Commentary]] explains how a choice works on the audience and why it serves the writer's purpose.",
        "Compare two sentences about the same line. Summary: \"Johnson says he did not get any help for seven years.\" Commentary: \"By shrinking the missing help from an act to a word to a smile, Johnson shows Chesterfield that he withheld even the cheapest kindness, so the late praise reads as an insult rather than a gift.\"",
      ],
      trich: { van: "without one act of assistance, one word of encouragement, or one smile of favour", nguon: "Samuel Johnson, 1755", nhan: [{ cum: "one act of assistance, one word of encouragement, or one smile of favour", thuat: "tricolon" }] },
      khaiNiem: [
        { ten: "Summary", giai: "Restating what a text says. Earns little on the AP rubric." },
        { ten: "Commentary", giai: "Explaining how and why evidence supports the claim." },
        { ten: "Effect", giai: "What a choice makes the audience think, feel or do." },
        { ten: "Choice verb", giai: "A precise verb for what the writer does: contrasts, details, concedes, mocks." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "Replace \"uses\" with a choice verb (contrasts, details, exposes) and follow it with \"in order to\" plus the effect on the audience. That single habit turns summary into commentary." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Bài văn nghị luận văn học ở trường mình hay \"phân tích\" bằng cách diễn xuôi lại câu thơ. Với AP, diễn xuôi là summary và không lên điểm. Mỗi lần trích, phải trả lời: lựa chọn này tác động gì lên người nghe, và vì sao tác giả cần tác động đó?" },
      ],
    },
    {
      id: "3-2", tieuDe: "Synthesis: putting sources in conversation",
      doan: [
        "In Question 1 you receive six or seven sources and must use at least three. [[Synthesis]] does not mean summarizing them one by one. It means your claim leads, and sources agree, disagree or complicate one another in support of it.",
        "Two sources on idle time make the point. Franklin's advice treats every idle hour as money lost; Stevenson treats a talent for idleness as a sign of a full life. Your essay decides where you stand between them and uses each to sharpen your position.",
      ],
      trich: { van: "Extreme busyness, whether at school or college, kirk or market, is a symptom of deficient vitality", nguon: "Robert Louis Stevenson, 1877", nhan: [{ cum: "Extreme busyness", thuat: "juxtaposition" }, { cum: "a symptom of deficient vitality", thuat: "diction" }] },
      khaiNiem: [
        { ten: "Synthesis", giai: "Combining sources to support your own argument." },
        { ten: "Citation", giai: "Naming the source, e.g. (Source B) or (Stevenson)." },
        { ten: "Counter-source", giai: "A source that challenges your position, answered in your essay." },
        { ten: "Source conversation", giai: "Showing how sources respond to one another." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "Stevenson inverts a value: busyness, usually praised, becomes a symptom, a word from medicine. The paradox forces the reader to defend an assumption they never examined." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Thao tác so sánh trong nghị luận Việt thường đặt hai ý kiến cạnh nhau rồi nhận xét. Synthesis đòi thêm một bước: người viết phải có lập trường riêng, và mỗi nguồn được dùng để đẩy lập trường đó đi xa hơn." },
      ],
    },
  ],
  4: [
    {
      id: "4-1", tieuDe: "Openings that create a need",
      doan: [
        "An introduction has two jobs: to make the reader need the argument, and to tell them where it is going. Writers create that need with a question, a scene, a surprising fact, or, in Johnson's case, a courtesy so exaggerated that the reader waits for it to crack.",
        "Johnson's opening thanks Chesterfield for the \"honour\" of his praise. Only the rest of the letter reveals that this courtesy is [[irony]], and that the opening is the trap the letter springs.",
      ],
      trich: { van: "To be so distinguished, is an honour, which, being very little accustomed to favours from the great, I know not well how to receive", nguon: "Samuel Johnson, 1755", nhan: [{ cum: "To be so distinguished, is an honour", thuat: "irony" }, { cum: "favours from the great", thuat: "diction" }] },
      khaiNiem: [
        { ten: "Hook", giai: "An opening that makes the reader want to continue." },
        { ten: "Context", giai: "Background the audience needs to follow the argument." },
        { ten: "Thesis placement", giai: "Usually at the end of the introduction on the AP exam." },
        { ten: "Preview", giai: "A thesis that names the reasons in the order they will come." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "Keep the essay introduction short: one or two sentences of context, then the thesis. Readers score the thesis, not the warm-up." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Mở bài trực tiếp và gián tiếp đều dùng được, nhưng trong 40 phút thi AP, mở bài gián tiếp dài là tốn thời gian. Hãy coi mở bài như phần \"nêu vấn đề\" ngắn gọn và đặt luận đề ở câu cuối." },
      ],
    },
    {
      id: "4-2", tieuDe: "Defensible theses and real conclusions",
      doan: [
        "A [[thesis]] earns Row A when it takes a position someone could reasonably dispute and responds to the exact task. \"Kennedy uses many rhetorical devices\" fails: it is not arguable and names no purpose. \"Kennedy casts the Cold War as a test of his generation's character so that sacrifice feels like an inheritance rather than a burden\" succeeds.",
        "A conclusion should not merely repeat the thesis. It can widen the frame (why does this matter beyond the essay?) or press the implication (what follows if the argument is right?).",
      ],
      khaiNiem: [
        { ten: "Defensible thesis", giai: "A position that evidence can support and a reader could dispute." },
        { ten: "Restatement", giai: "Repeating the prompt; earns no point on its own." },
        { ten: "Implication", giai: "What follows if the argument is accepted." },
        { ten: "Scope", giai: "How much a claim covers; narrower is often stronger." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "For Q2, a thesis must analyze choices in relation to the writer's purpose. Name the purpose; the devices can come in the body." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Kết bài kiểu \"tóm lại… bài học cho bản thân\" quen thuộc ở trường mình. AP không trừ điểm, nhưng cũng không cộng. Một kết bài AP tốt mở vấn đề ra bối cảnh rộng hơn, đó là một đường dẫn tới điểm Sophistication." },
      ],
    },
  ],
  5: [
    {
      id: "5-1", tieuDe: "Transitions and the order of ideas",
      doan: [
        "Transitions are small words with large jobs. \"However\" promises a turn, \"also\" promises another reason, \"therefore\" promises a result. Writing questions on the exam test whether you can tell which relationship a sentence actually has to the one before it.",
        "Skilled writers sometimes let punctuation do the work. Thoreau grants a point, then reverses it with a semicolon and one word.",
      ],
      trich: { van: "It is excellent, we must all allow; yet this government never of itself furthered any enterprise", nguon: "Henry David Thoreau, 1849", nhan: [{ cum: "It is excellent, we must all allow", thuat: "concession" }, { cum: "yet", thuat: "syntax" }] },
      khaiNiem: [
        { ten: "Transition", giai: "A word or phrase that signals the relationship between ideas." },
        { ten: "Contrast", giai: "however, yet, but, instead, on the other hand." },
        { ten: "Addition", giai: "also, moreover, in addition, similarly." },
        { ten: "Cause and result", giai: "because, therefore, as a result, so." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "For a transition question, read the two sentences without the blank and name their relationship in your own words before looking at the choices." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Ngữ văn 9 dạy liên kết câu và đoạn bằng phép lặp, phép đồng nghĩa và trái nghĩa, phép thế, phép nối. Câu hỏi Writing của AP kiểm tra đúng phép nối: từ nối nào thể hiện đúng quan hệ giữa hai câu." },
      ],
    },
    {
      id: "5-2", tieuDe: "Comparison and analogy as reasoning",
      doan: [
        "An [[analogy]] carries an audience from something it already understands to something it does not. It is reasoning, not decoration, so it can be strong or weak. A strong analogy matches the case at the point that matters.",
        "Johnson defines a patron with an analogy his reader cannot escape: a man who watches another drown and offers help on the shore.",
      ],
      trich: { van: "Is not a patron, my lord, one who looks with unconcern on a man struggling for life in the water, and when he has reached ground, encumbers him with help?", nguon: "Samuel Johnson, 1755", nhan: [{ cum: "a man struggling for life in the water", thuat: "analogy" }, { cum: "encumbers him with help", thuat: "irony" }, { cum: "Is not a patron, my lord", thuat: "rhetorical question" }] },
      khaiNiem: [
        { ten: "Analogy", giai: "An extended comparison used to explain or argue." },
        { ten: "Comparison", giai: "Showing similarities between two things." },
        { ten: "Contrast", giai: "Showing differences to sharpen a point." },
        { ten: "Point of comparison", giai: "The feature the analogy depends on." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "\"Encumbers him with help\" is a paradox: help that burdens. It names exactly what late praise does to a writer who no longer needs it." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Thao tác so sánh trong nghị luận Việt thường dùng để làm sáng tỏ. Trong AP, khi phân tích một phép so sánh, hãy chỉ ra điểm tương đồng then chốt và nói nó buộc người nghe chấp nhận điều gì." },
      ],
    },
  ],
  6: [
    {
      id: "6-1", tieuDe: "Diction and connotation",
      doan: [
        "[[Tone]] is not a mood floating over a text; it is built from diction, detail and syntax. Two words with the same meaning can carry opposite feelings: \"liberty\" and \"license\" both mean freedom, but one is a right and the other an abuse.",
        "Douglass builds his tone pair by pair, renaming each thing the nation celebrates with a word that condemns it.",
      ],
      trich: { van: "your boasted liberty, an unholy license; your national greatness, swelling vanity", nguon: "Frederick Douglass, 1852", nhan: [{ cum: "boasted", thuat: "connotation" }, { cum: "an unholy license", thuat: "diction" }, { cum: "your national greatness, swelling vanity", thuat: "parallelism" }] },
      khaiNiem: [
        { ten: "Diction", giai: "Word choice, judged for connotation and formality." },
        { ten: "Connotation", giai: "The associations a word carries." },
        { ten: "Detail", giai: "What the writer chooses to include, and leave out." },
        { ten: "Tone words", giai: "Precise adjectives: sardonic, indignant, wry, reverent, urgent." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "Avoid \"positive\" and \"negative\" as tone words. Name the attitude precisely (indignant, ironic, resolute) and point to the words that create it." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "\"Giọng điệu\" trong phê bình văn học Việt Nam chính là tone. Ta quen nói giọng văn hào sảng của Bình Ngô đại cáo; với AP, hãy chỉ ra từ ngữ, chi tiết và cấu trúc câu nào tạo nên giọng ấy." },
      ],
    },
    {
      id: "6-2", tieuDe: "Shifts in tone and perspective",
      doan: [
        "Tone often shifts, and the shift usually marks a turn in the argument. Watch for contrast words (but, yet, however), a dash or colon, a new paragraph, a sudden change in sentence length, or a sharp change in diction.",
        "Johnson's letter shifts from the polished compliments of its opening to the bare statement of neglect, and the reader feels the courtesy fall away.",
      ],
      trich: { van: "Such treatment I did not expect, for I never had a patron before.", nguon: "Samuel Johnson, 1755", nhan: [{ cum: "Such treatment I did not expect", thuat: "tone" }, { cum: "I never had a patron before", thuat: "irony" }] },
      khaiNiem: [
        { ten: "Shift", giai: "A change in tone, perspective or direction." },
        { ten: "Perspective", giai: "The position from which a writer sees the subject." },
        { ten: "Bias", giai: "A perspective that leads a writer to include or omit details unfairly." },
        { ten: "Omission", giai: "What a writer leaves out, which can be as telling as what is included." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "\"I never had a patron before\" sounds innocent but is barbed: Johnson implies he still has not had one." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Hịch tướng sĩ đổi giọng liên tục: lúc tâm tình, kể ơn nghĩa chủ tướng với tướng sĩ; lúc nghiêm khắc, trách họ ham chơi. Mỗi lần đổi giọng là một bước lập luận mới. Khi viết Q2, hãy gọi tên chỗ chuyển giọng và nói vì sao tác giả cần chuyển." },
      ],
    },
  ],
  7: [
    {
      id: "7-1", tieuDe: "Qualifying a claim",
      doan: [
        "To [[qualify]] a claim is to say exactly how far it goes. Qualified claims are harder to refute and more honest about the evidence. Words like most, often, usually, sometimes, in many cases are precision tools, not hedging.",
        "Thoreau qualifies even his attack on government, and the qualification makes the attack more persuasive.",
      ],
      trich: { van: "Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", nguon: "Henry David Thoreau, 1849", nhan: [{ cum: "most governments are usually", thuat: "qualify" }, { cum: "all governments are sometimes", thuat: "parallelism" }] },
      khaiNiem: [
        { ten: "Qualifier", giai: "A word that limits a claim: most, often, likely." },
        { ten: "Absolute", giai: "A claim with no limits: all, never, always. Easy to refute." },
        { ten: "Nuance", giai: "Recognizing degrees and exceptions." },
        { ten: "Complexity", giai: "Acknowledging tensions instead of hiding them." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "\"Most … usually\" and \"all … sometimes\" form a precise, almost mathematical pair. Thoreau sounds like someone who has weighed the evidence, so his radical conclusion seems earned." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Bài nghị luận xã hội ở trường hay khẳng định tuyệt đối (\"ai cũng phải…\"). Trong AP, một luận đề có giới hạn rõ ràng thường mạnh hơn: nó cho thấy người viết đã cân nhắc các trường hợp ngoại lệ." },
      ],
    },
    {
      id: "7-2", tieuDe: "Concession and rebuttal",
      doan: [
        "A [[concession]] admits what is true in an opposing view; a [[rebuttal]] then explains why the writer's position still holds. Together they show the audience that the writer has thought about the objection before the audience could raise it.",
        "Kennedy anticipates the cynical reading of American aid, names it, and sets it aside.",
      ],
      trich: { van: "not because the Communists may be doing it, not because we seek their votes, but because it is right.", nguon: "John F. Kennedy, 1961", nhan: [{ cum: "not because the Communists may be doing it, not because we seek their votes", thuat: "rebuttal" }, { cum: "but because it is right", thuat: "antithesis" }] },
      khaiNiem: [
        { ten: "Counterargument", giai: "A reasonable objection to the writer's position." },
        { ten: "Concession", giai: "Granting part of the objection." },
        { ten: "Rebuttal", giai: "Answering the objection." },
        { ten: "Refutation", giai: "Showing that an objection is wrong." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "In Q3, a paragraph that names the strongest objection and answers it is one of the clearest routes to the Sophistication point, as long as the answer is developed, not a single sentence." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Lời kêu gọi toàn quốc kháng chiến (19/12/1946) mở bằng một nhượng bộ: \"Chúng ta muốn hòa bình, chúng ta phải nhân nhượng.\" Ngay sau đó là lời bác bỏ: càng nhân nhượng, đối phương càng lấn tới. Đó chính là cấu trúc concession và rebuttal." },
      ],
    },
  ],
  8: [
    {
      id: "8-1", tieuDe: "Syntax: parallelism, anaphora, antithesis",
      doan: [
        "[[Syntax]] is the shape of a sentence. Repeated shapes make ideas feel connected and inevitable. Anaphora repeats an opening; parallelism repeats a grammatical pattern; antithesis sets opposites in the same pattern so the contrast is impossible to miss.",
        "Kennedy's inaugural address piles five parallel verb phrases into one pledge, with no \"and\" to slow them down.",
      ],
      trich: { van: "we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe, in order to assure the survival and the success of liberty.", nguon: "John F. Kennedy, 1961", nhan: [{ cum: "pay any price, bear any burden, meet any hardship", thuat: "parallelism" }, { cum: "support any friend, oppose any foe", thuat: "antithesis" }] },
      khaiNiem: [
        { ten: "Anaphora", giai: "Repetition at the start of successive clauses." },
        { ten: "Parallelism", giai: "The same grammatical form for related ideas." },
        { ten: "Antithesis", giai: "Opposites in parallel form." },
        { ten: "Asyndeton", giai: "A list without conjunctions." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "Five \"any\" phrases without \"and\" make the commitment sound limitless. The final pair, friend and foe, sweeps in the whole world." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Văn biền ngẫu của Bình Ngô đại cáo xây trên các vế đối nhau về ý và lời, đọc lên cân xứng như câu đối. Đó là parallelism và antithesis ở trình độ rất cao. Khi phân tích bài AP, gọi đúng tên và nói hiệu quả của sự cân xứng ấy." },
      ],
    },
    {
      id: "8-2", tieuDe: "Chiasmus and figurative language",
      doan: [
        "[[Chiasmus]] reverses the order of terms (A B, B A). Because the reader hears the same words return in a new order, the reversal feels like a revelation. Kennedy used it twice in one speech.",
        "Figurative language works the same way: it compresses an argument into an image. Franklin's \"Time is Money\" is a metaphor, but it is also a whole theory of how a life should be spent.",
      ],
      trich: { van: "Let us never negotiate out of fear. But let us never fear to negotiate.", nguon: "John F. Kennedy, 1961", nhan: [{ cum: "negotiate out of fear", thuat: "chiasmus" }, { cum: "fear to negotiate", thuat: "chiasmus" }] },
      khaiNiem: [
        { ten: "Chiasmus", giai: "A B, B A: ideas reversed in parallel." },
        { ten: "Metaphor", giai: "Calling one thing another to transfer its qualities." },
        { ten: "Simile", giai: "A comparison using like or as." },
        { ten: "Paradox", giai: "A statement that seems contradictory but reveals a truth." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "The first sentence reassures hawks (no weakness); the second reassures doves (no refusal to talk). Chiasmus lets Kennedy hold both audiences in one breath." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Phép đối trong câu đối và thơ Đường luật dạy ta nhạy với cấu trúc lặp đảo. Chiasmus là một dạng đối đặc biệt: cùng những từ ấy nhưng đảo vị trí. Gặp nó trong bài đọc, hãy hỏi: sự đảo ngược ấy làm thay đổi ý nghĩa thế nào?" },
      ],
    },
  ],
  9: [
    {
      id: "9-1", tieuDe: "Situating an argument in a broader context",
      doan: [
        "The [[sophistication]] point rewards essays that see further than the prompt. One way is to place the argument in a broader context: show what larger tension it belongs to, or what it implies beyond the case at hand.",
        "Kennedy turns aid to poor nations into a claim about the survival of free societies themselves, and states it in a balanced sentence the audience can carry away.",
      ],
      trich: { van: "If a free society cannot help the many who are poor, it cannot save the few who are rich.", nguon: "John F. Kennedy, 1961", nhan: [{ cum: "the many who are poor", thuat: "antithesis" }, { cum: "the few who are rich", thuat: "antithesis" }] },
      khaiNiem: [
        { ten: "Broader context", giai: "The larger debate or history an argument belongs to." },
        { ten: "Tension", giai: "Two values or claims that pull against each other." },
        { ten: "Implication", giai: "What follows from the argument beyond the essay." },
        { ten: "Nuance", giai: "Distinctions that a simple argument misses." },
      ],
      le: [
        { lang: "en", tieuDe: "Exam move", noiDung: "Sophistication cannot be earned by one fancy sentence at the end. Readers look for it across the essay: in the thesis, the commentary and the way counterarguments are handled." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Phần \"mở rộng, nâng cao vấn đề\" trong bài nghị luận Việt gần với yêu cầu này, nhưng AP không chấm một đoạn liên hệ đạo đức gắn thêm ở cuối. Hướng mở rộng phải đi xuyên suốt bài, gắn với lập luận chính." },
      ],
    },
    {
      id: "9-2", tieuDe: "Style that serves the argument",
      doan: [
        "The rubric also rewards a style that is \"consistently vivid and persuasive.\" That does not mean ornament. It means sentences whose shape carries the argument, as when a [[juxtaposition]] does the arguing for you.",
        "Thoreau sets two men side by side, the walker and the speculator, and lets the community's verdict on each expose its values.",
      ],
      trich: { van: "If a man walk in the woods for love of them half of each day, he is in danger of being regarded as a loafer; but if he spends his whole day as a speculator, shearing off those woods and making earth bald before her time, he is esteemed an industrious and enterprising citizen.", nguon: "Henry David Thoreau, 1863", nhan: [{ cum: "regarded as a loafer", thuat: "juxtaposition" }, { cum: "esteemed an industrious and enterprising citizen", thuat: "irony" }, { cum: "making earth bald before her time", thuat: "diction" }] },
      khaiNiem: [
        { ten: "Juxtaposition", giai: "Two things side by side so the contrast argues." },
        { ten: "Irony", giai: "A gap between what is said and what is meant, or expected and real." },
        { ten: "Vivid", giai: "Concrete and precise rather than abstract." },
        { ten: "Economy", giai: "Saying much in few words." },
      ],
      le: [
        { lang: "en", tieuDe: "How it persuades", noiDung: "\"Making earth bald before her time\" personifies the land as aging early; the official praise that follows (\"industrious and enterprising\") reads as irony." },
        { lang: "vi", tieuDe: "Liên hệ nghị luận Việt", noiDung: "Văn chính luận Hồ Chí Minh nổi tiếng vì ngắn gọn, đanh thép: câu ngắn, ý rõ, giọng dứt khoát. Phong cách ấy phục vụ lập luận chứ không để trang trí. Đó là điều AP muốn thấy ở điểm Sophistication về văn phong." },
      ],
    },
  ],
};
