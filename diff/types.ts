
export enum DiffType {
  ADDED = 'added',
  REMOVED = 'removed',
  EQUAL = 'equal',
  MODIFIED = 'modified'
}

export interface DiffLine {
  type: DiffType;
  content: string;
  lineNumber?: number;
}

export interface DiffResult {
  leftLines: DiffLine[];
  rightLines: DiffLine[];
  summary: {
    additions: number;
    deletions: number;
    changes: number;
  };
}

export interface AIAnalysis {
  id: string;
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  category: 'Logic' | 'Style' | 'Content' | 'Security';
  lineRange: [number, number];
  benefits: string; // 优点
  drawbacks: string; // 坏处
  suggestions: string; // 修改建议
}

export interface ComparisonSession {
  fileA: File | null;
  fileB: File | null;
  contentA: string;
  contentB: string;
  summaryA: string;
  summaryB: string;
  overallAnalysis: string;
  diff: DiffResult | null;
  analysis: AIAnalysis[];
  isAnalyzing: boolean;
}
