export const formatCurrencyVnd = (amount: number | string): string => {
  const num = typeof amount === 'string' ? parseFloat(amount.replace(/[^0-9]/g, '')) : amount;
  if (isNaN(num)) return '0 đ';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
};

export const formatRelativeTime = (timestamp: string): string => {
  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return timestamp;
  
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
  
  if (diffInMinutes < 1) return 'Vừa xong';
  if (diffInMinutes < 60) return `${diffInMinutes} phút trước`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} giờ trước`;
  
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getThreatLevelBadge = (level: string) => {
  switch (level) {
    case 'critical':
      return {
        label: 'CỰC KỲ NGUY HIỂM',
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        border: 'border-red-500/40',
        glow: 'shadow-[0_0_15px_rgba(239,68,68,0.4)]'
      };
    case 'dangerous':
      return {
        label: 'NGUY HIỂM CAO',
        bg: 'bg-orange-500/20',
        text: 'text-orange-400',
        border: 'border-orange-500/40',
        glow: 'shadow-[0_0_15px_rgba(249,115,22,0.4)]'
      };
    case 'suspicious':
      return {
        label: 'NGHI VẤN LỪA ĐẢO',
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-400',
        border: 'border-yellow-500/40',
        glow: 'shadow-[0_0_15px_rgba(245,158,11,0.4)]'
      };
    case 'low':
      return {
        label: 'RỦI RO THẤP',
        bg: 'bg-blue-500/20',
        text: 'text-blue-400',
        border: 'border-blue-500/40',
        glow: 'shadow-[0_0_15px_rgba(59,130,246,0.4)]'
      };
    default:
      return {
        label: 'AN TOÀN',
        bg: 'bg-emerald-500/20',
        text: 'text-emerald-400',
        border: 'border-emerald-500/40',
        glow: 'shadow-[0_0_15px_rgba(16,185,129,0.4)]'
      };
  }
};
