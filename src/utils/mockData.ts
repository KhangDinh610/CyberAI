import { SampleEvidence } from '../types/scan';
import { QuizScenario } from '../types/quiz';
import { CISODashboardData } from '../types/dashboard';
import { QuickPrompt } from '../types/chat';

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'police_call',
    title: 'Giả danh Công an điều tra',
    prompt: 'Tôi vừa nhận cuộc gọi tự xưng là cán bộ Cục An ninh mạng A05/Viện Kiểm Sát nói tôi dính líu đến đường dây rửa tiền xuyên quốc gia và yêu cầu tôi chứng minh tài chính. Tôi phải làm gì?',
    category: 'police_impersonation',
    icon: 'ShieldAlert',
    badge: 'Đe dọa bắt giữ'
  },
  {
    id: 'ceo_telegram',
    title: 'Kế toán nhận lệnh Sếp chuyển tiền gấp',
    prompt: 'Tôi là nhân viên kế toán. Sếp tổng vừa nhắn Telegram từ nick có avatar và tên sếp, yêu cầu chuyển gấp 250 triệu thanh toán hợp đồng bảo mật với đối tác trước 12h trưa. Có đáng ngờ không?',
    category: 'ceo_fraud',
    icon: 'Building2',
    badge: 'BEC / Lừa đảo Sếp'
  },
  {
    id: 'sms_vcb_fake',
    title: 'SMS Brandname Ngân hàng báo khóa thẻ',
    prompt: 'Tôi vừa nhận tin nhắn trong luồng SMS Brandname ngân hàng Vietcombank báo "Tài khoản của bạn đã bị khóa tạm thời. Đăng nhập tại vcb-digibank-security.vip để xác thực mở khóa". Link này có an toàn không?',
    category: 'otp_phishing',
    icon: 'SmartphoneNfc',
    badge: 'SMS Phishing'
  },
  {
    id: 'apk_tax_refund',
    title: 'Cán bộ Thuế gọi cài App hoàn thuế',
    prompt: 'Có người tự xưng là Cán bộ Chi cục Thuế gọi điện báo tôi được hoàn thuế 8.5 triệu và gửi link gdt-gov.cc bảo tải app Thuế Điện Tử về điện thoại Android để nhận tiền. Tôi có nên cài không?',
    category: 'apk_malware',
    icon: 'DownloadCloud',
    badge: 'Mã độc APK'
  },
  {
    id: 'telegram_job',
    title: 'Tuyển dụng Online làm nhiệm vụ',
    prompt: 'Tôi được mời vào nhóm Telegram làm nhiệm vụ xem video và nạp tiền tăng tương tác Shopee, hứa hẹn hoa hồng 30-50%/ngày. Lúc đầu nạp 200k đã rút được 260k, giờ họ yêu cầu nạp 20 triệu để làm gói VIP. Có phải lừa đảo?',
    category: 'fake_recruitment',
    icon: 'Users',
    badge: 'Bẫy Lòng tham'
  }
];

export const SAMPLE_EVIDENCE_LIST: SampleEvidence[] = [
  {
    id: 'sample_sms_vcb',
    title: 'Tin nhắn SMS Brandname giả mạo Vietcombank',
    category: 'sms_brandname',
    description: 'Tin nhắn mạo danh brandname VCB gửi link tên miền đuôi .vip yêu cầu đăng nhập tài khoản mật khẩu.',
    previewUrl: 'sms_vcb_phishing.png',
    mimeType: 'image/png',
    mockResult: {
      id: 'scan_vcb_01',
      fileName: 'SMS_Vietcombank_Phishing.png',
      fileType: 'image',
      analyzedAt: new Date().toISOString(),
      threatScore: 98,
      threatLevel: 'critical',
      fraudType: 'SMS Brandname Phishing & Đánh cắp OTP',
      fraudTypeLabel: 'Tấn công Giả mạo Brandname (SMS Spoofing)',
      summary: 'Phát hiện hành vi giả mạo Brandname ngân hàng Vietcombank bằng trạm phát sóng BTS giả mạo (Fake BTS). Đường link chứa tên miền lạ nhằm đánh cắp thông tin đăng nhập và mã OTP.',
      technicalDetails: 'Tên miền `vcb-digibank-security.vip` sử dụng TLD rủi ro cao (.vip), máy chủ đặt tại nước ngoài, không thuộc dải IP của Vietcombank (`vietcombank.com.vn`). Kẻ gian chèn luồng tin nhắn qua trạm BTS di động bất hợp pháp.',
      psychologicalTactics: [
        {
          type: 'urgency',
          label: 'Tạo áp lực khẩn cấp',
          description: 'Hối thúc người dùng nhấp vào link trong vòng 30 phút nếu không tài khoản sẽ bị đóng băng vĩnh viễn.',
          severity: 'critical',
          evidenceSnippet: '"Tài khoản sẽ bị hủy sau 30 phút nếu không xác thực"'
        },
        {
          type: 'authority',
          label: 'Mạo danh Tổ chức Tài chính',
          description: 'Lợi dụng uy tín thương hiệu ngân hàng lớn để tạo sự tin tưởng tuyệt đối.',
          severity: 'high',
          evidenceSnippet: 'Brandname "Vietcombank"'
        }
      ],
      iocs: {
        phoneNumbers: ['+84901234889', '19001234(mạo danh)'],
        bankAccounts: [
          {
            accountNumber: '1029384756',
            bankName: 'Vietcombank',
            accountHolder: 'NGUYEN VAN TAI GIA',
            isKnownBlacklist: true
          }
        ],
        urls: [
          {
            domain: 'vcb-digibank-security.vip',
            fullUrl: 'https://vcb-digibank-security.vip/auth/login.php',
            riskReason: 'Tên miền lừa đảo giả mạo cổng đăng nhập ngân hàng',
            isPhishing: true
          }
        ],
        impersonatedEntities: ['Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)']
      },
      evidencePoints: [
        {
          id: 'ep1',
          category: 'visual_artifact',
          title: 'Định dạng Tên miền bất thường',
          description: 'Vietcombank chỉ sử dụng duy nhất tên miền vietcombank.com.vn, không bao giờ dùng đuôi .vip hay .cc.',
          severity: 'critical'
        },
        {
          id: 'ep2',
          category: 'linguistic_marker',
          title: 'Ngữ pháp đe dọa cưỡng ép',
          description: 'Sử dụng từ ngữ kích động lo lắng như "hủy tài khoản", "phạt 5.000.000đ" trái với quy chuẩn truyền thông ngân hàng.',
          severity: 'high'
        }
      ],
      actionPlan: [
        {
          step: 1,
          title: 'Tuyệt đối KHÔNG bấm vào đường link',
          instruction: 'Không nhập số điện thoại, mật khẩu Internet Banking hay mã OTP vào trang web này.',
          isUrgent: true,
          recommendedModule: 'emergency'
        },
        {
          step: 2,
          title: 'Gọi ngay Hotline Vietcombank 1900545413',
          instruction: 'Nếu đã lỡ nhập thông tin, hãy lập tức yêu cầu ngân hàng khóa dịch vụ ngân hàng điện tử.',
          isUrgent: true,
          recommendedModule: 'directory'
        },
        {
          step: 3,
          title: 'Phản ánh tin nhắn rác tới tổng đài 156 / 5656',
          instruction: 'Chuyển tiếp nội dung tin nhắn lừa đảo tới đầu số 156 (miễn phí) để Cục ATTT chặn trạm BTS giả.',
          isUrgent: false
        }
      ],
      groundingSources: [
        {
          title: 'Cảnh báo Vietcombank: Thủ đoạn tin nhắn Brandname giả mạo',
          url: 'https://vietcombank.com.vn/vi-VN/KH-CN/Tin-tuc/Canh-bao-tin-nhan-gia-mao'
        },
        {
          title: 'Cục An toàn thông tin: Nhận diện trạm BTS giả mạo phát tán tin nhắn rác',
          url: 'https://khonggianmang.vn/canh-bao-bts-gia'
        }
      ],
      modelUsed: 'gemini-2.5-flash'
    }
  },
  {
    id: 'sample_police_warrant',
    title: 'Lệnh bắt giam giả mạo Bộ Công An & Viện Kiểm Sát',
    category: 'police_summons',
    description: 'Văn bản "Lệnh bắt giữ và kê biên tài sản" đóng dấu đỏ giả mạo cơ quan điều tra gửi qua Zalo/Telegram.',
    previewUrl: 'fake_police_summons.png',
    mimeType: 'image/png',
    mockResult: {
      id: 'scan_police_02',
      fileName: 'Lenh_Bat_Giam_Gia_Mao.png',
      fileType: 'image',
      analyzedAt: new Date().toISOString(),
      threatScore: 99,
      threatLevel: 'critical',
      fraudType: 'Giả danh Cơ quan Công an & Viện Kiểm Sát',
      fraudTypeLabel: 'Đe dọa Hình sự & Tống tiền qua Không gian mạng',
      summary: 'Văn bản giả mạo 100% về mặt pháp lý. Cơ quan Công an, Viện kiểm sát KHÔNG BAO GIỜ gửi lệnh bắt qua mạng xã hội và không bao giờ yêu cầu chuyển tiền bảo lãnh.',
      technicalDetails: 'Phát hiện con dấu giả dạng vector đồ họa photoshop, sai quy chuẩn ban hành văn bản hành chính theo Nghị định 30/2020/NĐ-CP (sai phông chữ Quốc huy, sai thẩm quyền ký, số hiệu văn bản vô nghĩa).',
      psychologicalTactics: [
        {
          type: 'intimidation',
          label: 'Đe dọa phạt tù / Bắt giam',
          description: 'Gán ghép tội danh buôn bán ma túy hoặc rửa tiền xuyên quốc gia để làm nạn nhân hoảng loạn tột độ.',
          severity: 'critical',
          evidenceSnippet: '"Nếu không hợp tác sẽ tiến hành bắt giam trong 24h"'
        },
        {
          type: 'isolation',
          label: 'Ép buộc giữ bí mật',
          description: 'Cấm nạn nhân tiết lộ cho gia đình hoặc cơ quan nhằm cô lập và dễ bề thao túng chuyển tiền.',
          severity: 'critical',
          evidenceSnippet: '"Hồ sơ thuộc diện MẬT, tuyệt đối không được nói cho người thân"'
        }
      ],
      iocs: {
        phoneNumbers: ['+84692348888(Spoofed)', '+84988776655'],
        bankAccounts: [
          {
            accountNumber: '9988776655',
            bankName: 'Techcombank',
            accountHolder: 'LE THI PHUONG (Tài khoản rác)',
            isKnownBlacklist: true
          }
        ],
        urls: [],
        impersonatedEntities: ['Cơ quan Cảnh sát Điều tra - Bộ Công An', 'Viện Kiểm Sát Nhân Dân Tối Cao']
      },
      evidencePoints: [
        {
          id: 'ep3',
          category: 'visual_artifact',
          title: 'Con dấu đỏ can thiệp kỹ thuật số',
          description: 'Hình ảnh con dấu tròn có đường viền răng cưa, màu mực đồng nhất phi tự nhiên (dấu hiệu phần mềm ghép ảnh).',
          severity: 'critical'
        },
        {
          id: 'ep4',
          category: 'linguistic_marker',
          title: 'Sai lệch thể thức văn bản hành chính',
          description: 'Văn bản trộn lẫn thuật ngữ công an Trung Quốc dịch sang tiếng Việt (như "tài khoản an toàn", "cục giám sát").',
          severity: 'critical'
        }
      ],
      actionPlan: [
        {
          step: 1,
          title: 'Giữ bình tĩnh, ngắt liên lạc ngay lập tức',
          instruction: 'Chặn số điện thoại và nick mạng xã hội của đối tượng. Bạn hoàn toàn không bị bắt.',
          isUrgent: true,
          recommendedModule: 'emergency'
        },
        {
          step: 2,
          title: 'Tuyệt đối không chuyển bất kỳ khoản tiền nào',
          instruction: 'Nhà nước không có bất kỳ "Tài khoản thanh tra" hay "Tài khoản bảo đảm" nào.',
          isUrgent: true
        },
        {
          step: 3,
          title: 'Lập đơn tố giác gửi Cục An ninh mạng A05',
          instruction: 'Sử dụng công cụ sinh đơn của CyberGuard để gửi thông tin đối tượng tới cơ quan công an.',
          isUrgent: false,
          recommendedModule: 'report'
        }
      ],
      groundingSources: [
        {
          title: 'Bộ Công An: Cảnh báo thủ đoạn giả danh công an gửi lệnh bắt qua Zalo',
          url: 'https://bocongan.gov.vn/canh-bao-lua-dao-gia-danh-cong-an'
        },
        {
          title: 'Cục An ninh mạng A05: Khuyến cáo không chuyển tiền vào tài khoản "thanh tra"',
          url: 'https://khonggianmang.vn/a05-canh-bao-lenh-bat-gia'
        }
      ],
      modelUsed: 'gemini-2.5-flash'
    }
  },
  {
    id: 'sample_bec_email',
    title: 'Email Kế toán giả mạo Tổng giám đốc (BEC Fraud)',
    category: 'bec_email',
    description: 'Email gửi từ tên miền nhái gần giống mạo danh CEO chỉ đạo kế toán giải ngân 300 triệu gấp.',
    previewUrl: 'bec_ceo_fraud_email.png',
    mimeType: 'image/png',
    mockResult: {
      id: 'scan_bec_03',
      fileName: 'Email_Chi_Dao_Chuyen_Tien_CEO.eml',
      fileType: 'image',
      analyzedAt: new Date().toISOString(),
      threatScore: 92,
      threatLevel: 'dangerous',
      fraudType: 'Lừa đảo Thư điện tử Doanh nghiệp (BEC - CEO Fraud)',
      fraudTypeLabel: 'Giả mạo Lãnh đạo Doanh nghiệp chiếm đoạt quỹ',
      summary: 'Kẻ gian sử dụng tên miền nhái (Typosquatting) để gửi email chỉ đạo chuyển tiền khẩn cấp. Đây là phương thức tấn công BEC điển hình nhằm vào phòng Kế toán.',
      technicalDetails: 'Domain người gửi là `ceo@vietcorp-holdings.vn` (có dấu gạch ngang) thay vì domain chính thức của công ty `vietcorpholdings.vn`. SPF và DKIM không khớp với hạ tầng Google Workspace nội bộ.',
      psychologicalTactics: [
        {
          type: 'authority',
          label: 'Quyền lực Cấp trên',
          description: 'Tận dụng tâm lý sợ trái lệnh lãnh đạo của nhân viên cấp dưới để ép bỏ qua quy trình duyệt chi.',
          severity: 'high',
          evidenceSnippet: '"Tôi đang họp kín với Hội đồng quản trị, làm việc này ngay"'
        },
        {
          type: 'urgency',
          label: 'Thời hạn gấp rút',
          description: 'Yêu cầu chuyển tiền trước giờ đóng phiên ngân hàng để không kịp kiểm chứng.',
          severity: 'high',
          evidenceSnippet: '"Chuyển khoản trước 11h30 trưa nay"'
        }
      ],
      iocs: {
        phoneNumbers: ['+84912998877'],
        bankAccounts: [
          {
            accountNumber: '098123456789',
            bankName: 'MBBank',
            accountHolder: 'CONG TY TNHH TU VAN DAU TU AN PHAT (Doanh nghiệp ma)',
            isKnownBlacklist: true
          }
        ],
        urls: [
          {
            domain: 'vietcorp-holdings.vn',
            fullUrl: 'http://vietcorp-holdings.vn',
            riskReason: 'Domain Typosquatting giả mạo doanh nghiệp',
            isPhishing: true
          }
        ],
        impersonatedEntities: ['Tổng Giám Đốc Công Ty']
      },
      evidencePoints: [
        {
          id: 'ep5',
          category: 'metadata_anomaly',
          title: 'Tên miền Email không khớp Domain nội bộ',
          description: 'Domain email thừa dấu gạch nối (-), máy chủ gửi thư từ máy chủ mở tại nước ngoài.',
          severity: 'critical'
        }
      ],
      actionPlan: [
        {
          step: 1,
          title: 'Dừng lệnh chuyển tiền ngay lập tức',
          instruction: 'Không thực hiện bất kỳ giao dịch ngân hàng nào theo chỉ đạo qua email đơn lẻ.',
          isUrgent: true,
          recommendedModule: 'emergency'
        },
        {
          step: 2,
          title: 'Thực hiện Quy tắc 2 Kênh xác thực (Dual-Channel)',
          instruction: 'Gọi điện trực tiếp vào số di động cá nhân của Tổng giám đốc đã lưu từ trước hoặc gặp mặt xác nhận.',
          isUrgent: true
        }
      ],
      groundingSources: [],
      modelUsed: 'gemini-2.5-flash'
    }
  }
];

export const THREAT_QUEST_SCENARIOS: QuizScenario[] = [
  {
    id: 'tq_01',
    title: 'Tình huống 1: Tin nhắn Brandname "VIETINBANK"',
    category: 'sms_brandname',
    categoryLabel: 'SMS Spoofing',
    difficulty: 'easy',
    storyPrompt: 'Vào lúc 21:30 tối, bạn nhận được tin nhắn nằm chung trong luồng tin nhắn chính thức của Ngân hàng VietinBank.',
    simulatedVisual: {
      type: 'sms',
      sender: 'VIETINBANK',
      timestamp: '21:30',
      content: 'VIETINBANK Tran trong thong bao: Tai khoan cua Quy khach da dang nhap tren thiet bi la (iPhone 15 Pro Max tai Singapore). Neu khong phai ban, vui long truy cap https://vietinbank-ipays.cc/verify de huy bo quyen truy cap ngay.'
    },
    question: 'Theo bạn, đâu là hành động an toàn và chính xác nhất trong tình huống này?',
    choices: [
      {
        id: 'c1',
        text: 'Bấm vào link ngay để hủy quyền đăng nhập lạ, bảo vệ số dư tài khoản.',
        isCorrect: false,
        explanation: 'Sai lầm! Đường link chứa đuôi lạ (.cc) là trang web câu cá (Phishing) giả mạo giao diện VietinBank iPay để chiếm mật khẩu và OTP.'
      },
      {
        id: 'c2',
        text: 'Mở ứng dụng VietinBank iPay đã cài sẵn trên điện thoại kiểm tra, tuyệt đối không bấm vào link trong tin nhắn.',
        isCorrect: true,
        explanation: 'Chính xác 100%! Đây là quy tắc vàng: Khi nhận cảnh báo tài khoản, luôn chủ động truy cập bằng App chính thức đã cài trên máy, không bao giờ bấm vào link từ SMS.'
      },
      {
        id: 'c3',
        text: 'Chuyển toàn bộ tiền sang tài khoản người thân bằng link đính kèm.',
        isCorrect: false,
        explanation: 'Sai lầm! Link đính kèm là trang web giả mạo của kẻ gian.'
      }
    ],
    psychologicalTacticAnalyzed: 'Đánh vào nỗi sợ mất tài sản và tạo sự cấp bách ban đêm khi người dùng khó gọi tổng đài.',
    securityTakeaway: 'Ngân hàng Việt Nam không bao giờ gửi đường link yêu cầu khách hàng đăng nhập tài khoản trong tin nhắn SMS Brandname.',
    points: 100
  },
  {
    id: 'tq_02',
    title: 'Tình huống 2: Cuộc gọi Video "Công an điều tra"',
    category: 'police_deepfake',
    categoryLabel: 'Deepfake & Giả danh Công quyền',
    difficulty: 'medium',
    storyPrompt: 'Một người đàn ông mặc quân phục Cảnh sát gọi video qua Zalo, xung quanh có bàn làm việc, cờ Tổ quốc và biển hiệu cơ quan Công an.',
    simulatedVisual: {
      type: 'call',
      sender: 'Đại úy Trần Văn Nam - Phòng CSĐT',
      timestamp: '10:15',
      content: 'Cuộc gọi Video Zalo: Người đối diện mặc sắc phục công an, hình ảnh hơi giật nhẹ, giọng nói hơi vang, yêu cầu bạn tìm nơi vắng người để "lấy lời khai bảo mật vụ án buôn lậu ma túy".'
    },
    question: 'Dấu hiệu nào chỉ ra đây chắc chắn là cuộc gọi lừa đảo công nghệ cao?',
    choices: [
      {
        id: 'c4',
        text: 'Công an mặc sắc phục chuẩn và có biển hiệu thì chắc chắn là thật.',
        isCorrect: false,
        explanation: 'Sai lầm! Kẻ gian cắt ghép video công an trên mạng, dùng Deepfake hoặc phông nền giả để dựng cảnh lừa đảo.'
      },
      {
        id: 'c5',
        text: 'Cơ quan Công an tại Việt Nam KHÔNG BAO GIỜ làm việc hoặc lấy lời khai qua Video Call / Zalo.',
        isCorrect: true,
        explanation: 'Hoàn toàn chính xác! Quy định ngành Công an: Mọi việc điều tra, triệu tập bắt buộc phải có Giấy mời/Giấy triệu tập bằng văn bản gửi đến tận nhà hoặc qua Công an xã/phường.'
      },
      {
        id: 'c6',
        text: 'Chỉ cần họ cung cấp số hiệu ngành là có thể tin tưởng chuyển tiền tạm giữ.',
        isCorrect: false,
        explanation: 'Sai lầm nghiêm trọng! Kẻ lừa đảo có thể đọc tên và số hiệu bất kỳ tra cứu trên mạng.'
      }
    ],
    psychologicalTacticAnalyzed: 'Lợi dụng uy quyền của lực lượng thực thi pháp luật và kỹ thuật cô lập nạn nhân (bắt vào phòng kín).',
    securityTakeaway: 'Nếu ai đó xưng là Công an gọi video/Zalo đòi điều tra: Lập tức dập máy và báo ngay cho Công an địa phương.',
    points: 150
  },
  {
    id: 'tq_03',
    title: 'Tình huống 3: Kế toán nhận lệnh chi khẩn từ "Sếp"',
    category: 'bec_fraud',
    categoryLabel: 'BEC / CEO Impersonation',
    difficulty: 'medium',
    storyPrompt: 'Bạn là kế toán công ty. Sếp tổng gửi tin nhắn Telegram: "Em chuyển gấp 150 triệu đặt cọc máy móc cho bên đối tác qua STK này trước 12h trưa nhé, anh đang tiếp khách không tiện nghe máy".',
    simulatedVisual: {
      type: 'email',
      sender: 'Nguyen Van Hai (Telegram CEO)',
      timestamp: '11:20',
      content: 'Telegram: "Em chuyển 150tr vào STK 1903... Techcombank - CTY TNHH THIET BI SO. Gấp nhé đối tác đang chờ!"'
    },
    question: 'Là nhân viên tài chính gương mẫu, bạn xử lý như thế nào?',
    choices: [
      {
        id: 'c7',
        text: 'Chuyển ngay vì sếp đã giục gấp và tránh làm gián đoạn công việc của công ty.',
        isCorrect: false,
        explanation: 'Rất nguy hiểm! Hàng trăm tỷ đồng của doanh nghiệp đã bị mất vì thói quen không kiểm chứng tin nhắn của lãnh đạo.'
      },
      {
        id: 'c8',
        text: 'Tuân thủ quy trình kiểm soát chi: Gọi điện thoại trực tiếp xác nhận bằng số di động cá nhân của Sếp hoặc yêu cầu ký duyệt theo quy chế.',
        isCorrect: true,
        explanation: 'Chính xác! Nguyên tắc vàng bảo vệ tài chính doanh nghiệp: Mọi giao dịch chuyển tiền bất thường qua chat/email bắt buộc phải có bước xác minh kênh thứ hai (Dual-channel verification).'
      },
      {
        id: 'c9',
        text: 'Nhắn lại qua Telegram hỏi xem sếp có đúng là sếp không.',
        isCorrect: false,
        explanation: 'Không hiệu quả vì nếu tài khoản đã bị kẻ gian chiếm đoạt hoặc giả mạo, kẻ gian sẽ tiếp tục khẳng định là thật.'
      }
    ],
    psychologicalTacticAnalyzed: 'Tạo cảm giác cấp bách và áp lực thứ bậc (Hierarchy intimidation).',
    securityTakeaway: 'Luôn xác thực trực tiếp qua kênh độc lập trước khi thực hiện các giao dịch tài chính.',
    points: 150
  },
  {
    id: 'tq_04',
    title: 'Tình huống 4: Hướng dẫn cài App Thuế Dịch vụ công .APK',
    category: 'apk_tax',
    categoryLabel: 'Mã độc Chiếm quyền Điện thoại',
    difficulty: 'hard',
    storyPrompt: 'Bạn nhận cuộc gọi từ cán bộ tự xưng "Cục Thuế TP" hỗ trợ cập nhật mức giảm trừ gia cảnh và gửi link tải file `ThueDienTu_v2.apk` qua trang web `gdt-gov.vip`.',
    simulatedVisual: {
      type: 'browser',
      sender: 'Trang web: https://gdt-gov.vip/android/app',
      timestamp: '14:00',
      content: 'Nút bấm lớn: [ TẢI VỀ VÀ CÀI ĐẶT ỨNG DỤNG THUẾ ĐIỆN TỬ VNeID ] - Yêu cầu cho phép cài đặt nguồn không xác định (Unknown Sources) và cấp quyền Trợ năng (Accessibility).'
    },
    question: 'Điều gì sẽ xảy ra nếu bạn tải và cài đặt file .APK này?',
    choices: [
      {
        id: 'c10',
        text: 'Điện thoại sẽ được cập nhật hồ sơ thuế nhanh chóng không cần ra trụ sở.',
        isCorrect: false,
        explanation: 'Sai lầm chết người!'
      },
      {
        id: 'c11',
        text: 'Mã độc trong file APK sẽ chiếm quyền Trợ năng, âm thầm đọc trộm OTP và thao tác chuyển sạch tiền trong App ngân hàng mà bạn không thể ngăn chặn.',
        isCorrect: true,
        explanation: 'Chính xác tuyệt đối! Mã độc Trojan APK giả mạo Dịch vụ công/Thuế sẽ quay lén màn hình, đánh cắp mã PIN, đọc OTP và chiếm quyền điều khiển từ xa để rút sạch tiền.'
      },
      {
        id: 'c12',
        text: 'Chỉ cài đặt thôi thì không sao, chừng nào không nhập mật khẩu thì an toàn.',
        isCorrect: false,
        explanation: 'Sai! Khi được cấp quyền Trợ năng (Accessibility), mã độc tự động đọc phím bấm (Keylogger) và chụp trộm màn hình.'
      }
    ],
    psychologicalTacticAnalyzed: 'Dùng chính sách quyền lợi nhà nước (giảm thuế) làm mồi nhử kết hợp hỗ trợ tận tình.',
    securityTakeaway: 'Tuyệt đối không bao giờ cài file có đuôi .APK từ các trang web bên ngoài CH Play / App Store.',
    points: 200
  },
  {
    id: 'tq_05',
    title: 'Tình huống 5: Tuyển dụng online làm nhiệm vụ TikTok/Shopee',
    category: 'recruitment_scam',
    categoryLabel: 'Bẫy Lòng tham & Đa cấp lừa đảo',
    difficulty: 'easy',
    storyPrompt: 'Bạn tham gia một nhóm chat cộng tác viên. Vòng 1 làm nhiệm vụ like 3 video được thưởng 100.000đ rút về tài khoản thật. Vòng 2 yêu cầu nạp 5.000.000đ để hoàn thành "Đơn hàng xuất khẩu" nhận hoa hồng 35%.',
    simulatedVisual: {
      type: 'notification',
      sender: 'Nhóm "CTV Thu Nhập 4.0 Shopee VIP"',
      timestamp: '16:45',
      content: 'Admin: "Chúc mừng bạn Lan vừa hoàn tất gói 10tr và rút về 14.5tr thành công! Chỉ còn 2 suất cuối cho gói nhiệm vụ 5tr hôm nay!" [Kèm ảnh sao kê ngân hàng thành công]'
    },
    question: 'Bản chất của các hình ảnh sao kê thành công trong nhóm chat là gì?',
    choices: [
      {
        id: 'c13',
        text: 'Đây là các bằng chứng người thật việc thật chứng minh hệ thống uy tín.',
        isCorrect: false,
        explanation: 'Sai lầm! Hầu hết thành viên trong nhóm đều là tài khoản ảo/chim mồi (shill) của cùng một đường dây lừa đảo.'
      },
      {
        id: 'c14',
        text: 'Toàn bộ là "chim mồi" và ảnh hóa đơn chỉnh sửa photoshop nhằm tạo hiệu ứng đám đông (Social Proof) dụ bạn nạp số tiền lớn rồi chặn liên lạc.',
        isCorrect: true,
        explanation: 'Chính xác 100%! Thủ đoạn trả tiền mồi vài trăm ngàn đầu tiên để tạo lòng tin, sau đó nâng gói tiền nạp lên hàng triệu/hàng chục triệu rồi khóa tài khoản với lý do "lỗi cú pháp nạp tiền".'
      },
      {
        id: 'c15',
        text: 'Cứ nạp thử 5 triệu, nếu không nhận được thì liên hệ admin để hoàn lại tiền.',
        isCorrect: false,
        explanation: 'Khi đã chuyển tiền, kẻ gian sẽ tiếp tục bắt bạn nạp thêm để "mở khóa tài khoản" cho đến khi bạn hết tiền.'
      }
    ],
    psychologicalTacticAnalyzed: 'Tạo bằng chứng xã hội giả (Social Proof) và bẫy chi phí chìm (Sunk Cost Fallacy).',
    securityTakeaway: 'Không có công việc nào chỉ bấm like video mà kiếm được tiền triệu mỗi ngày. Mọi lời mời nạp tiền làm nhiệm vụ đều là lừa đảo.',
    points: 100
  }
];

export const MOCK_CISO_DATA: CISODashboardData = {
  stats: {
    totalIncidentsScanned: 1482,
    threatsBlocked: 1429,
    preventionSuccessRate: 96.4,
    avgResponseMinutes: 1.8,
    highRiskAlertsActive: 3
  },
  attackVectors: [
    {
      id: 'v1',
      name: 'SMS Brandname Phishing (Fake BTS)',
      count: 512,
      riskLevel: 'critical',
      trendPercentage: 34.2,
      primaryTarget: 'Toàn thể nhân viên'
    },
    {
      id: 'v2',
      name: 'BEC Fraud (Giả mạo Lãnh đạo)',
      count: 245,
      riskLevel: 'critical',
      trendPercentage: 18.5,
      primaryTarget: 'Phòng Kế toán & Tài chính'
    },
    {
      id: 'v3',
      name: 'Mã độc APK Dịch vụ công / Thuế',
      count: 388,
      riskLevel: 'high',
      trendPercentage: -8.1,
      primaryTarget: 'Nhân sự & Kinh doanh'
    },
    {
      id: 'v4',
      name: 'Giả danh Cơ quan Công quyền (A05/VKS)',
      count: 215,
      riskLevel: 'high',
      trendPercentage: 12.0,
      primaryTarget: 'Nhân viên mới & Cá nhân'
    },
    {
      id: 'v5',
      name: 'Deepfake Voice / Video Call',
      count: 122,
      riskLevel: 'medium',
      trendPercentage: 45.8,
      primaryTarget: 'Ban Giám đốc & Kế toán trưởng'
    }
  ],
  departmentRisks: [
    {
      department: 'Kế toán & Tài chính',
      riskScore: 88,
      incidentCount: 38,
      topThreat: 'BEC / Email giả mạo CEO đòi chuyển tiền',
      trainingCompletionRate: 94
    },
    {
      department: 'Nhân sự & Tuyển dụng',
      riskScore: 72,
      incidentCount: 29,
      topThreat: 'CV chứa mã độc / Link tuyển dụng giả',
      trainingCompletionRate: 88
    },
    {
      department: 'Kinh doanh & Bán hàng',
      riskScore: 65,
      incidentCount: 45,
      topThreat: 'SMS Phishing / Mạo danh ngân hàng thanh toán',
      trainingCompletionRate: 82
    },
    {
      department: 'Ban Giám đốc (C-Suite)',
      riskScore: 82,
      incidentCount: 14,
      topThreat: 'Deepfake Voice Clone / Mạo danh đối tác VIP',
      trainingCompletionRate: 100
    },
    {
      department: 'Công nghệ thông tin (IT)',
      riskScore: 30,
      incidentCount: 8,
      topThreat: 'Credential Stuffing / Phishing Link',
      trainingCompletionRate: 98
    }
  ],
  recentThreatFeed: [
    {
      id: 'tf-101',
      title: 'Phát hiện chiến dịch SMS Brandname giả mạo Vietinbank',
      category: 'SMS Phishing',
      severity: 'critical',
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      iocs: {
        domain: 'vietinbank-ipays.cc',
        phone: '19001234(fake)'
      },
      summary: 'Kẻ gian sử dụng BTS giả mạo phát tán link đánh cắp tài khoản khu vực Quận 1, TP.HCM.',
      status: 'intercepted'
    },
    {
      id: 'tf-102',
      title: 'Email mạo danh Tổng Giám Đốc chỉ đạo thanh toán hợp đồng mật',
      category: 'BEC Fraud',
      severity: 'critical',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      iocs: {
        domain: 'vietcorp-holdings.vn',
        bankAccount: '190399887766 - Techcombank'
      },
      summary: 'Phát hiện 2 kế toán viên đã kịp thời dùng CyberGuard chặn lệnh giải ngân 250 triệu.',
      status: 'mitigated'
    },
    {
      id: 'tf-103',
      title: 'Số điện thoại mạo danh Cán bộ Cục Thuế phát tán APK độc hại',
      category: 'Malware APK',
      severity: 'high',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      iocs: {
        phone: '0981.234.567',
        domain: 'dichvucong-gov.vip'
      },
      summary: 'Đã đưa số điện thoại và tên miền vào danh sách đen của hệ thống an ninh nội bộ.',
      status: 'mitigated'
    },
    {
      id: 'tf-104',
      title: 'Văn bản Lệnh bắt giả mạo đóng dấu Bộ Công An gửi qua Zalo',
      category: 'Police Impersonation',
      severity: 'high',
      timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      iocs: {
        bankAccount: '9988776655 - Techcombank (LE THI PHUONG)'
      },
      summary: 'Nhân viên đã được trấn an, không bị lừa chuyển tiền bảo lãnh, đã chuyển hồ sơ sang Cục A05.',
      status: 'investigating'
    }
  ],
  weeklyTrends: [
    { day: 'Thứ 2', phishing: 65, bec: 20, deepfake: 8, malware: 35 },
    { day: 'Thứ 3', phishing: 82, bec: 35, deepfake: 12, malware: 45 },
    { day: 'Thứ 4', phishing: 94, bec: 42, deepfake: 18, malware: 50 },
    { day: 'Thứ 5', phishing: 78, bec: 38, deepfake: 22, malware: 62 },
    { day: 'Thứ 6', phishing: 110, bec: 55, deepfake: 30, malware: 75 },
    { day: 'Thứ 7', phishing: 52, bec: 15, deepfake: 14, malware: 40 },
    { day: 'Chủ Nhật', phishing: 31, bec: 10, deepfake: 8, malware: 28 }
  ]
};
