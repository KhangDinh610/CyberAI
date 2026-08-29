import { BankHotline, OfficialAuthorityContact, IncidentReportFormData } from '../types/emergency';

export const OFFICIAL_AUTHORITIES: OfficialAuthorityContact[] = [
  {
    id: 'a05_police',
    name: 'Cục An ninh mạng và phòng, chống tội phạm công nghệ cao (A05) - Bộ Công An',
    department: 'Cơ quan chỉ đạo quốc gia về an ninh mạng',
    hotline: '069.234.8560',
    email: 'contact@a05.bocongan.gov.vn',
    address: '47 Phạm Văn Đồng, Mai Dịch, Cầu Giấy, Hà Nội',
    portalUrl: 'https://bocongan.gov.vn',
    description: 'Tiếp nhận tin báo, tố giác tội phạm lừa đảo công nghệ cao, giả danh cơ quan tư pháp, lừa đảo chiếm đoạt tài sản qua không gian mạng.',
    badge: 'Bộ Công An'
  },
  {
    id: 'pa05_hcm',
    name: 'Phòng An ninh mạng & Phòng chống tội phạm công nghệ cao (PA05) - CATP Hồ Chí Minh',
    department: 'Công an TP. Hồ Chí Minh',
    hotline: '028.3841.4888',
    email: 'pa05.catphcm@gmail.com',
    address: '268 Trần Hưng Đạo, P. Nguyễn Cư Trinh, Quận 1, TP. Hồ Chí Minh',
    portalUrl: 'https://congan.hochiminhcity.gov.vn',
    description: 'Tiếp nhận tố giác tội phạm trực tiếp và qua đường dây nóng khu vực phía Nam.',
    badge: 'Công an TP.HCM'
  },
  {
    id: 'pa05_hn',
    name: 'Phòng An ninh mạng & Phòng chống tội phạm công nghệ cao (PA05) - CATP Hà Nội',
    department: 'Công an TP. Hà Nội',
    hotline: '069.219.4140',
    email: 'pa05@congan.hanoi.gov.vn',
    address: '87 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội',
    portalUrl: 'https://congan.hanoi.gov.vn',
    description: 'Tiếp nhận xử lý khẩn cấp các vụ án lừa đảo công nghệ cao tại thủ đô Hà Nội.',
    badge: 'Công an Hà Nội'
  },
  {
    id: 'ais_cert',
    name: 'Cục An toàn thông tin (AIS) - Cổng Không Gian Mạng Quốc Gia',
    department: 'Bộ Thông tin & Truyền thông',
    hotline: '1800.5656',
    email: 'ais@mic.gov.vn',
    address: '115 Trần Duy Hưng, Cầu Giấy, Hà Nội',
    portalUrl: 'https://khonggianmang.vn',
    description: 'Tra cứu website lừa đảo, tên miền độc hại, phản ánh tin nhắn rác/cuộc gọi rác qua đầu số 156 / 5656.',
    badge: 'AIS / VNCERT'
  }
];

export const VIETNAM_BANKS_DIRECTORY: BankHotline[] = [
  {
    id: 'vcb',
    bankCode: 'VCB',
    bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam',
    shortName: 'Vietcombank',
    hotline: '1900545413',
    hotlineSecondary: '02438243524',
    website: 'https://vietcombank.com.vn',
    appLockGuide: 'Mở VCB Digibank -> Cài đặt -> Khóa thẻ khẩn cấp / Khóa dịch vụ VCB Digibank',
    logoColor: '#005a3c',
    isPopular: true
  },
  {
    id: 'tcb',
    bankCode: 'TCB',
    bankName: 'Ngân hàng TMCP Kỹ thương Việt Nam',
    shortName: 'Techcombank',
    hotline: '1800588822',
    hotlineSecondary: '02439446699',
    website: 'https://techcombank.com',
    appLockGuide: 'Mở Techcombank Mobile -> Quản lý thẻ -> Khóa thẻ tức thì / Đổi mật khẩu',
    logoColor: '#e31b23',
    isPopular: true
  },
  {
    id: 'mbb',
    bankCode: 'MB',
    bankName: 'Ngân hàng TMCP Quân đội',
    shortName: 'MBBank',
    hotline: '1900545426',
    hotlineSecondary: '02437674050',
    website: 'https://mbbank.com.vn',
    appLockGuide: 'Mở MBBank App -> Dịch vụ thẻ -> Khóa thẻ khẩn cấp / Tạm ngừng Mobile Banking',
    logoColor: '#002060',
    isPopular: true
  },
  {
    id: 'bidv',
    bankCode: 'BIDV',
    bankName: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam',
    shortName: 'BIDV',
    hotline: '19009247',
    hotlineSecondary: '02422200588',
    website: 'https://bidv.com.vn',
    appLockGuide: 'Mở SmartBanking -> Dịch vụ thẻ -> Khóa thẻ / Liên hệ tổng đài khóa khẩn cấp',
    logoColor: '#0b522b',
    isPopular: true
  },
  {
    id: 'ctg',
    bankCode: 'CTG',
    bankName: 'Ngân hàng TMCP Công thương Việt Nam',
    shortName: 'VietinBank',
    hotline: '1900558868',
    hotlineSecondary: '02439418868',
    website: 'https://vietinbank.vn',
    appLockGuide: 'Mở iPay -> Dịch vụ thẻ -> Khóa thẻ khẩn cấp',
    logoColor: '#00529c',
    isPopular: true
  },
  {
    id: 'agribank',
    bankCode: 'VBA',
    bankName: 'Ngân hàng Nông nghiệp & Phát triển Nông thôn',
    shortName: 'Agribank',
    hotline: '1900558818',
    hotlineSecondary: '02432053205',
    website: 'https://agribank.com.vn',
    appLockGuide: 'Mở Agribank E-Mobile Banking -> Khóa thẻ / Gọi hotline phong tỏa tài khoản',
    logoColor: '#962b32',
    isPopular: true
  },
  {
    id: 'tpb',
    bankCode: 'TPB',
    bankName: 'Ngân hàng TMCP Tiên Phong',
    shortName: 'TPBank',
    hotline: '1900585885',
    hotlineSecondary: '02437683683',
    website: 'https://tpb.vn',
    appLockGuide: 'Mở TPBank Mobile -> Quản lý thẻ -> Khóa thẻ / Chặn giao dịch trực tuyến',
    logoColor: '#5c2d91',
    isPopular: true
  },
  {
    id: 'vpb',
    bankCode: 'VPB',
    bankName: 'Ngân hàng TMCP Việt Nam Thịnh Vượng',
    shortName: 'VPBank',
    hotline: '1900545415',
    hotlineSecondary: '02439288880',
    website: 'https://vpbank.com.vn',
    appLockGuide: 'Mở VPBank NEO -> Quản lý thẻ -> Khóa thẻ hoặc bật chế độ bảo vệ khẩn cấp',
    logoColor: '#00904a',
    isPopular: true
  },
  {
    id: 'acb',
    bankCode: 'ACB',
    bankName: 'Ngân hàng TMCP Á Châu',
    shortName: 'ACB',
    hotline: '1900545486',
    hotlineSecondary: '02838247247',
    website: 'https://acb.com.vn',
    appLockGuide: 'Mở ACB ONE -> Thẻ -> Khóa thẻ / Gọi 1900 545486 để ngắt phiên đăng nhập',
    logoColor: '#0054a6',
    isPopular: true
  },
  {
    id: 'stb',
    bankCode: 'STB',
    bankName: 'Ngân hàng TMCP Sài Gòn Thương Tín',
    shortName: 'Sacombank',
    hotline: '1800585888',
    hotlineSecondary: '02835266060',
    website: 'https://sacombank.com.vn',
    appLockGuide: 'Mở Sacombank Pay -> Quản lý thẻ -> Khóa thẻ tức thì',
    logoColor: '#004a99',
    isPopular: true
  },
  {
    id: 'vib',
    bankCode: 'VIB',
    bankName: 'Ngân hàng TMCP Quốc tế Việt Nam',
    shortName: 'VIB',
    hotline: '18008180',
    hotlineSecondary: '02462585858',
    website: 'https://vib.com.vn',
    appLockGuide: 'Mở MyVIB -> Thẻ -> Khóa thẻ / Chặn thanh toán E-commerce',
    logoColor: '#005f9e',
    isPopular: true
  },
  {
    id: 'hdb',
    bankCode: 'HDB',
    bankName: 'Ngân hàng TMCP Phát triển TP.HCM',
    shortName: 'HDBank',
    hotline: '19006060',
    hotlineSecondary: '02862915916',
    website: 'https://hdbank.com.vn',
    appLockGuide: 'Mở HDBank Mobile -> Dịch vụ thẻ -> Khóa thẻ',
    logoColor: '#d6001c'
  },
  {
    id: 'msb',
    bankCode: 'MSB',
    bankName: 'Ngân hàng TMCP Hàng Hải Việt Nam',
    shortName: 'MSB',
    hotline: '19006083',
    hotlineSecondary: '02439445566',
    website: 'https://msb.com.vn',
    appLockGuide: 'Mở MSB mBank -> Thẻ -> Tạm khóa thẻ',
    logoColor: '#f37021'
  },
  {
    id: 'ocb',
    bankCode: 'OCB',
    bankName: 'Ngân hàng TMCP Phương Đông',
    shortName: 'OCB',
    hotline: '18006678',
    hotlineSecondary: '02836220139',
    website: 'https://ocb.com.vn',
    appLockGuide: 'Mở OCB OMNI -> Thẻ -> Khóa thẻ',
    logoColor: '#008751'
  },
  {
    id: 'shb',
    bankCode: 'SHB',
    bankName: 'Ngân hàng TMCP Sài Gòn - Hà Nội',
    shortName: 'SHB',
    hotline: '1800588856',
    hotlineSecondary: '02462754332',
    website: 'https://shb.com.vn',
    appLockGuide: 'Mở SHB Mobile -> Quản lý thẻ -> Khóa thẻ',
    logoColor: '#f26522'
  }
];

export const KNOWN_FRAUD_PATTERNS = [
  {
    id: 'police_investigation',
    name: 'Giả danh Cơ quan Công an / Viện kiểm sát',
    signals: [
      'Gọi điện xưng là cán bộ công an phụ trách đường dây rửa tiền, buôn ma túy lớn',
      'Yêu cầu kết bạn Zalo/Telegram để gửi "Lệnh bắt giữ / Quyết định khởi tố" đóng dấu đỏ giả mạo',
      'Yêu cầu người bị hại chuyển toàn bộ tiền vào "Tài khoản bảo đảm / Tài khoản thanh tra của Bộ Công an"',
      'Đe dọa tuyệt đối không được nói cho người thân, luật sư nếu không sẽ bắt giam ngay lập tức'
    ],
    ruleOfLaw: 'Cơ quan Công an, Tòa án, Viện kiểm sát TUYỆT ĐỐI KHÔNG làm việc qua điện thoại, không gửi lệnh bắt qua Zalo/Telegram và KHÔNG CÓ "tài khoản thanh tra" để yêu cầu người dân chuyển tiền!'
  },
  {
    id: 'bec_ceo_fraud',
    name: 'Lừa đảo Kế toán / Giả mạo Lãnh đạo (BEC - Business Email Compromise)',
    signals: [
      'Email hoặc tin nhắn Telegram/WhatsApp từ "Sếp" yêu cầu chuyển khoản gấp cho hợp đồng mật/đối tác mới',
      'Tài khoản email dùng domain mạo danh gần giống (typosquatting: ví dụ @congty-corp.vn thay vì @congty.vn)',
      'Tạo áp lực thời gian: "Đang họp gấp với đối tác quan trọng, chuyển ngay 200 triệu rồi bổ sung chứng từ sau"',
      'Sử dụng công nghệ Deepfake Voice gọi điện thoại giả giọng sếp trong 5-10 giây đầu để tạo lòng tin'
    ],
    ruleOfLaw: 'Quy tắc 2 kênh xác thực (Dual-Channel Verification): Luôn gọi điện trực tiếp qua số di động nội bộ đã lưu hoặc xác nhận trực tiếp trước khi duyệt mọi lệnh chuyển tiền bất thường!'
  },
  {
    id: 'tax_public_service_apk',
    name: 'Cài đặt App giả mạo Dịch vụ công / Cổng thuế (.APK độc hại)',
    signals: [
      'Kẻ gian gọi điện hướng dẫn cập nhật thông tin Căn cước công dân VNeID mức 2 hoặc nộp hồ sơ giảm thuế',
      'Gửi link website giả mạo (dichvucong-gov.vip, tongcuc-thue.cc) hướng dẫn tải file .APK về điện thoại Android',
      'Yêu cầu cấp quyền "Trợ năng" (Accessibility Service) cho app để chiếm quyền điều khiển từ xa',
      'Âm thầm đọc mã OTP ngân hàng, tự động chuyển sạch tiền trong tài khoản khi nạn nhân không hay biết'
    ],
    ruleOfLaw: 'Chỉ cài đặt ứng dụng từ Google Play Store hoặc Apple App Store chính thức. Cơ quan nhà nước KHÔNG BAO GIỜ hướng dẫn người dân tải file APK từ trang web lạ!'
  }
];

export const generateA05ReportDocument = (data: IncidentReportFormData): string => {
  const dateObj = new Date();
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();

  return `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
-----------------***-----------------

Hà Nội / TP.HCM, ngày ${day} tháng ${month} năm ${year}

ĐƠN TỐ GIÁC TỘI PHẠM
(V/v: Hành vi lừa đảo chiếm đoạt tài sản trên không gian mạng)

Kính gửi: 
- Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05) - Bộ Công An
- Cơ quan Cảnh sát Điều tra Công an Quận/Huyện/Tỉnh: ........................................

I. THÔNG TIN NGƯỜI LÀM ĐƠN (NGƯỜI BỊ HẠI):
- Họ và tên: ${data.victimName || '............................................................'}
- Năm sinh: ............    Số CCCD/CMND: ${data.victimCitizenId || '................................'}
- Số điện thoại liên hệ: ${data.victimPhone || '................................................'}
- Địa chỉ thường trú: ${data.victimAddress || '...................................................'}
- Email: ${data.victimEmail || '............................................................'}

II. THÔNG TIN ĐỐI TƯỢNG VÀ PHƯƠNG THỨC LỪA ĐẢO:
- Hình thức tội phạm: ${data.fraudType || 'Lừa đảo chiếm đoạt tài sản công nghệ cao'}
- Thời gian xảy ra vụ việc: ${data.incidentDateTime || '........................................'}
- Số điện thoại đối tượng sử dụng: ${data.suspectPhone || 'Chưa rõ'}
- Tài khoản ngân hàng đối tượng thụ hưởng:
  + Tên ngân hàng: ${data.suspectBankName || '................................................'}
  + Số tài khoản: ${data.suspectBankAccount || '.............................................'}
  + Chủ tài khoản thụ hưởng: ${data.suspectAccountHolder || '...................................'}
- Đường link / Ứng dụng độc hại đối tượng sử dụng: ${data.suspectUrlOrApp || 'Không có'}
- Tổng số tiền bị chiếm đoạt: ${data.lossAmountVnd ? `${data.lossAmountVnd} VNĐ` : '.............................. VNĐ'}

III. TÓM TẮT DIỄN BIẾN SỰ VIỆC:
${data.incidentSummary || 'Vào thời gian nêu trên, đối tượng đã tiếp cận và sử dụng các thủ đoạn thao túng tâm lý, công nghệ cao để chiếm đoạt tài sản của tôi.'}

IV. DANH MỤC TÀI LIỆU, CHỨNG CỨ KÈM THEO:
1. Bản sao Căn cước công dân của người làm đơn.
2. Bản sao kê tài khoản ngân hàng thể hiện giao dịch chuyển tiền cho đối tượng.
3. Ảnh chụp màn hình tin nhắn trao đổi (Zalo/Telegram/SMS/Facebook) và lịch sử cuộc gọi.
4. Tài liệu bóc tách chứng cứ kỹ thuật số (IOCs do CyberGuard AI Copilot phân tích).
${data.evidenceList?.map((e, idx) => `${idx + 5}. ${e}`).join('\n') || ''}

V. YÊU CẦU GIẢI QUYẾT:
Căn cứ Điều 144, Điều 145 Bộ luật Tố tụng Hình sự năm 2015 và Điều 174 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung 2017) về Tội lừa đảo chiếm đoạt tài sản;
Tôi kính đề nghị Quý Cơ quan tiếp nhận đơn, tiến hành xác minh, khởi tố vụ án hình sự và truy tìm đối tượng để xử lý nghiêm minh theo quy định của pháp luật, thu hồi tài sản hoàn trả cho tôi.

Tôi cam đoan những nội dung trình bày trên đây là hoàn toàn đúng sự thật và chịu mọi trách nhiệm trước pháp luật về lời khai của mình.

                      NGƯỜI LÀM ĐƠN
                   (Ký và ghi rõ họ tên)



                   ${data.victimName || '................................'}`;
};
