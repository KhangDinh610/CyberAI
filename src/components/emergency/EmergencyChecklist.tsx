import React, { useState } from 'react';
import { AlertOctagon, CheckSquare, Square, PhoneCall, Smartphone, Shield, ArrowRight } from 'lucide-react';

interface ScenarioChecklist {
  id: string;
  title: string;
  badge: string;
  color: string;
  steps: {
    id: string;
    action: string;
    detail: string;
    isUrgent: boolean;
  }[];
}

const EMERGENCY_SCENARIOS: ScenarioChecklist[] = [
  {
    id: 'money_transferred',
    title: 'Tôi vừa lỡ chuyển tiền vào tài khoản đối tượng lừa đảo',
    badge: 'Ưu tiên P0 - Giờ Vàng 5 Phút',
    color: 'border-red-500/40 bg-red-950/20 text-red-400',
    steps: [
      {
        id: 's1',
        action: 'Gọi ngay Hotline ngân hàng của bạn để yêu cầu TRA SOÁT & PHONG TỎA GIAO DỊCH',
        detail: 'Báo rõ cho nhân viên tổng đài: "Tôi vừa bị lừa đảo chuyển tiền nhầm vào số tài khoản ..., đề nghị hỗ trợ khóa khẩn cấp hoặc gửi điện báo tra soát sang ngân hàng thụ hưởng."',
        isUrgent: true
      },
      {
        id: 's2',
        action: 'Chụp ảnh màn hình giao dịch chuyển tiền (Biên lai / Transaction ID)',
        detail: 'Lưu giữ số tiền, thời gian chính xác, số tài khoản nguồn và số tài khoản thụ hưởng của kẻ gian.',
        isUrgent: true
      },
      {
        id: 's3',
        action: 'Lập tức ngắt liên lạc với kẻ gian',
        detail: 'Không chuyển thêm bất kỳ khoản tiền nào khác (kẻ gian thường viện cớ nạp thêm phí để hoàn lại tiền).',
        isUrgent: false
      },
      {
        id: 's4',
        action: 'Lập Đơn trình báo A05 gửi Cơ quan Công an quận/huyện nơi bạn cư trú',
        detail: 'Sử dụng mẫu đơn chuẩn hóa của CyberGuard tại tab "Tạo Đơn Tố Giác A05" để nộp hồ sơ pháp lý.',
        isUrgent: false
      }
    ]
  },
  {
    id: 'otp_compromised',
    title: 'Tôi vừa lỡ nhập Mật khẩu / Mã OTP vào trang web lạ',
    badge: 'Nguy cơ mất quyền kiểm soát',
    color: 'border-orange-500/40 bg-orange-950/20 text-orange-400',
    steps: [
      {
        id: 'o1',
        action: 'Mở ứng dụng Ngân hàng và thực hiện KHÓA TÀI KHOẢN / KHÓA THẺ TỨC THÌ',
        detail: 'Vào phần Cài đặt / Quản lý thẻ trên App hoặc gọi ngay Hotline để khóa dịch vụ Internet Banking.',
        isUrgent: true
      },
      {
        id: 'o2',
        action: 'Đổi mật khẩu tài khoản Email, iCloud / Google liên kết',
        detail: 'Đổi mật khẩu từ một thiết bị an toàn khác để ngăn kẻ gian chiếm đoạt hộp thư nhận OTP.',
        isUrgent: true
      },
      {
        id: 'o3',
        action: 'Đăng xuất tất cả các phiên đăng nhập lạ',
        detail: 'Kiểm tra lịch sử đăng nhập trong cài đặt ngân hàng và mạng xã hội.',
        isUrgent: false
      }
    ]
  },
  {
    id: 'apk_installed',
    title: 'Tôi vừa tải và cài đặt file .APK lạ (Dịch vụ công / Thuế giả)',
    badge: 'Mã độc chiếm quyền điều khiển',
    color: 'border-purple-500/40 bg-purple-950/20 text-purple-400',
    steps: [
      {
        id: 'a1',
        action: 'BẬT NGAY CHẾ ĐỘ MÁY BAY (AIRPLANE MODE) HOẶC TẮT NGUỒN ĐIỆN THOẠI',
        detail: 'Hành động này ngắt toàn bộ kết nối Wifi/4G, khiến kẻ gian không thể truyền lệnh điều khiển từ xa hoặc đọc mã OTP gửi về máy bạn.',
        isUrgent: true
      },
      {
        id: 'a2',
        action: 'Dùng một điện thoại/máy tính khác gọi ngân hàng khóa tất cả thẻ và tài khoản',
        detail: 'Khóa toàn bộ tài khoản ngân hàng liên kết với số điện thoại này.',
        isUrgent: true
      },
      {
        id: 'a3',
        action: 'Thực hiện Khôi phục Cài đặt Gốc (Factory Reset) cho điện thoại bị nhiễm',
        detail: 'Mã độc APK thường bám sâu vào quyền Trợ năng hệ thống (Accessibility), cách duy nhất xóa sạch là Factory Reset.',
        isUrgent: false
      }
    ]
  }
];

export const EmergencyChecklist: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState('money_transferred');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const currentScenario = EMERGENCY_SCENARIOS.find(s => s.id === activeScenarioId) || EMERGENCY_SCENARIOS[0];

  return (
    <div className="space-y-5">
      {/* Scenario Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {EMERGENCY_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            onClick={() => setActiveScenarioId(sc.id)}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
              activeScenarioId === sc.id
                ? `${sc.color} shadow-lg shadow-black/40`
                : 'bg-cyber-card border-cyber-border text-slate-400 hover:border-slate-600'
            }`}
          >
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider block mb-1">
                {sc.badge}
              </span>
              <h4 className="text-xs font-bold text-white leading-snug">
                {sc.title}
              </h4>
            </div>
          </button>
        ))}
      </div>

      {/* Checklist Content */}
      <div className="p-6 rounded-2xl bg-cyber-card border border-cyber-border space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cyber-border/70">
          <div className="flex items-center space-x-2">
            <AlertOctagon className="w-5 h-5 text-red-400" />
            <h3 className="text-sm font-bold text-white">
              Checklist Hành động Từng Giây (Quy trình 5 Phút Giờ Vàng)
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Đã hoàn thành: {currentScenario.steps.filter(s => completedSteps[s.id]).length}/{currentScenario.steps.length}
          </span>
        </div>

        <div className="space-y-3">
          {currentScenario.steps.map((step, idx) => {
            const isDone = !!completedSteps[step.id];
            return (
              <div
                key={step.id}
                onClick={() => toggleStep(step.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start space-x-3.5 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-300'
                    : step.isUrgent
                    ? 'bg-red-950/20 border-red-500/40 text-slate-100 hover:bg-red-950/30'
                    : 'bg-cyber-dark border-cyber-border text-slate-200 hover:border-slate-600'
                }`}
              >
                <button type="button" className="mt-0.5 shrink-0 text-slate-400">
                  {isDone ? (
                    <CheckSquare className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-500" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs sm:text-sm">
                      {idx + 1}. {step.action}
                    </span>
                    {step.isUrgent && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-600 text-white font-bold uppercase shrink-0">
                        KHẨN CẤP
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
