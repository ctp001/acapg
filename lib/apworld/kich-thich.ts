import type { KichThich } from "./types";

// Sử liệu sơ cấp (bản dịch tiếng Anh thuộc phạm vi công cộng, giữ nguyên chính tả của bản dịch),
// bảng tư liệu và sơ đồ cho câu trắc nghiệm và DBQ. Mỗi đoạn trích đã đối chiếu với bản lưu trữ ghi kèm.

const DSR = (trang: string) => `https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/${trang}.html.en`;

export const KICH_THICH: KichThich[] = [
  {
    id: "polo-tien-giay", loai: "van", tacGia: "Marco Polo, a Venetian merchant who served at the court of Khubilai Khan", tieuDe: "The Book of Ser Marco Polo (trans. Henry Yule)", nam: "c. 1298",
    hoanCanh: "Polo dictated his account in a Genoese prison after some two decades in Yuan China. Here he describes the emperor's mint in the capital, Cambaluc (Beijing).",
    trich: "The Emperor's Mint then is in this same City of Cambaluc, and the way it is wrought is such that you might say he hath the Secret of Alchemy in perfection, and you would be right! … With these pieces of paper, made as I have described, he causes all payments on his own account to be made; and he makes them to pass current universally over all his kingdoms and provinces and territories, and whithersoever his power and sovereignty extends. And nobody, however important he may think himself, dares to refuse them on pain of death.",
    luuTru: { ten: "Project Gutenberg eBook 10636 (BookRags mirror)", url: "https://www.bookrags.com/ebooks/10636/639.html" },
  },
  {
    id: "polo-zayton", loai: "van", tacGia: "Marco Polo", tieuDe: "The Book of Ser Marco Polo, chapter on the city and haven of Zayton (trans. Henry Yule)", nam: "c. 1298",
    hoanCanh: "Zayton was the port of Quanzhou on China's southeast coast, the eastern end of the Indian Ocean trading network.",
    trich: "And I assure you that for one shipload of pepper that goes to Alexandria or elsewhere, destined for Christendom, there come a hundred such, aye and more too, to this haven of Zayton; for it is one of the two greatest havens in the world for commerce.",
    luuTru: { ten: "Digital Silk Road Project, Toyo Bunko (Yule-Cordier ed., vol. 2, p. 235)", url: "https://dsr.nii.ac.jp/toyobunko/III-2-F-c-30/V-2/page/0285.html.en" },
  },
  {
    id: "polo-aden", loai: "van", tacGia: "Marco Polo", tieuDe: "The Book of Ser Marco Polo, chapter on Aden (trans. Henry Yule)", nam: "c. 1298",
    hoanCanh: "Polo describes how spices shipped from India reach Egypt by way of the Red Sea port of Aden.",
    trich: "At the end of those seven days they land the goods and load them on camels, and so carry them a land journey of 30 days. This brings them to the river of ALEXANDRIA, and by it they descend to the latter city. It is by this way through Aden that the Saracens of Alexandria receive all their stores of pepper and other spicery; and there is no other route equally good and convenient by which these goods could reach that place.",
    luuTru: { ten: "Digital Silk Road Project, Toyo Bunko (Yule-Cordier ed., vol. 2)", url: "https://dsr.nii.ac.jp/toyobunko/III-2-F-c-30/V-2/page-hr/0496.html.en" },
  },
  {
    id: "odoric-yam", loai: "van", tacGia: "Friar Odoric of Pordenone, a Franciscan missionary", tieuDe: "Account of his travels in Asia (in Yule, Cathay and the Way Thither)", nam: "c. 1330",
    hoanCanh: "Odoric spent about three years in Yuan China in the 1320s. Here he describes the yam, the Mongol relay stations.",
    trich: "And when they come near those yam, hostels or stations, they blow a horn, whereupon mine host of the hostel straightway maketh another messenger get ready; and to him the rider who hath come posting up delivereth the letter, whilst he himself tarrieth for refreshment. And the other taking the letter, maketh haste to the next yam, and there doth as did the first. And in this manner the emperor receiveth in the course of one natural day the news of matters from a distance of thirty days’ journey.",
    luuTru: { ten: "Digital Silk Road Project, Toyo Bunko (Cathay and the Way Thither, vol. 1)", url: DSR("0412") },
  },
  {
    id: "montecorvino", loai: "van", tacGia: "John of Montecorvino, Franciscan archbishop in Khanbaliq (Beijing)", tieuDe: "Letter to fellow friars in Europe (in Yule, Cathay and the Way Thither)", nam: "1305",
    hoanCanh: "Montecorvino was the first Roman Catholic missionary to work in Yuan China. He wrote to ask that more friars be sent.",
    trich: "As for the road hither I may tell you that the way through the land of the Goths, subject to the Emperor of the Northern Tartars, is the shortest and safest; and by it the friars might come, along with the letter-carriers, in five or six months.",
    luuTru: { ten: "Digital Silk Road Project, Toyo Bunko (Cathay and the Way Thither, vol. 1)", url: DSR("0474") },
  },
  {
    id: "pegolotti", loai: "van", tacGia: "Francesco Balducci Pegolotti, an agent of a Florentine banking house", tieuDe: "The Practice of Commerce, advice to merchants bound for Cathay (in Yule, Cathay and the Way Thither)", nam: "c. 1340",
    hoanCanh: "A handbook for Italian merchants describing the overland route from Tana, on the Sea of Azov, to China.",
    trich: "The road you travel from Tana to Cathay is perfectly safe, whether by day or by night, according to what the merchants say who have used it. … And neither will the roads be safe to travel until the other lord be proclaimed who is to reign in room of him who is deceased.",
    luuTru: { ten: "UC Davis Medieval Studies (Yule, 2nd ed., rev. Cordier)", url: "https://medieval.ucdavis.edu/20C/Cathay.html" },
  },
  {
    id: "ibn-battuta", loai: "van", tacGia: "Ibn Battuta, a Moroccan scholar and traveler", tieuDe: "The Travels of Ibn Batuta (trans. Samuel Lee)", nam: "c. 1355",
    hoanCanh: "Writing more than a century after the event, Ibn Battuta recounts the Mongol conquest of Central Asia while describing cities he visited in the 1330s.",
    trich: "In the event, however, Jengiz Khan got possession of Mawara El Nahr, and destroyed Bokhara, Samarkand, and El Tirmidh; killed the inhabitants …",
    luuTru: { ten: "Columbia University, selections from Lee's 1829 translation", url: "https://franpritchett.com/00generallinks/ibnbatuta/02tartary.html" },
  },
  {
    id: "busbecq", loai: "van", tacGia: "Ogier Ghiselin de Busbecq, ambassador of the Habsburg emperor to the Ottoman court", tieuDe: "Turkish Letters (trans. Forster and Daniell)", nam: "1555",
    hoanCanh: "Busbecq describes the court of Sultan Suleiman to a friend in the Habsburg lands, where offices often passed to men of noble birth.",
    trich: "No distinction is attached to birth among the Turks; the deference to be paid to a man is measured by the position he holds in the public service. There is no fighting for precedence; a man’s place is marked out by the duties he discharges. In making his appointments the Sultan pays no regard to any pretensions on the score of wealth or rank, nor does he take into consideration recommendations or popularity; he considers each case on its own merits, and examines carefully into the character, ability, and disposition of the man whose promotion is in question. … Among the Turks, therefore, honours, high posts, and judgeships are the rewards of great ability and good service.",
    luuTru: { ten: "Project Gutenberg eBook 53629", url: "https://gutenberg.org/cache/epub/53629/pg53629-images.html" },
  },
  {
    id: "luther", loai: "van", tacGia: "Martin Luther, a German monk and professor of theology", tieuDe: "The Ninety-Five Theses (trans. 1915, Works of Martin Luther)", nam: "1517",
    hoanCanh: "Luther wrote the theses to challenge the sale of indulgences, which the Church offered to reduce punishment for sin in purgatory.",
    trich: "They preach man who say that so soon as the penny jingles into the money-box, the soul flies out [of purgatory]. … Christians are to be taught that he who gives to the poor or lends to the needy does a better work than buying pardons;",
    luuTru: { ten: "Project Gutenberg eBook 274", url: "https://gutenberg.org/cache/epub/274/pg274-images.html" },
  },
  {
    id: "zheng-he", loai: "bang", tieuDe: "The Ming treasure voyages led by Zheng He, 1405–1433",
    cot: ["Voyage", "Years", "Farthest region reached by the fleet"],
    hang: [
      ["1", "1405–1407", "Calicut, southwest India"],
      ["2", "1407–1409", "Calicut"],
      ["3", "1409–1411", "Calicut and Ceylon"],
      ["4", "1413–1415", "Hormuz, Persian Gulf"],
      ["5", "1417–1419", "East African coast (Malindi)"],
      ["6", "1421–1422", "East African coast"],
      ["7", "1431–1433", "Hormuz and East Africa"],
    ],
    chuThich: "Compiled by ACAPG from standard histories of the Ming voyages. The court ended the voyages after 1433.",
  },
  {
    id: "an-do-duong", loai: "ban-do", tieuDe: "Main sea lanes of the Indian Ocean trade, c. 1200–1450",
    chuThich: "Schematic, not to scale. Arrows show the seasonal monsoon winds: from the southwest in summer, from the northeast in winter.",
  },
];

export const kichThich = (id: string) => KICH_THICH.find((k) => k.id === id)!;
