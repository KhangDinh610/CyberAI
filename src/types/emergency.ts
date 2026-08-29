export interface BankHotline {
  id: string;
  bankCode: string;
  bankName: string;
  shortName: string;
  hotline: string;
  hotlineSecondary?: string;
  website: string;
  appLockGuide: string;
  logoColor?: string;
  isPopular?: boolean;
}

export interface OfficialAuthorityContact {
  id: string;
  name: string;
  department: string;
  hotline: string;
  email: string;
  address: string;
  portalUrl: string;
  description: string;
  badge: string;
}

export interface IncidentReportFormData {
  victimName: string;
  victimPhone: string;
  victimEmail: string;
  victimCitizenId?: string;
  victimAddress: string;
  incidentDateTime: string;
  lossAmountVnd: string;
  fraudType: string;
  suspectPhone: string;
  suspectBankName: string;
  suspectBankAccount: string;
  suspectAccountHolder: string;
  suspectUrlOrApp: string;
  incidentSummary: string;
  evidenceList: string[];
}

export interface EmergencyChecklistItem {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: 'p0_immediate' | 'p1_high' | 'p2_medium';
  actionType: 'call' | 'device_action' | 'report' | 'password_change';
  targetContact?: string;
}
