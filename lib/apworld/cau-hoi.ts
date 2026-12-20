import type { CauTracNghiem } from "./types";

// Câu trắc nghiệm theo sử liệu, Unit 1–3. Khi soạn, đáp án đúng đứng đầu; cuối tệp đảo vị trí theo mã câu.
type Soan = Omit<CauTracNghiem, "dung">;
const c = (x: Soan): Soan => x;

const SOAN: Soan[] = [
  // Unit 1
  c({ id: "w1-01", donVi: 1, kichThich: "polo-tien-giay", khuVuc: "east-asia", kyNang: "context",
    hoi: "The practice Polo describes is best understood in the context of which earlier development in China?",
    luaChon: ["The Song dynasty's commercial economy and state-issued paper currency", "The arrival of American silver through the Manila galleons", "The Ming dynasty's ban on private overseas trade", "The spread of Buddhism from India along the Silk Roads"],
    giai: ["Correct. Paper money circulated under the Song; the Yuan inherited and expanded the practice.", "Manila galleons began in 1571, long after Polo.", "The Ming bans came after the Yuan fell in 1368.", "Buddhism's spread is unrelated to state currency."] }),
  c({ id: "w1-02", donVi: 1, kichThich: "polo-tien-giay", khuVuc: "east-asia", kyNang: "sourcing",
    hoi: "Polo's description of the emperor's mint as \"the Secret of Alchemy\" most likely reflects",
    luaChon: ["a European visitor's astonishment at a financial practice unknown in his homeland", "the Yuan court's official explanation of its currency", "Polo's training as a Chinese scholar-official", "a Chinese merchant's complaint about inflation"],
    giai: ["Correct. Paper money was not used in Europe; Polo frames it as something almost magical.", "Polo writes as an outside observer, not as a court spokesman.", "Polo was a Venetian merchant, not a scholar-official.", "Polo is the author; nothing in the excerpt is a merchant's complaint."] }),
  c({ id: "w1-03", donVi: 1, kichThich: "polo-zayton", khuVuc: "east-asia", kyNang: "claims",
    hoi: "Which of the following best supports Polo's claim about the volume of trade at Zayton?",
    luaChon: ["Chinese demand for South and Southeast Asian goods grew with China's population and commercialized economy", "European demand for pepper exceeded the demand of all Asian markets combined", "The Mongols banned foreign merchants from Chinese ports", "Pepper was grown mainly in northern China"],
    giai: ["Correct. China's large, commercial economy drew spices and other goods across the Indian Ocean.", "Polo says the opposite: far more pepper went to Zayton than to Alexandria.", "Foreign merchants were active in Yuan ports.", "Pepper came from South India and Southeast Asia."] }),
  c({ id: "w1-04", donVi: 3, kichThich: "luther", khuVuc: "europe", kyNang: "comparison",
    hoi: "Luther's challenge to Church practice is most similar to which earlier development?",
    luaChon: ["The Bhakti movement's emphasis on personal devotion rather than ritual controlled by priests", "The Inca use of the mit'a labor system", "The Song dynasty's civil service examinations", "The Mongol creation of the yam relay system"],
    giai: ["Correct. Both questioned religious intermediaries and stressed the believer's own faith and conduct.", "The mit'a was a labor system, not a religious reform.", "Examinations selected officials.", "The yam was a communication system."] }),

  // Unit 2
  c({ id: "w2-01", donVi: 2, kichThich: "odoric-yam", khuVuc: "east-asia", kyNang: "causation",
    hoi: "The system Odoric describes most directly contributed to",
    luaChon: ["the Mongols' ability to govern and gather information across a vast empire", "the decline of overland trade in the fourteenth century", "the spread of Christianity throughout China", "the end of the Mongol khanates' unity"],
    giai: ["Correct. Relays let news cross thirty days' distance in one day, helping rulers control distant provinces.", "Relays supported, rather than reduced, overland movement.", "Odoric was a missionary, but the yam carried official messages, not faith.", "The relays were a tool of unity, not division."] }),
  c({ id: "w2-02", donVi: 2, kichThich: "odoric-yam", khuVuc: "central-asia", kyNang: "comparison",
    hoi: "The yam is most similar to which of the following?",
    luaChon: ["The Inca road system with its relay runners and way stations", "The Swahili city-states' trading networks", "The European manorial system", "The Song dynasty's Grand Canal"],
    giai: ["Correct. Both empires built state networks of stations so messengers could cross long distances quickly.", "Swahili cities were independent trading ports, not a state relay system.", "Manorialism organized agricultural labor.", "The canal moved grain and goods, not relays of messengers."] }),
  c({ id: "w2-03", donVi: 2, kichThich: "pegolotti", khuVuc: "central-asia", kyNang: "ccot",
    hoi: "Pegolotti's two statements together suggest that, in the mid-fourteenth century,",
    luaChon: ["Mongol rule made the overland route safer, but that security depended on orderly succession", "merchants no longer used the overland route to China", "Italian city-states controlled the road from Tana to China", "the Black Death had already closed the Silk Roads"],
    giai: ["Correct. The road was \"perfectly safe,\" yet unsafe whenever a ruler died and a successor had not been proclaimed.", "He writes a guide for merchants who do use it.", "The road ran through Mongol-ruled lands.", "Nothing in the excerpt mentions plague."] }),
  c({ id: "w2-04", donVi: 2, kichThich: "pegolotti", khuVuc: "europe", kyNang: "sourcing",
    hoi: "Pegolotti's purpose in writing this passage was most likely to",
    luaChon: ["give practical advice to merchants planning to trade with China", "persuade the pope to send missionaries to the Mongols", "criticize the Mongols for attacking European merchants", "record the history of the Mongol conquests"],
    giai: ["Correct. The handbook tells merchants what to expect on the route, including when it is safe.", "Missionaries are not his concern.", "He calls the road safe; he is not attacking the Mongols.", "He gives travel advice, not history."] }),
  c({ id: "w2-05", donVi: 2, kichThich: "montecorvino", khuVuc: "central-asia", kyNang: "context",
    hoi: "Montecorvino's ability to send letters and receive friars from Europe was made possible mainly by",
    luaChon: ["the political unification of much of Eurasia under the Mongols", "the Ottoman conquest of Constantinople", "the voyages of Zheng He", "Portuguese control of Indian Ocean ports"],
    giai: ["Correct. Mongol rule over the steppe made the overland route through the \"land of the Goths\" the shortest and safest.", "That came in 1453.", "Zheng He sailed from 1405.", "The Portuguese arrived after 1498."] }),
  c({ id: "w2-06", donVi: 2, kichThich: "ibn-battuta", khuVuc: "central-asia", kyNang: "sourcing",
    hoi: "A historian evaluating this excerpt as evidence of the Mongol conquest should note that Ibn Battuta",
    luaChon: ["wrote more than a century after the conquest and relied on what he was told", "was an eyewitness who served in Chinggis Khan's army", "wrote to praise the Mongols for their tolerance", "had never traveled in Central Asia"],
    giai: ["Correct. The conquest of Bukhara and Samarkand happened around 1220; Ibn Battuta visited in the 1330s.", "He was born in 1304, long after Chinggis Khan died.", "The excerpt stresses destruction, not praise.", "He traveled through the region he describes."] }),
  c({ id: "w2-07", donVi: 2, kichThich: "ibn-battuta", khuVuc: "central-asia", kyNang: "ccot",
    hoi: "Which evidence would best show that the Mongol conquests also produced continuity in Central Asian trade?",
    luaChon: ["Accounts of merchants and missionaries traveling safely across Mongol lands decades later", "Records of the sack of Baghdad in 1258", "Descriptions of Mongol cavalry tactics", "Reports of the Mongol defeat at Ain Jalut"],
    giai: ["Correct. Later travelers such as Pegolotti and Montecorvino show trade routes operating under Mongol rule.", "That shows destruction, not continuity.", "Tactics explain conquest, not later trade.", "That shows a limit to expansion."] }),
  c({ id: "w2-08", donVi: 2, kichThich: "polo-aden", khuVuc: "dar-al-islam", kyNang: "causation",
    hoi: "The trade route Polo describes most directly encouraged which later development?",
    luaChon: ["European efforts to reach Asian spices by sea and bypass Muslim intermediaries", "the decline of camel transport in North Africa", "the founding of the Mali Empire", "Chinese colonization of the Red Sea coast"],
    giai: ["Correct. Because spices reached Europe only through Aden and Alexandria, Portugal later sought a sea route around Africa.", "The excerpt shows camels in heavy use.", "Mali was founded before Polo wrote.", "China did not colonize the Red Sea."] }),
  c({ id: "w2-09", donVi: 2, kichThich: "zheng-he", khuVuc: "east-asia", kyNang: "context",
    hoi: "The voyages listed in the table were primarily intended to",
    luaChon: ["display Ming power and bring foreign states into the tribute system", "establish Chinese colonies in East Africa", "find a sea route to Europe", "spread Buddhism to South Asia"],
    giai: ["Correct. The fleets carried gifts and envoys and returned with tribute missions.", "The Ming founded no colonies on these voyages.", "The fleets never sailed for Europe.", "Religious conversion was not their aim."] }),
  c({ id: "w2-10", donVi: 2, kichThich: "zheng-he", khuVuc: "east-asia", kyNang: "comparison",
    hoi: "Compared with later Portuguese voyages in the Indian Ocean, the Ming voyages were different mainly because they",
    luaChon: ["sought prestige and tribute rather than control of trade through armed forts", "used much smaller ships", "relied on the monsoon winds", "ended in the conquest of Calicut"],
    giai: ["Correct. The Portuguese built forts and demanded passes; the Ming fleets displayed power and then withdrew.", "Zheng He's ships were among the largest of their time.", "Both relied on the monsoons, a similarity.", "Calicut was not conquered by the Ming."] }),
  c({ id: "w2-11", donVi: 2, kichThich: "an-do-duong", khuVuc: "south-se-asia", kyNang: "causation",
    hoi: "The wind pattern shown on the map most directly affected Indian Ocean trade by",
    luaChon: ["making sailing seasons predictable, so merchants often waited in foreign ports for the winds to turn", "making long-distance voyages impossible", "forcing traders to use camels instead of ships", "allowing ships to sail only from east to west"],
    giai: ["Correct. Merchants timed voyages to the monsoon; waiting in port helped create diasporic communities.", "The monsoons made long voyages easier.", "Camels belong to the Saharan and Arabian land routes.", "The winds reversed seasonally, allowing travel both ways."] }),
  c({ id: "w2-12", donVi: 2, kichThich: "an-do-duong", khuVuc: "africa", kyNang: "ccot",
    hoi: "Which of the following was a cultural result of the exchanges along the routes shown?",
    luaChon: ["The development of Swahili language and culture on the East African coast", "The spread of Christianity to Southeast Asia by Ethiopian merchants", "The adoption of the Inca quipu in South Asian ports", "The decline of Islam in East Africa"],
    giai: ["Correct. Bantu-speaking communities mixed with Arab and Persian merchants to form Swahili culture.", "Islam, not Ethiopian Christianity, spread along these routes.", "The quipu was an Andean device.", "Islam grew along the coast."] }),

  // Unit 3
  c({ id: "w3-01", donVi: 3, kichThich: "busbecq", khuVuc: "dar-al-islam", kyNang: "claims",
    hoi: "Which Ottoman practice best supports Busbecq's claim that promotion depended on ability rather than birth?",
    luaChon: ["The devshirme, which trained boys taken from Christian families for high office", "The millet system of religious communities", "The use of tax farming to collect revenue", "The building of mosques by Suleiman"],
    giai: ["Correct. Devshirme recruits could rise to vizier through service, whatever their family origin.", "The millet system governed religious communities, not promotion.", "Tax farming concerned revenue.", "Mosques displayed power but do not address promotion."] }),
  c({ id: "w3-02", donVi: 3, kichThich: "busbecq", khuVuc: "europe", kyNang: "sourcing",
    hoi: "Busbecq's point of view is likely shaped by the fact that he",
    luaChon: ["was a Habsburg ambassador who could contrast Ottoman practice with the importance of noble birth at home", "had converted to Islam and served as a Janissary", "was writing an official Ottoman history", "had never visited the Ottoman court"],
    giai: ["Correct. Writing to a European reader, he uses the Ottoman case to comment on European privilege.", "He remained a Catholic diplomat.", "He wrote private letters, not an Ottoman history.", "He describes the court from his own visits."] }),
  c({ id: "w3-03", donVi: 3, kichThich: "busbecq", khuVuc: "dar-al-islam", kyNang: "comparison",
    hoi: "The Ottoman approach to choosing officials described in the passage most resembles which of the following?",
    luaChon: ["Chinese civil service examinations that selected officials by tested merit", "European feudal monarchies that granted offices to nobles", "The Mughal practice of collecting taxes through zamindars", "The Inca requirement of mit'a labor"],
    giai: ["Correct. Both systems aimed to reward ability and create officials dependent on the ruler.", "That is the contrast Busbecq draws, not a similarity.", "Zamindars were landholders collecting taxes.", "The mit'a concerned labor, not officials."] }),
  c({ id: "w3-04", donVi: 3, kichThich: "luther", khuVuc: "europe", kyNang: "causation",
    hoi: "Luther's criticism in the excerpt most directly led to",
    luaChon: ["the division of Western Christianity and the rise of Protestant churches", "the end of the Holy Roman Empire", "the Ottoman conquest of Constantinople", "the Catholic Church's abolition of all sacraments"],
    giai: ["Correct. The challenge to indulgences grew into the Reformation and new Protestant churches.", "The Holy Roman Empire lasted until 1806.", "That happened in 1453.", "The Council of Trent reaffirmed the sacraments."] }),
  c({ id: "w3-05", donVi: 3, kichThich: "luther", khuVuc: "europe", kyNang: "context",
    hoi: "Which technology most helped Luther's ideas spread quickly across Europe?",
    luaChon: ["The printing press with movable type", "The magnetic compass", "The caravel", "Gunpowder artillery"],
    giai: ["Correct. Printed pamphlets carried the theses across the German lands within weeks.", "The compass aided navigation.", "The caravel was a ship design.", "Artillery shaped warfare, not the spread of ideas."] }),
];

/** Đưa đáp án đúng về vị trí xác định theo mã câu. */
function dao(x: Soan): CauTracNghiem {
  let h = 0;
  for (const ch of x.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const dich = h % 4;
  const thuTu = [0, 1, 2, 3];
  [thuTu[0], thuTu[dich]] = [thuTu[dich], thuTu[0]];
  return { ...x, luaChon: thuTu.map((k) => x.luaChon[k]) as CauTracNghiem["luaChon"], giai: thuTu.map((k) => x.giai[k]) as CauTracNghiem["giai"], dung: thuTu.indexOf(0) as CauTracNghiem["dung"] };
}

export const CAU: CauTracNghiem[] = SOAN.map(dao);
