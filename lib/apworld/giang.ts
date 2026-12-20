import type { MucGiang } from "./types";

// Bài giảng Unit 1–3, ACAPG tự viết theo khung CED. {{X:...}} gắn chủ đề SPICE-T (S, P, I, C, E, T),
// [[...]] là khái niệm then chốt. Thẻ so sánh đặt cùng giai đoạn ở các khu vực khác, có thẻ về Đại Việt.

export const GIANG: Record<number, MucGiang[]> = {
  1: [
    {
      id: "1-1", tieuDe: "Song China: an empire of scholars and markets",
      doan: [
        { chuDe: ["P", "C"], van: "The Song dynasty (960–1279) governed through a {{P:civil service examination}} that rewarded mastery of the Confucian classics, and {{C:Neo-Confucianism}} blended Confucian ethics with Buddhist and Daoist ideas about the self. The system strengthened a scholar-official class and reinforced family hierarchy, including the subordination of women; the practice of {{S:foot binding}} spread among elite families." },
        { chuDe: ["E", "T", "I"], van: "Fast-ripening {{I:Champa rice}}, brought from Southeast Asia, allowed two harvests a year and fed a growing population. The {{T:Grand Canal}} linked the rice-rich south to the north, and Song China led the world in iron output, printing, the compass and gunpowder. A {{E:commercialized economy}} relied on state-issued [[paper money]], a practice the Mongol Yuan dynasty later continued." },
      ],
      khaiNiem: [
        { ten: "Neo-Confucianism", giai: "A Song-era philosophy combining Confucian ethics with Buddhist and Daoist metaphysics." },
        { ten: "Champa rice", giai: "A drought-resistant, fast-ripening rice from Southeast Asia that raised Chinese food production." },
        { ten: "Civil service examination", giai: "Tests on the Confucian classics used to select government officials." },
      ],
      soSanh: [
        { khuVuc: "Europe", lang: "en", noiDung: "While Song China selected officials by examination, most of Europe was governed through feudal obligations of land and loyalty, with office usually tied to noble birth." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Nhà Lý mở khoa thi Nho học đầu tiên năm 1075 và lập Quốc Tử Giám năm 1076. Như nhà Tống, Đại Việt dần chọn quan lại bằng thi cử, dù Phật giáo vẫn rất mạnh dưới thời Lý và Trần." },
      ],
    },
    {
      id: "1-2", tieuDe: "Dar al-Islam, South and Southeast Asia",
      doan: [
        { chuDe: ["P"], van: "As the {{P:Abbasid Caliphate}} weakened, Turkic peoples built new Muslim states: the Seljuks in Persia and Anatolia, the Mamluks in Egypt and the {{P:Delhi Sultanate}} in northern India. In 1258 the Mongols sacked Baghdad and ended the Abbasid caliphate there." },
        { chuDe: ["C", "T"], van: "Scholars across {{C:Dar al-Islam}} preserved and extended Greek, Persian and Indian learning in mathematics, medicine and astronomy, and Sufi mystics carried Islam along trade routes. In South Asia, the {{C:Bhakti movement}} stressed personal devotion to a Hindu god, while Hindu Vijayanagara resisted the sultanates. In Southeast Asia, the sea-based Srivijaya and Majapahit and the land-based Khmer empire, builders of {{C:Angkor Wat}}, drew on Hindu and Buddhist ideas." },
      ],
      khaiNiem: [
        { ten: "Dar al-Islam", giai: "\"The house of Islam\": lands under Muslim rule or with large Muslim populations." },
        { ten: "Delhi Sultanate", giai: "A series of Muslim dynasties ruling northern India from 1206 to 1526." },
        { ten: "Bhakti movement", giai: "A Hindu devotional movement open to all castes, emphasizing personal love of a god." },
      ],
      soSanh: [
        { khuVuc: "East Asia", lang: "en", noiDung: "Both the Song and the Abbasid lands were centers of learning, but the Abbasid state fragmented politically while Song China remained centralized until the Mongol conquest." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Cùng lúc Delhi và các sultan quốc Hồi giáo mở rộng ở Nam Á, Đại Việt thời Trần ba lần đánh lui quân Mông – Nguyên (1258, 1285, 1288), trận Bạch Đằng năm 1288 là trận quyết định." },
      ],
    },
    {
      id: "1-3", tieuDe: "The Americas, Africa and Europe",
      doan: [
        { chuDe: ["P", "E"], van: "In the Americas, the {{P:Mexica}} (Aztec) ruled from Tenochtitlan by collecting {{E:tribute}} from conquered city-states, while the {{P:Inca}} built roads across the Andes and required labor from subjects through the [[mit'a]] system. Farther north, the Mississippian city of Cahokia had declined by about 1350." },
        { chuDe: ["P", "E", "C"], van: "In West Africa, the {{P:Mali Empire}} grew rich on the gold trade; Mansa Musa's pilgrimage to Mecca in 1324 displayed that wealth. Great Zimbabwe controlled gold exports toward the Swahili coast, and Christian Ethiopia carved churches from rock. In Europe, {{P:feudalism}} and {{E:manorialism}} organized power and labor, the {{C:Roman Catholic Church}} unified Western Christendom, and monarchs in England and France slowly centralized power." },
      ],
      khaiNiem: [
        { ten: "Mit'a", giai: "The Inca system of required public labor, owed by communities to the state." },
        { ten: "Tribute", giai: "Goods or labor paid by subjects to a ruling state." },
        { ten: "Manorialism", giai: "The European system in which peasants worked a lord's land in return for protection." },
      ],
      soSanh: [
        { khuVuc: "Comparison", lang: "en", noiDung: "The Mexica and the Inca both extracted resources from conquered peoples, but the Mexica took tribute in goods while the Inca demanded labor through the mit'a." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Năm 1324, khi Mansa Musa đi hành hương, Đại Việt dưới thời Trần Minh Tông đang ổn định sau ba cuộc kháng chiến. Cả Mali và Đại Việt đều dựa vào một tầng lớp quý tộc nắm đất đai và binh lực." },
      ],
    },
  ],
  2: [
    {
      id: "2-1", tieuDe: "The Silk Roads and the Mongol Empire",
      doan: [
        { chuDe: ["E", "T"], van: "Overland trade revived across Eurasia as {{E:caravanserai}} sheltered merchants, and new forms of credit such as bills of exchange and China's \"flying cash\" let traders move value without carrying coin. Most goods were luxuries light enough to justify the distance: silk, porcelain, spices." },
        { chuDe: ["P", "E", "T"], van: "From 1206 Chinggis Khan and his successors built the largest contiguous land empire in history, later divided into khanates. The {{P:Mongol Empire}} brought devastating conquest, but it also protected merchants and built the {{T:yam}} relay system, a period historians call the [[Pax Mongolica]]. Mongol rulers moved scholars, artisans and technologies between Persia and China, and the empire's connections also helped carry the {{I:Black Death}} west in the 1340s." },
      ],
      khaiNiem: [
        { ten: "Caravanserai", giai: "Roadside inns where merchants and their animals could rest along trade routes." },
        { ten: "Pax Mongolica", giai: "The relative peace and security for trade across Mongol-ruled Eurasia in the 13th and 14th centuries." },
        { ten: "Yam", giai: "The Mongol system of relay stations for messengers and officials." },
      ],
      soSanh: [
        { khuVuc: "Dar al-Islam", lang: "en", noiDung: "The Mongols destroyed Baghdad in 1258, yet the Ilkhanate that followed converted to Islam and sponsored Persian scholarship, showing both destruction and continuity." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Mông Cổ tràn qua gần hết lục địa Á – Âu nhưng thất bại ở Đại Việt, Nhật Bản và trước Mamluk Ai Cập (Ain Jalut, 1260). Khi so sánh, hãy chú ý địa hình, khí hậu và cách tổ chức kháng chiến." },
      ],
    },
    {
      id: "2-2", tieuDe: "The Indian Ocean",
      doan: [
        { chuDe: ["I", "T", "E"], van: "Sailors timed voyages to the {{I:monsoon winds}}, which blow from the southwest in summer and the northeast in winter. Larger ships, the Chinese {{T:junk}} and the Arab dhow, together with the {{T:magnetic compass}} and the astrolabe, let merchants carry bulk goods such as pepper, cotton cloth and timber, not only luxuries." },
        { chuDe: ["S", "E", "C"], van: "Port cities such as Calicut, Malacca, Kilwa and Quanzhou grew rich. Communities of foreign merchants, or {{S:diasporic communities}}, settled in these ports, married locally and spread Islam and their languages; on the East African coast this mixing produced {{C:Swahili}} culture. Between 1405 and 1433 the Ming admiral {{P:Zheng He}} led seven huge fleets as far as East Africa to display Ming power and collect tribute." },
      ],
      khaiNiem: [
        { ten: "Monsoon", giai: "Seasonal winds that reverse direction, making Indian Ocean voyages predictable." },
        { ten: "Diasporic community", giai: "A group of merchants living far from their homeland, linking ports through shared ties." },
        { ten: "Swahili", giai: "A Bantu language and coastal culture of East Africa shaped by Arabic and Persian contact." },
      ],
      soSanh: [
        { khuVuc: "Europe", lang: "en", noiDung: "European merchants reached Indian Ocean goods only through Muslim intermediaries in Egypt and the Levant, which later pushed Portugal to seek a sea route around Africa." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Thương cảng Vân Đồn (Quảng Ninh), lập từ thời Lý (1149), là nơi tàu buôn nước ngoài cập bến. Champa ở phía nam cũng là một mắt xích của mạng lưới buôn bán biển này." },
      ],
    },
    {
      id: "2-3", tieuDe: "Trans-Saharan trade and the consequences of connection",
      doan: [
        { chuDe: ["T", "E"], van: "Camels and new {{T:camel saddles}} made Saharan caravans possible, exchanging West African gold for North African salt and manufactured goods. The trade built the wealth of {{P:Mali}}, whose city of Timbuktu became a center of Islamic learning." },
        { chuDe: ["C", "I", "T"], van: "Exchange spread faiths, technologies and crops: {{C:Buddhism}} and Islam traveled with merchants, gunpowder and printing moved west from China, and Champa rice and citrus moved along the routes. Travelers such as {{C:Ibn Battuta}} and Marco Polo recorded what they saw. Disease traveled too: the {{I:bubonic plague}} killed perhaps a third of Europe's population between 1347 and 1351." },
      ],
      khaiNiem: [
        { ten: "Trans-Saharan trade", giai: "Caravan trade across the Sahara linking West Africa with North Africa and the Mediterranean." },
        { ten: "Cultural diffusion", giai: "The spread of beliefs, technologies and customs from one society to another." },
      ],
      soSanh: [
        { khuVuc: "Comparison", lang: "en", noiDung: "Both the Indian Ocean and trans-Saharan networks spread Islam through merchants rather than conquest, but the Saharan route depended on a single animal, the camel, while sea trade depended on seasonal winds." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Đại Việt cũng tiếp nhận những trao đổi kiểu này: lúa Chiêm (giống lúa chín sớm) đến từ Champa và lan sang Trung Hoa thời Tống. Một hạt giống có thể đi xa không kém một tôn giáo." },
      ],
    },
  ],
  3: [
    {
      id: "3-1", tieuDe: "Gunpowder empires expand",
      doan: [
        { chuDe: ["P", "T"], van: "Between 1450 and 1750 land-based empires used {{T:gunpowder}} weapons to expand. The {{P:Ottomans}} took Constantinople in 1453 with massive cannon and later spread into the Balkans, the Arab lands and North Africa. The {{P:Safavids}} rose in Persia after 1501, and Babur founded the {{P:Mughal Empire}} in 1526, using guns at the battle of Panipat." },
        { chuDe: ["P"], van: "In East Asia, the Manchus overthrew the Ming in 1644 and founded the {{P:Qing dynasty}}, which expanded into Central Asia and Tibet. Russia pushed east across Siberia, and in West Africa the Songhai Empire controlled the trans-Saharan trade until Moroccan forces with firearms defeated it in 1591." },
      ],
      khaiNiem: [
        { ten: "Gunpowder empires", giai: "Ottoman, Safavid and Mughal states that used firearms and cannon to expand and hold territory." },
        { ten: "Qing dynasty", giai: "The Manchu dynasty that ruled China from 1644 to 1912." },
      ],
      soSanh: [
        { khuVuc: "Europe", lang: "en", noiDung: "European states also used gunpowder to centralize, but they turned more to sea power and overseas colonies, while the Ottomans, Safavids and Mughals expanded mainly over land." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Lê Thánh Tông (trị vì 1460–1497) đánh Champa năm 1471 và mở rộng lãnh thổ về phía nam. Cùng thời đó, Ottoman vừa chiếm Constantinople. Hai nhà nước cùng dùng quân đội mạnh để mở rộng và tập trung quyền lực." },
      ],
    },
    {
      id: "3-2", tieuDe: "Ruling diverse empires",
      doan: [
        { chuDe: ["P", "S"], van: "Rulers needed loyal officials and soldiers. The Ottomans used the {{P:devshirme}}, taking Christian boys from the Balkans, converting them and training them as administrators or as {{P:Janissaries}}, the sultan's elite infantry. Promotion depended on service more than birth, as foreign visitors noted." },
        { chuDe: ["P", "E", "C"], van: "Empires also raised revenue and legitimacy. The Mughals collected land taxes through {{E:zamindars}}, local landholders, and the Ottomans farmed out tax collection. Rulers built monuments to display power, such as the Mughal {{C:Taj Mahal}} and Suleiman's mosques in Istanbul, and the Qing kept the Confucian examination system while requiring Han Chinese men to wear the Manchu queue." },
      ],
      khaiNiem: [
        { ten: "Devshirme", giai: "The Ottoman levy of Christian boys trained for government and military service." },
        { ten: "Janissaries", giai: "Elite Ottoman infantry recruited through the devshirme." },
        { ten: "Zamindar", giai: "A landholder in Mughal India who collected taxes from peasants for the state." },
      ],
      soSanh: [
        { khuVuc: "East Asia", lang: "en", noiDung: "The Ottomans trained outsiders to serve the sultan; the Qing relied on examinations to recruit Han Chinese scholar-officials. Both aimed to create officials loyal to the ruler rather than to great families." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Bộ Quốc triều hình luật (luật Hồng Đức) thời Lê Thánh Tông và việc mở rộng thi Hội cho thấy Đại Việt cũng chọn quan lại theo khoa cử Nho học, giống Minh – Thanh, khác với lối tuyển người của Ottoman." },
      ],
    },
    {
      id: "3-3", tieuDe: "Belief systems and legitimacy",
      doan: [
        { chuDe: ["C", "P"], van: "In 1517 Martin Luther challenged the sale of indulgences, beginning the {{C:Protestant Reformation}}. Rulers in northern Europe used the break with Rome to strengthen their own power, and the Catholic Church answered with the {{C:Counter-Reformation}} and the Council of Trent." },
        { chuDe: ["C", "P"], van: "Religion also divided the Islamic world: the Sunni Ottomans and the {{C:Shi'a}} Safavids fought for decades, notably at Chaldiran in 1514. The Mughal emperor {{P:Akbar}} sought loyalty from a Hindu majority by abolishing the jizya tax on non-Muslims and sponsoring debate among faiths, and in Punjab {{C:Sikhism}} grew from the teachings of Guru Nanak." },
      ],
      khaiNiem: [
        { ten: "Protestant Reformation", giai: "The 16th-century break from the Roman Catholic Church begun by Luther's challenge in 1517." },
        { ten: "Sunni and Shi'a", giai: "The two main branches of Islam, divided over leadership of the Muslim community." },
        { ten: "Jizya", giai: "A tax on non-Muslims in Islamic states, abolished by Akbar and restored by Aurangzeb." },
      ],
      soSanh: [
        { khuVuc: "Comparison", lang: "en", noiDung: "Akbar's tolerance and the Ottoman millet system both managed religious diversity, while the Reformation's religious wars show the opposite outcome in Europe." },
        { khuVuc: "Đại Việt", lang: "vi", noiDung: "Thế kỷ 16–17, Đại Việt chia cắt: nhà Mạc (1527), rồi Trịnh – Nguyễn phân tranh. Các giáo sĩ Công giáo bắt đầu đến truyền đạo, và chữ Quốc ngữ ra đời từ công việc của họ cùng người Việt." },
      ],
    },
  ],
};
