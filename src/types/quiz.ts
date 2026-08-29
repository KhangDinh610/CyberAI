export interface QuizChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizScenario {
  id: string;
  title: string;
  category: 'sms_brandname' | 'bec_fraud' | 'police_deepfake' | 'apk_tax' | 'recruitment_scam' | 'qr_code_hijack';
  categoryLabel: string;
  difficulty: 'easy' | 'medium' | 'hard';
  storyPrompt: string;
  simulatedVisual: {
    type: 'sms' | 'email' | 'call' | 'browser' | 'notification';
    sender: string;
    avatar?: string;
    subject?: string;
    content: string;
    attachmentPreview?: string;
    timestamp: string;
  };
  question: string;
  choices: QuizChoice[];
  psychologicalTacticAnalyzed: string;
  securityTakeaway: string;
  points: number;
}

export interface UserQuizState {
  currentScenarioIndex: number;
  score: number;
  totalPoints: number;
  streak: number;
  maxStreak: number;
  answers: {
    scenarioId: string;
    selectedChoiceId: string;
    isCorrect: boolean;
    pointsEarned: number;
  }[];
  isFinished: boolean;
  playerName: string;
  badgeEarned?: 'cyber_recruit' | 'cyber_sentinel' | 'cyber_guardian' | 'cyber_master';
}
