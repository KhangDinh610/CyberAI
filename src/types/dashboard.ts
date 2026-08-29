export interface AttackVectorMetric {
  id: string;
  name: string;
  count: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  trendPercentage: number; // e.g. +24%
  primaryTarget: string;
}

export interface DepartmentRiskMetric {
  department: string;
  riskScore: number; // 0 - 100
  incidentCount: number;
  topThreat: string;
  trainingCompletionRate: number;
}

export interface ThreatFeedItem {
  id: string;
  title: string;
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  iocs: {
    phone?: string;
    bankAccount?: string;
    domain?: string;
  };
  summary: string;
  status: 'intercepted' | 'investigating' | 'mitigated';
}

export interface CISODashboardData {
  stats: {
    totalIncidentsScanned: number;
    threatsBlocked: number;
    preventionSuccessRate: number; // %
    avgResponseMinutes: number;
    highRiskAlertsActive: number;
  };
  attackVectors: AttackVectorMetric[];
  departmentRisks: DepartmentRiskMetric[];
  recentThreatFeed: ThreatFeedItem[];
  weeklyTrends: {
    day: string;
    phishing: number;
    bec: number;
    deepfake: number;
    malware: number;
  }[];
}

export interface SecurityBroadcastAlert {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'warning';
  targetDepartments: string[];
  issuedAt: string;
  messageBody: string;
  actionItems: string[];
}
