import { PsychologicalTactic } from './chat';

export interface ExtractedIOCs {
  phoneNumbers: string[];
  bankAccounts: {
    accountNumber: string;
    bankName?: string;
    accountHolder?: string;
    isKnownBlacklist?: boolean;
  }[];
  urls: {
    domain: string;
    fullUrl: string;
    riskReason?: string;
    isPhishing?: boolean;
  }[];
  impersonatedEntities: string[];
  apkNames?: string[];
}

export interface ForensicEvidencePoint {
  id: string;
  category: 'visual_artifact' | 'linguistic_marker' | 'metadata_anomaly' | 'blacklisted_entity';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface ForensicScanResult {
  id: string;
  fileName?: string;
  fileType: 'image' | 'audio' | 'text' | 'url';
  filePreview?: string;
  analyzedAt: string;
  threatScore: number; // 0 - 100
  threatLevel: 'safe' | 'low' | 'suspicious' | 'dangerous' | 'critical';
  fraudType: string;
  fraudTypeLabel: string;
  summary: string;
  technicalDetails: string;
  psychologicalTactics: PsychologicalTactic[];
  iocs: ExtractedIOCs;
  evidencePoints: ForensicEvidencePoint[];
  actionPlan: {
    step: number;
    title: string;
    instruction: string;
    isUrgent: boolean;
    recommendedModule?: 'emergency' | 'report' | 'directory';
  }[];
  groundingSources?: {
    title: string;
    url: string;
    snippet?: string;
  }[];
  modelUsed?: string;
}

export interface SampleEvidence {
  id: string;
  title: string;
  category: 'police_summons' | 'sms_brandname' | 'bec_email' | 'deepfake_voice' | 'apk_tax';
  description: string;
  previewUrl: string;
  mimeType: string;
  mockResult: ForensicScanResult;
}
