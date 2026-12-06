/**
 * College-admissions checklists by destination. Text is bilingual ({ en, vi }).
 * Dates are for students starting university in autumn 2027; check them again each cycle.
 */
export type L = { en: string; vi: string };
export type Step = { id: string; text: L; note?: L };
export type Group = { title: L; steps: Step[] };
export type Region = { id: string; flag: string; name: L; intro: L; groups: Group[]; dates?: { when: L; what: L }[]; links: { label: string; href: string }[] };

export const REGIONS: Region[] = [
  {
    id: "us",
    flag: "🇺🇸",
    name: { en: "United States", vi: "Mỹ" },
    intro: {
      en: "Most universities use the Common App. SAT scores, essays, recommendations and activities all count.",
      vi: "Phần lớn trường dùng Common App. Điểm SAT, bài luận, thư giới thiệu và hoạt động ngoại khoá đều được xét.",
    },
    dates: [
      { when: { en: "1 August", vi: "1/8" }, what: { en: "Common App opens", vi: "Common App mở" } },
      { when: { en: "1 October", vi: "1/10" }, what: { en: "CSS Profile opens (financial aid)", vi: "CSS Profile mở (hỗ trợ tài chính)" } },
      { when: { en: "Around 1 November", vi: "Khoảng 1/11" }, what: { en: "Most Early Decision / Early Action deadlines", vi: "Hạn Early Decision / Early Action của đa số trường" } },
      { when: { en: "Around 1–15 January", vi: "Khoảng 1–15/1" }, what: { en: "Most Regular Decision deadlines", vi: "Hạn Regular Decision của đa số trường" } },
      { when: { en: "1 May", vi: "1/5" }, what: { en: "Usual date to accept an offer", vi: "Hạn thường lệ để nhận lời nhập học" } },
    ],
    groups: [
      {
        title: { en: "Research", vi: "Tìm hiểu" },
        steps: [
          { id: "list", text: { en: "Build a balanced list of reach, target and likely colleges", vi: "Lập danh sách trường cân đối: trường mơ ước, trường vừa sức và trường an toàn" } },
          { id: "ranges", text: { en: "Look up each college’s middle-50% SAT range", vi: "Tra khoảng điểm SAT 50% giữa của từng trường" } },
          { id: "policy", text: { en: "Check each college’s testing policy (required, optional or test-blind)", vi: "Kiểm tra chính sách điểm thi của từng trường (bắt buộc, tuỳ chọn hay không xét)" } },
          { id: "aidpolicy", text: { en: "Check whether each college offers need-based aid to international students", vi: "Kiểm tra trường có hỗ trợ tài chính theo nhu cầu cho học sinh quốc tế không" }, note: { en: "Many colleges are “need-aware” for international applicants.", vi: "Nhiều trường xét cả khả năng tài chính khi tuyển học sinh quốc tế (need-aware)." } },
        ],
      },
      {
        title: { en: "Testing", vi: "Thi cử" },
        steps: [
          { id: "sat", text: { en: "Register for an SAT date at least 5 weeks in advance", vi: "Đăng ký ngày thi SAT trước ít nhất 5 tuần" } },
          { id: "english", text: { en: "Take an English test if required (TOEFL, IELTS or Duolingo)", vi: "Thi chứng chỉ tiếng Anh nếu trường yêu cầu (TOEFL, IELTS hoặc Duolingo)" } },
          { id: "send", text: { en: "Decide which scores to send and to which colleges", vi: "Quyết định gửi điểm nào và gửi cho trường nào" } },
        ],
      },
      {
        title: { en: "Application", vi: "Hồ sơ" },
        steps: [
          { id: "commonapp", text: { en: "Create your Common App account and add your colleges", vi: "Tạo tài khoản Common App và thêm các trường" } },
          { id: "essay", text: { en: "Draft your personal essay and each college’s supplemental essays", vi: "Viết bài luận cá nhân và các bài luận phụ của từng trường" } },
          { id: "recs", text: { en: "Ask two teachers and your counselor for recommendation letters", vi: "Nhờ hai thầy cô và giáo viên tư vấn viết thư giới thiệu" } },
          { id: "activities", text: { en: "Write your activities list (up to 10) and honors", vi: "Viết danh sách hoạt động (tối đa 10) và giải thưởng" } },
          { id: "transcript", text: { en: "Get official transcripts for grades 9–12, translated into English", vi: "Xin học bạ lớp 9–12 có bản dịch tiếng Anh" } },
        ],
      },
      {
        title: { en: "Money and visa", vi: "Tài chính và visa" },
        steps: [
          { id: "css", text: { en: "Complete the CSS Profile or each college’s international aid form", vi: "Hoàn thành CSS Profile hoặc mẫu hỗ trợ tài chính cho học sinh quốc tế của từng trường" } },
          { id: "funds", text: { en: "Prepare proof of funds (bank statements) for the I-20", vi: "Chuẩn bị chứng minh tài chính (sao kê ngân hàng) để trường cấp I-20" } },
          { id: "visa", text: { en: "After you accept an offer: pay the SEVIS fee and book an F-1 visa interview", vi: "Sau khi nhận lời nhập học: đóng phí SEVIS và đặt lịch phỏng vấn visa F-1" } },
          { id: "deadlines", text: { en: "Put every application and aid deadline on a calendar", vi: "Ghi mọi hạn nộp hồ sơ và hỗ trợ tài chính lên lịch" } },
        ],
      },
    ],
    links: [
      { label: "Common App", href: "https://www.commonapp.org" },
      { label: "CSS Profile", href: "https://cssprofile.collegeboard.org" },
      { label: "EducationUSA", href: "https://educationusa.state.gov" },
    ],
  },
  {
    id: "uk",
    flag: "🇬🇧",
    name: { en: "United Kingdom", vi: "Anh" },
    intro: {
      en: "You apply to up to five courses through UCAS. Universities choose by subject, so you apply for one course, not a general admission.",
      vi: "Nộp tối đa 5 ngành qua UCAS. Trường xét theo ngành, nên bạn chọn ngành ngay từ đầu chứ không nộp chung vào trường.",
    },
    dates: [
      { when: { en: "15 October 2026", vi: "15/10/2026" }, what: { en: "Oxford, Cambridge, and most medicine, dentistry and veterinary courses", vi: "Oxford, Cambridge và đa số ngành Y, Nha, Thú y" } },
      { when: { en: "13 January 2027", vi: "13/1/2027" }, what: { en: "Equal-consideration deadline for most other courses", vi: "Hạn xét bình đẳng cho hầu hết các ngành khác" } },
    ],
    groups: [
      {
        title: { en: "Research", vi: "Tìm hiểu" },
        steps: [
          { id: "course", text: { en: "Choose one subject and shortlist up to five courses", vi: "Chọn một ngành và lọc tối đa 5 khoá học" } },
          { id: "entry", text: { en: "Check whether each university accepts the Vietnamese diploma or needs A-levels, IB or a foundation year", vi: "Kiểm tra trường có nhận bằng THPT Việt Nam không, hay cần A-level, IB hoặc năm dự bị (foundation)" } },
          { id: "oxbridge", text: { en: "Remember you cannot apply to both Oxford and Cambridge in the same year", vi: "Lưu ý: không được nộp cả Oxford và Cambridge trong cùng một năm" } },
        ],
      },
      {
        title: { en: "Testing", vi: "Thi cử" },
        steps: [
          { id: "ielts", text: { en: "Take IELTS (or another accepted English test) and reach each course’s minimum", vi: "Thi IELTS (hoặc chứng chỉ được chấp nhận) đạt mức tối thiểu của từng ngành" } },
          { id: "admtest", text: { en: "Register for any admissions test your course needs (e.g. TMUA, ESAT, LNAT, UCAT)", vi: "Đăng ký bài thi tuyển sinh nếu ngành yêu cầu (ví dụ TMUA, ESAT, LNAT, UCAT)" } },
        ],
      },
      {
        title: { en: "Application", vi: "Hồ sơ" },
        steps: [
          { id: "ucas", text: { en: "Create your UCAS account and add your five choices", vi: "Tạo tài khoản UCAS và thêm 5 lựa chọn" } },
          { id: "ps", text: { en: "Write the personal statement about why you want to study the subject", vi: "Viết personal statement về lý do bạn muốn học ngành đó" } },
          { id: "predicted", text: { en: "Ask your school for predicted grades and a reference", vi: "Nhờ trường gửi điểm dự đoán (predicted grades) và thư giới thiệu (reference)" } },
          { id: "interview", text: { en: "Prepare for interviews if your course holds them", vi: "Chuẩn bị phỏng vấn nếu ngành có phỏng vấn" } },
        ],
      },
      {
        title: { en: "Money and visa", vi: "Tài chính và visa" },
        steps: [
          { id: "firm", text: { en: "Choose a firm and an insurance offer in UCAS", vi: "Chọn trường chính (firm) và trường dự phòng (insurance) trên UCAS" } },
          { id: "cas", text: { en: "Get your CAS from the university after you meet the offer conditions", vi: "Nhận CAS từ trường sau khi đạt điều kiện của thư mời" } },
          { id: "visa", text: { en: "Apply for the Student visa with proof of funds and pay the health surcharge", vi: "Xin visa du học (Student visa) kèm chứng minh tài chính và đóng phí y tế (IHS)" } },
        ],
      },
    ],
    links: [
      { label: "UCAS", href: "https://www.ucas.com" },
      { label: "UK Student visa", href: "https://www.gov.uk/student-visa" },
    ],
  },
  {
    id: "de",
    flag: "🇩🇪",
    name: { en: "Germany", vi: "Đức" },
    intro: {
      en: "Public universities charge little or no tuition. Applicants with a Vietnamese school diploma need an APS certificate, and usually a Studienkolleg or some university study first.",
      vi: "Đại học công gần như miễn học phí. Học sinh có bằng THPT Việt Nam cần chứng chỉ APS, và thường phải học Studienkolleg (dự bị) hoặc học đại học ở Việt Nam một thời gian trước.",
    },
    groups: [
      {
        title: { en: "Research", vi: "Tìm hiểu" },
        steps: [
          { id: "access", text: { en: "Check on uni-assist or anabin whether your diploma gives direct access or you need Studienkolleg", vi: "Kiểm tra trên uni-assist hoặc anabin xem bằng của bạn được vào thẳng hay phải học Studienkolleg" }, note: { en: "Studienkolleg ends with the Feststellungsprüfung exam.", vi: "Studienkolleg kết thúc bằng kỳ thi Feststellungsprüfung." } },
          { id: "language", text: { en: "Decide on German-taught or English-taught programs", vi: "Chọn chương trình học bằng tiếng Đức hay tiếng Anh" } },
          { id: "portal", text: { en: "Find out whether each university uses uni-assist or its own portal", vi: "Tìm hiểu trường nộp qua uni-assist hay cổng riêng của trường" } },
        ],
      },
      {
        title: { en: "Certificates", vi: "Chứng chỉ" },
        steps: [
          { id: "aps", text: { en: "Apply for the APS certificate (Academic Evaluation Centre, German Embassy Hanoi)", vi: "Làm chứng chỉ APS (Phòng Kiểm tra Học thuật, Đại sứ quán Đức tại Hà Nội)" }, note: { en: "Required for bachelor’s and Studienkolleg applicants with Vietnamese qualifications, and before the visa.", vi: "Bắt buộc với người nộp hệ cử nhân và Studienkolleg có bằng cấp Việt Nam, và trước khi xin visa." } },
          { id: "german", text: { en: "Reach the German level you need (e.g. B1 for Studienkolleg; TestDaF or DSH for German-taught degrees)", vi: "Đạt trình độ tiếng Đức cần thiết (ví dụ B1 cho Studienkolleg; TestDaF hoặc DSH cho chương trình tiếng Đức)" } },
          { id: "english", text: { en: "For English-taught programs, take IELTS or TOEFL", vi: "Với chương trình tiếng Anh: thi IELTS hoặc TOEFL" } },
        ],
      },
      {
        title: { en: "Application", vi: "Hồ sơ" },
        steps: [
          { id: "docs", text: { en: "Prepare certified copies and translations of your diploma and transcripts", vi: "Chuẩn bị bản sao công chứng và bản dịch bằng tốt nghiệp, học bạ" } },
          { id: "apply", text: { en: "Submit applications before each deadline (often 15 July for the winter semester; earlier for many Studienkollegs)", vi: "Nộp hồ sơ trước hạn của từng trường (thường 15/7 cho kỳ mùa đông; nhiều Studienkolleg có hạn sớm hơn)" } },
          { id: "motivation", text: { en: "Write a motivation letter and CV if the program asks for them", vi: "Viết thư động lực và CV nếu chương trình yêu cầu" } },
        ],
      },
      {
        title: { en: "Money and visa", vi: "Tài chính và visa" },
        steps: [
          { id: "blocked", text: { en: "Open a blocked account (Sperrkonto) with the amount the embassy currently requires", vi: "Mở tài khoản phong toả (Sperrkonto) với số tiền Đại sứ quán đang yêu cầu" } },
          { id: "visa", text: { en: "Book the student visa appointment early; appointments fill up fast", vi: "Đặt lịch xin visa du học sớm vì lịch thường kín" } },
          { id: "insurance", text: { en: "Arrange German health insurance", vi: "Mua bảo hiểm y tế tại Đức" } },
        ],
      },
    ],
    links: [
      { label: "uni-assist", href: "https://www.uni-assist.de/en/" },
      { label: "APS Hanoi (German Embassy)", href: "https://vietnam.diplo.de" },
      { label: "DAAD", href: "https://www.daad.de/en/" },
    ],
  },
  {
    id: "be",
    flag: "🇧🇪",
    name: { en: "Belgium", vi: "Bỉ" },
    intro: {
      en: "You apply directly to each university. Rules differ between Dutch-speaking Flanders (KU Leuven, Ghent, VUB…) and the French-speaking community (UCLouvain, ULB, ULiège…).",
      vi: "Nộp thẳng vào từng trường. Quy định khác nhau giữa vùng nói tiếng Hà Lan (Flanders: KU Leuven, Ghent, VUB…) và cộng đồng nói tiếng Pháp (UCLouvain, ULB, ULiège…).",
    },
    groups: [
      {
        title: { en: "Research", vi: "Tìm hiểu" },
        steps: [
          { id: "community", text: { en: "Decide between Flemish and French-speaking universities, and the teaching language", vi: "Chọn trường vùng Flanders hay vùng nói tiếng Pháp, và ngôn ngữ giảng dạy" } },
          { id: "deadlines", text: { en: "Note the non-EU deadline of each university (often between March and May)", vi: "Ghi lại hạn nộp cho sinh viên ngoài EU của từng trường (thường từ tháng 3 đến tháng 5)" } },
          { id: "restricted", text: { en: "If you want medicine or dentistry, check the entrance exam and non-EU quotas", vi: "Nếu muốn học Y hoặc Nha: tìm hiểu kỳ thi đầu vào và chỉ tiêu cho sinh viên ngoài EU" } },
        ],
      },
      {
        title: { en: "Diploma equivalence", vi: "Công nhận văn bằng" },
        steps: [
          { id: "equivFr", text: { en: "French-speaking universities: request diploma equivalence from the Wallonia-Brussels Federation", vi: "Trường nói tiếng Pháp: nộp hồ sơ công nhận tương đương bằng THPT tại Fédération Wallonie-Bruxelles" }, note: { en: "Requests are accepted from 15 November to 15 July before the year you start. Some universities want proof earlier (ULB: 31 March for students who already graduated).", vi: "Nhận hồ sơ từ 15/11 đến 15/7 trước năm nhập học. Một số trường cần bằng chứng sớm hơn (ULB: 31/3 với người đã tốt nghiệp)." } },
          { id: "equivNl", text: { en: "Flemish universities: follow each university’s instructions for foreign diplomas", vi: "Trường vùng Flanders: làm theo hướng dẫn của từng trường cho bằng nước ngoài" } },
          { id: "language", text: { en: "Get the language certificate the program needs (Dutch, French or English)", vi: "Lấy chứng chỉ ngôn ngữ chương trình yêu cầu (tiếng Hà Lan, Pháp hoặc Anh)" } },
        ],
      },
      {
        title: { en: "Application", vi: "Hồ sơ" },
        steps: [
          { id: "apply", text: { en: "Apply online to each university and pay the application fee", vi: "Nộp hồ sơ trực tuyến vào từng trường và đóng phí xét hồ sơ" } },
          { id: "oneFr", text: { en: "In the French-speaking community, send only one application in total", vi: "Ở cộng đồng nói tiếng Pháp, chỉ được nộp một hồ sơ duy nhất" }, note: { en: "Applying to several French-community institutions can get all your applications refused.", vi: "Nộp nhiều trường thuộc cộng đồng nói tiếng Pháp có thể bị từ chối tất cả." } },
          { id: "docs", text: { en: "Prepare translated diploma, transcripts and a motivation letter", vi: "Chuẩn bị bằng, học bạ đã dịch và thư động lực" } },
        ],
      },
      {
        title: { en: "Money and visa", vi: "Tài chính và visa" },
        steps: [
          { id: "fee", text: { en: "Pay the registration fee to confirm your place", vi: "Đóng phí đăng ký học để giữ chỗ" } },
          { id: "funds", text: { en: "Prepare proof of funds for the long-stay student visa", vi: "Chuẩn bị chứng minh tài chính cho visa du học dài hạn" } },
          { id: "visa", text: { en: "Apply for the visa as soon as you get the admission letter", vi: "Xin visa ngay khi có thư nhập học" } },
        ],
      },
    ],
    links: [
      { label: "Study in Flanders", href: "https://www.studyinflanders.be" },
      { label: "Study in Belgium (FWB)", href: "https://www.studyinbelgium.be" },
      { label: "Équivalences FWB", href: "https://equivalences.cfwb.be" },
    ],
  },
];
