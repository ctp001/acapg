import type { MucGiang } from "./types";

// Bài giảng Period 3 (1754–1800). Viết mới bằng lời của ACAPG theo các chủ đề 3.2–3.12
// của Course and Exam Description; [[...]] là khái niệm then chốt.
export const GIANG_P3: MucGiang[] = [
  {
    id: "3-2", chuDe: "3.2", tieuDe: "The Seven Years' War",
    doan: [
      { van: "In 1754 British colonists and French traders both claimed the [[Ohio River Valley]]. A young Virginia officer, George Washington, clashed with French forces there, and the skirmish grew into a world war that Americans called the [[French and Indian War]]. The same year, delegates at Albany considered Benjamin Franklin's [[Albany Plan of Union]] for a joint colonial council; no colony adopted it, a sign of how little the colonies yet thought of themselves as one people." },
      { van: "Britain won. Under the [[Treaty of Paris (1763)]] France gave up Canada and its lands east of the Mississippi, and Spain handed Florida to Britain. Victory came at a price: Britain's national debt had nearly doubled, and London concluded that the colonies, which had gained most from the war, should help pay for their own defense." },
      { van: "Native nations lost the ability to play two empires against each other. In [[Pontiac's Rebellion]] (1763) a coalition attacked British forts across the Great Lakes region. Britain answered with the [[Proclamation of 1763]], which barred colonial settlement west of the Appalachian crest. Colonists who had fought for that land read the line as a betrayal." },
    ],
    khaiNiem: [
      { ten: "Proclamation of 1763", giai: "Royal order closing land west of the Appalachians to colonial settlement, meant to reduce war with Native nations." },
      { ten: "Albany Plan of Union", giai: "Franklin's 1754 proposal for a colonial council under the Crown; rejected by the colonies and by Britain." },
    ],
    le: [
      { neo: "Ohio River Valley", vi: "Cùng lúc Anh và Pháp tranh thung lũng Ohio, chúa Nguyễn mở rộng về phương Nam: năm 1757 vùng Tầm Phong Long (Châu Đốc, Sa Đéc ngày nay) thuộc về Đàng Trong." },
    ],
  },
  {
    id: "3-3", chuDe: "3.3", tieuDe: "Taxation Without Representation",
    doan: [
      { van: "Britain ended its long habit of [[salutary neglect]]. The Sugar Act (1764) tightened customs enforcement, and the [[Stamp Act]] (1765) taxed newspapers, legal papers and playing cards. Colonists answered that only their own assemblies could tax them; London replied that every British subject was represented in Parliament through [[virtual representation]]." },
      { van: "Resistance took organized forms: the Stamp Act Congress, the [[Sons of Liberty]], and boycotts of British goods in which the Daughters of Liberty spun homespun cloth. Parliament repealed the Stamp Act in 1766 but passed the Declaratory Act, asserting its power to legislate for the colonies \"in all cases whatsoever.\" The [[Townshend Acts]] (1767) taxed imports such as glass, paper and tea, and British troops sent to Boston fired on a crowd in the Boston Massacre (1770)." },
      { van: "The Tea Act (1773) led to the Boston Tea Party, and Parliament punished Massachusetts with the [[Coercive Acts]] (1774), which colonists called the Intolerable Acts. Committees of correspondence spread news between towns, and the First Continental Congress met in 1774 to coordinate a colony-wide boycott." },
    ],
    khaiNiem: [
      { ten: "Virtual representation", giai: "The British claim that Parliament represented all subjects of the empire, whether or not they voted for its members." },
      { ten: "Nonimportation", giai: "Colonial agreements to stop buying British goods, which drew women and artisans into politics." },
    ],
    le: [
      { neo: "Stamp Act", vi: "Thuế nặng cũng châm ngòi biến động ở Đàng Trong: thời quyền thần Trương Phúc Loan (từ 1765) sưu thuế nặng nề, góp phần dẫn tới khởi nghĩa Tây Sơn năm 1771." },
    ],
    nguon: ["stamp-act-congress"],
  },
  {
    id: "3-4", chuDe: "3.4", tieuDe: "Philosophical Foundations",
    doan: [
      { van: "Colonial leaders drew on the [[Enlightenment]], especially John Locke's argument that people hold [[natural rights]] and that government rests on the [[consent of the governed]]. They also drew on [[republicanism]], the belief that a free society depends on citizens who put the public good ahead of private interest." },
      { van: "In January 1776 Thomas Paine's [[Common Sense]] turned those ideas against the king himself, in language any farmer or artisan could follow. Six months later the [[Declaration of Independence]] listed grievances against George III and justified separation by appeal to universal rights rather than to the rights of Englishmen alone." },
    ],
    khaiNiem: [
      { ten: "Consent of the governed", giai: "The idea that a government's authority comes from the people it rules, who may alter or abolish it." },
      { ten: "Republicanism", giai: "Government by elected representatives, sustained by civic virtue rather than by kings or hereditary rank." },
    ],
    le: [
      { neo: "Declaration of Independence", vi: "Hai bản tuyên bố độc lập đặt nền chính danh khác nhau: Bình Ngô đại cáo (1428) dựa vào nhân nghĩa và một nền văn hiến riêng; Tuyên ngôn 1776 dựa vào quyền tự nhiên của con người." },
    ],
    nguon: ["common-sense", "declaration"],
  },
  {
    id: "3-5", chuDe: "3.5", tieuDe: "The American Revolution",
    doan: [
      { van: "Fighting began at [[Lexington and Concord]] in April 1775. The Second Continental Congress created the Continental Army under Washington, yet Americans were divided: [[Loyalists]] stayed with the Crown, and many people tried to stay neutral. Most Native nations sided with Britain, which they hoped would keep settlers east of the mountains, and Virginia's royal governor, Lord Dunmore, promised freedom to enslaved men held by rebels who joined British forces." },
      { van: "The American victory at [[Saratoga]] (1777) persuaded France to sign a [[Franco-American alliance]] in 1778; Spain and the Dutch Republic later joined the war against Britain. French troops and the French navy helped trap the British army at [[Yorktown]] in 1781. The Treaty of Paris (1783) recognized American independence with a western boundary at the Mississippi." },
    ],
    khaiNiem: [
      { ten: "Loyalists", giai: "Colonists who remained loyal to Britain; tens of thousands left the country during or after the war." },
      { ten: "Franco-American alliance", giai: "The 1778 treaty that brought French money, troops and naval power to the American side." },
    ],
    le: [
      { neo: "Franco-American alliance", vi: "Cũng tìm viện trợ Pháp, Nguyễn Ánh nhờ giám mục Bá Đa Lộc ký Hiệp ước Versailles (1787). Khác với 13 thuộc địa, triều đình Pháp không thực thi hiệp ước ấy." },
    ],
  },
  {
    id: "3-6", chuDe: "3.6", tieuDe: "The Influence of Revolutionary Ideals",
    doan: [
      { van: "The language of liberty raised questions its authors had not settled. Abigail Adams asked her husband to \"Remember the Ladies\"; after the war the ideal of [[republican motherhood]] gave women a civic role in raising virtuous citizens, though not the vote. Several Northern states began to end slavery, some through [[gradual emancipation]] laws such as Pennsylvania's in 1780, while slavery remained central to the Southern economy." },
      { van: "New state constitutions wrote down rights and limited executive power, reflecting fear of a strong ruler. The Revolution's ideals also travelled: they helped inspire the French Revolution in 1789 and, more radically, the [[Haitian Revolution]] that began in 1791, where enslaved people overthrew slavery itself." },
    ],
    khaiNiem: [
      { ten: "Republican motherhood", giai: "The view that women served the republic by teaching their children civic virtue." },
      { ten: "Gradual emancipation", giai: "Laws freeing the children of enslaved people at a set age, ending slavery slowly over decades." },
    ],
    le: [
      { neo: "Haitian Revolution", vi: "Câu \"all men are created equal\" còn đi xa hơn nữa: 169 năm sau, Tuyên ngôn Độc lập ngày 2/9/1945 của Việt Nam mở đầu bằng chính câu ấy." },
    ],
    nguon: ["abigail-adams"],
  },
  {
    id: "3-7", chuDe: "3.7", tieuDe: "The Articles of Confederation",
    doan: [
      { van: "The [[Articles of Confederation]] created a one-house Congress in which each state had one vote. Congress could make war and treaties but could not tax, could not regulate trade between states, and needed nine states to pass major laws and all thirteen to amend the Articles. Each state, in the words of Article II, kept its sovereignty." },
      { van: "The Confederation's lasting success was western policy. The Land Ordinance of 1785 surveyed the West into townships, and the [[Northwest Ordinance]] (1787) set a path to statehood and banned slavery north of the Ohio River. Its failure showed in [[Shays' Rebellion]] (1786–1787), when indebted farmers in western Massachusetts closed courts to stop foreclosures. Congress could do nothing, and many leaders concluded that the national government was too weak." },
    ],
    khaiNiem: [
      { ten: "Northwest Ordinance", giai: "1787 law creating territorial government north of the Ohio River, a path to statehood, and a ban on slavery there." },
      { ten: "Shays' Rebellion", giai: "Armed protest by Massachusetts farmers against debt and taxes that convinced many leaders to strengthen the national government." },
    ],
    le: [
      { neo: "Articles of Confederation", vi: "Cùng những năm ấy, nhà Tây Sơn cũng là một liên minh lỏng lẻo: từ 1786 ba anh em chia nhau cai quản, Nguyễn Nhạc xưng Trung ương hoàng đế, Nguyễn Huệ là Bắc Bình vương, Nguyễn Lữ là Đông Định vương." },
    ],
    nguon: ["articles-ii", "northwest-ordinance", "jefferson-rebellion"],
  },
  {
    id: "3-8", chuDe: "3.8", tieuDe: "The Constitutional Convention and Ratification",
    doan: [
      { van: "Delegates met in Philadelphia from May to September 1787. Large states backed the Virginia Plan, with representation by population; small states backed the New Jersey Plan, with equal votes. The [[Great Compromise]] created a House based on population and a Senate with two members per state. Compromises over slavery followed: the [[Three-Fifths Compromise]] counted three of every five enslaved people for representation and taxation, and Congress could not ban the Atlantic slave trade before 1808." },
      { van: "Ratification needed nine state conventions. [[Federalists]] argued in essays such as The Federalist that a large republic would protect liberty better than a small one. [[Anti-Federalists]] warned that a distant government would serve the wealthy and overpower the states, and they demanded a bill of rights. Promises to add one helped win close votes in Massachusetts, Virginia and New York." },
    ],
    khaiNiem: [
      { ten: "Great Compromise", giai: "Plan for a two-house Congress: representation by population in the House, equal representation in the Senate." },
      { ten: "Anti-Federalists", giai: "Opponents of ratification who feared centralized power and demanded protections for individual rights." },
    ],
    le: [
      { neo: "Federalists", vi: "Cách lập quốc khác nhau rõ rệt: Hoa Kỳ phê chuẩn hiến pháp qua đại hội từng bang; tháng 12/1788 Nguyễn Huệ lên ngôi hoàng đế ở núi Bân, Phú Xuân, rồi lập tức tiến quân ra Bắc." },
    ],
    nguon: ["brutus-1", "federalist-10"],
  },
  {
    id: "3-9", chuDe: "3.9", tieuDe: "The Constitution",
    doan: [
      { van: "The Constitution divides power twice. [[Federalism]] splits authority between the national government and the states, and the [[separation of powers]] splits national authority among Congress, the president and the courts. Through [[checks and balances]] each branch can restrain the others: the president can veto laws, Congress can override vetoes and impeach officials, and the Senate confirms appointments." },
      { van: "The first Congress proposed amendments drafted by James Madison, and the [[Bill of Rights]] was ratified in 1791. It protected speech, religion, the press and the rights of the accused, answering the Anti-Federalists' chief objection." },
    ],
    khaiNiem: [
      { ten: "Checks and balances", giai: "Powers each branch holds over the others so that no single branch dominates." },
      { ten: "Bill of Rights", giai: "The first ten amendments, ratified in 1791, limiting the power of the national government." },
    ],
    le: [
      { neo: "Federalism", vi: "Hiến pháp đầu tiên của Việt Nam được Quốc hội thông qua ngày 9/11/1946, hơn 150 năm sau Hiến pháp Hoa Kỳ." },
    ],
    nguon: ["federalist-51"],
  },
  {
    id: "3-10", chuDe: "3.10", tieuDe: "Shaping a New Republic",
    doan: [
      { van: "Treasury Secretary Alexander Hamilton proposed that the national government assume the states' war debts, create a [[Bank of the United States]], and raise revenue through tariffs and an excise tax. Thomas Jefferson and James Madison objected that the Constitution did not authorize a bank and that the plan favored merchants over farmers. Their dispute produced the first parties: the [[Federalists]] and the [[Democratic-Republicans]]." },
      { van: "Washington used militia to crush the [[Whiskey Rebellion]] (1794), proving the new government could enforce its laws. Abroad, he declared neutrality in the war between Britain and France, and Jay's Treaty (1794) with Britain angered pro-French Democratic-Republicans. In the Northwest, the Battle of Fallen Timbers (1794) and the Treaty of Greenville (1795) forced Native nations to give up much of present-day Ohio." },
      { van: "Under John Adams, the XYZ Affair led to an undeclared naval war with France. The Federalist Congress passed the [[Alien and Sedition Acts]] (1798), and Jefferson and Madison answered with the [[Virginia and Kentucky Resolutions]], which argued that states could judge whether federal laws were constitutional. After the election of 1800, power passed peacefully from the Federalists to Jefferson's party." },
    ],
    khaiNiem: [
      { ten: "Alien and Sedition Acts", giai: "1798 laws that lengthened the path to citizenship and made it a crime to publish false or malicious criticism of the government." },
      { ten: "Virginia and Kentucky Resolutions", giai: "1798 statements, written secretly by Madison and Jefferson, claiming states could oppose unconstitutional federal laws." },
    ],
    le: [
      { neo: "Bank of the United States", vi: "Hamilton lo nền tài chính quốc gia; sau năm 1789 Quang Trung ban Chiếu khuyến nông, đưa dân phiêu tán về quê cày cấy để khôi phục kinh tế sau chiến tranh." },
    ],
    nguon: ["farewell-foreign", "farewell-party", "sedition-act"],
  },
  {
    id: "3-11", chuDe: "3.11", tieuDe: "Developing an American Identity",
    doan: [
      { van: "Americans tried to build a culture to match their politics. Noah Webster's spelling book (1783) promoted American spelling and pronunciation, painters such as John Trumbull pictured the founding as national history, and the ideal of [[republican virtue]] shaped schools, sermons and novels." },
      { van: "Yet identity remained divided. Regional economies, state loyalties, and the exclusion of women, African Americans and Native peoples from full citizenship meant that the question of who counted as American stayed open." },
    ],
    khaiNiem: [
      { ten: "Republican virtue", giai: "The expectation that citizens sacrifice private interest for the common good, seen as the foundation of a republic." },
    ],
    le: [
      { neo: "republican virtue", vi: "Cùng ý thức xây một bản sắc riêng, Quang Trung đề cao chữ Nôm, coi đó là chữ viết chính thức của nhà nước." },
    ],
  },
  {
    id: "3-12", chuDe: "3.12", tieuDe: "Movement in the Early Republic",
    doan: [
      { van: "Settlers poured across the Appalachians into Kentucky, Tennessee and the Ohio country, bringing conflict with Native nations who resisted the loss of their land. Spain, meanwhile, built missions along the California coast from 1769, drawing Native peoples into forced labor and conversion." },
      { van: "Slavery expanded even as the North moved away from it. After Eli Whitney's [[cotton gin]] (1793) made short-staple cotton profitable, enslaved people were moved west and south, setting up the sectional conflict of the next period." },
    ],
    khaiNiem: [
      { ten: "Cotton gin", giai: "A 1793 machine that separated cotton seeds from fiber, making cotton farming far more profitable and slavery more entrenched." },
    ],
    le: [
      { neo: "Appalachians", vi: "Tương tự làn sóng vượt núi Appalachian, cư dân Đàng Trong thế kỷ 18 tiếp tục khai phá đồng bằng sông Cửu Long, lập làng xã trên đất mới." },
    ],
  },
];
