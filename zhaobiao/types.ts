export interface InnovationPoint {
  title: string;
  description: string;
  impactScore: number; // 0-100
}

export interface SolutionComparison {
  aspect: string;
  classicApproach: string;
  frontierApproach: string;
}

export interface TechPotential {
  technology: string;
  adaptability: number; // 0-100
  marketPotential: number; // 0-100
  riskLevel: 'Low' | 'Medium' | 'High';
  reasoning: string;
}

export interface AnalysisResult {
  summary: string;
  innovations: InnovationPoint[];
  comparisons: SolutionComparison[];
  techAnalysis: TechPotential[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// 新增：通用聊天会话接口，解耦具体 SDK
export interface ChatSession {
  sendMessageStream: (message: string) => AsyncGenerator<{ text: string }, void, unknown>;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  DASHBOARD = 'DASHBOARD',
  ERROR = 'ERROR'
}
