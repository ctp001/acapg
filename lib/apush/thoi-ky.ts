import type { ThoiKy } from "./types";

// 9 Period và tỷ trọng theo AP U.S. History Course and Exam Description (College Board).
// Mốc Việt Nam đặt cạnh để học sinh thấy hai dòng sử cùng chảy một lúc.
export const THOI_KY: ThoiKy[] = [
  {
    so: 1, nam: "1491–1607", ten: "Contact and Conquest", tyTrong: "4–6%",
    tomLuoc: "Native societies adapt to the lands they live on; Spanish, French and English ventures bring the Columbian Exchange, the encomienda and new ideas about race.",
    vietNam: { nam: "1460–1527", viec: "Lê Thánh Tông trị vì, Bộ luật Hồng Đức; năm 1527 nhà Mạc lập triều, mở đầu Nam – Bắc triều." },
    sanSang: false,
  },
  {
    so: 2, nam: "1607–1754", ten: "Colonial Societies", tyTrong: "6–8%",
    tomLuoc: "Rival empires plant colonies with very different labor systems; British North America grows into regions bound by Atlantic trade and slavery.",
    vietNam: { nam: "1627–1672", viec: "Trịnh – Nguyễn phân tranh; Hội An buôn bán với thương nhân Nhật, Hà Lan, Bồ Đào Nha." },
    sanSang: false,
  },
  {
    so: 3, nam: "1754–1800", ten: "Revolution and a New Republic", tyTrong: "10–17%",
    tomLuoc: "Victory over France leaves Britain in debt; new taxes turn colonists into revolutionaries, and the young republic argues over how strong its central government should be.",
    vietNam: { nam: "1771–1789", viec: "Khởi nghĩa Tây Sơn; năm 1789 Quang Trung đại phá quân Thanh ở Ngọc Hồi – Đống Đa." },
    sanSang: true,
  },
  {
    so: 4, nam: "1800–1848", ten: "The Republic Expands", tyTrong: "10–17%",
    tomLuoc: "Democracy widens for white men, the market revolution links regions, and reform movements test the promise of equality.",
    vietNam: { nam: "1802–1841", viec: "Gia Long lập nhà Nguyễn; Minh Mạng cải tổ bộ máy hành chính và đổi quốc hiệu thành Đại Nam." },
    sanSang: false,
  },
  {
    so: 5, nam: "1844–1877", ten: "Expansion, Civil War, Reconstruction", tyTrong: "10–17%",
    tomLuoc: "New territory reopens the question of slavery, the Union breaks and is restored, and Reconstruction rewrites citizenship before it is abandoned.",
    vietNam: { nam: "1858–1874", viec: "Pháp nổ súng ở Đà Nẵng; Hòa ước Nhâm Tuất 1862 và Giáp Tuất 1874 cắt đất Nam Kỳ." },
    sanSang: false,
  },
  {
    so: 6, nam: "1865–1898", ten: "The Gilded Age", tyTrong: "10–17%",
    tomLuoc: "Industry, immigration and cities transform the nation while farmers and workers organize against concentrated wealth.",
    vietNam: { nam: "1884–1896", viec: "Hòa ước Patenôtre; chiếu Cần Vương năm 1885 và các cuộc khởi nghĩa đến Hương Khê." },
    sanSang: false,
  },
  {
    so: 7, nam: "1890–1945", ten: "Progress, Depression, World War", tyTrong: "10–17%",
    tomLuoc: "The United States becomes a world power, reformers expand government, and the Depression and two world wars remake it again.",
    vietNam: { nam: "1905–1945", viec: "Phong trào Đông Du; ngày 2/9/1945 Tuyên ngôn Độc lập mở đầu bằng câu trích từ Tuyên ngôn của Hoa Kỳ." },
    sanSang: false,
  },
  {
    so: 8, nam: "1945–1980", ten: "Cold War and Civil Rights", tyTrong: "10–17%",
    tomLuoc: "Containment shapes foreign policy, prosperity reshapes society, and movements for civil rights challenge both.",
    vietNam: { nam: "1954–1975", viec: "Điện Biên Phủ và Hiệp định Genève; chiến tranh kết thúc năm 1975, đất nước thống nhất." },
    sanSang: false,
  },
  {
    so: 9, nam: "1980–Present", ten: "A New Conservatism, a Global Age", tyTrong: "4–6%",
    tomLuoc: "A conservative turn, the end of the Cold War and globalization raise new debates over the role of government and the nation's place in the world.",
    vietNam: { nam: "1986–1995", viec: "Đổi mới năm 1986; Việt Nam và Hoa Kỳ bình thường hóa quan hệ năm 1995." },
    sanSang: false,
  },
];

export const thoiKy = (so: number) => THOI_KY.find((p) => p.so === so);
