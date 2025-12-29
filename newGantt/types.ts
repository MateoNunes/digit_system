export interface ProjectTask {
  id: string;
  name: string;
  duration: number; // in days
  predecessors: string[]; // IDs of tasks that must finish before this one starts
  
  // Calculated fields (CPM)
  earlyStart?: number;
  earlyFinish?: number;
  lateStart?: number;
  lateFinish?: number;
  slack?: number;
  isCritical?: boolean;
  type: 'design' | 'procurement' | 'construction' | 'milestone';
  description?: string;
}

export interface CPMResult {
  tasks: ProjectTask[];
  projectDuration: number;
  criticalPath: string[];
}

export interface InputData {
  drawings: string;
  equipment: string;
  construction: string;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  ANALYZING = 'ANALYZING',
  VISUALIZATION = 'VISUALIZATION',
}