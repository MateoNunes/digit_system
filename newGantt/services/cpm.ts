import { ProjectTask, CPMResult } from '../types';

/**
 * Performs Critical Path Method calculations on a set of tasks.
 */
export const calculateCPM = (tasks: ProjectTask[]): CPMResult => {
  const taskMap = new Map<string, ProjectTask>();
  // Deep copy to avoid mutating original state directly during calculation
  const workingTasks: ProjectTask[] = JSON.parse(JSON.stringify(tasks));
  
  workingTasks.forEach(t => {
    t.earlyStart = 0;
    t.earlyFinish = 0;
    t.lateStart = 0;
    t.lateFinish = 0;
    t.slack = 0;
    t.isCritical = false;
    taskMap.set(t.id, t);
  });

  // 1. Topological sort (Simplified: assuming inputs are relatively ordered or we iterate enough times for DAG)
  // For a robust CPM, we do a Forward Pass based on dependency resolution.
  
  // Forward Pass
  const processed = new Set<string>();
  let hasChanges = true;
  
  // Loop until stable (handles arbitrary order in array)
  // In production, a proper topological sort is better, but this works for DAGs.
  let iterations = 0;
  while (hasChanges && iterations < workingTasks.length * 2) {
    hasChanges = false;
    iterations++;
    
    for (const task of workingTasks) {
      let maxPredecessorEF = 0;
      
      if (task.predecessors.length > 0) {
        for (const predId of task.predecessors) {
          const pred = taskMap.get(predId);
          if (pred && (pred.earlyFinish || 0) > maxPredecessorEF) {
            maxPredecessorEF = pred.earlyFinish || 0;
          }
        }
      }
      
      const newES = maxPredecessorEF;
      const newEF = newES + task.duration;
      
      if (task.earlyStart !== newES || task.earlyFinish !== newEF) {
        task.earlyStart = newES;
        task.earlyFinish = newEF;
        hasChanges = true;
      }
    }
  }

  // Calculate Project Duration
  let projectDuration = 0;
  workingTasks.forEach(t => {
    if ((t.earlyFinish || 0) > projectDuration) {
      projectDuration = t.earlyFinish || 0;
    }
  });

  // Backward Pass
  // Initialize Late Finish to Project Duration for tasks with no successors
  // Identify tasks with no successors (or explicit end tasks)
  const taskIdsWithSuccessors = new Set<string>();
  workingTasks.forEach(t => {
    t.predecessors.forEach(p => taskIdsWithSuccessors.add(p));
  });

  workingTasks.forEach(t => {
    if (!taskIdsWithSuccessors.has(t.id)) {
      t.lateFinish = projectDuration;
      t.lateStart = (t.lateFinish || 0) - t.duration;
    } else {
      // Initialize with Infinity for min calculation
      t.lateFinish = Infinity; 
    }
  });

  hasChanges = true;
  iterations = 0;
  
  while (hasChanges && iterations < workingTasks.length * 2) {
    hasChanges = false;
    iterations++;

    // Iterate in reverse roughly helps convergence
    for (let i = workingTasks.length - 1; i >= 0; i--) {
      const task = workingTasks[i];
      
      // If it's not an end task, calculate LF based on successors
      if (taskIdsWithSuccessors.has(task.id)) {
        let minSuccessorLS = Infinity;
        
        // Find successors (inefficient O(N^2) but fine for <1000 tasks)
        const successors = workingTasks.filter(succ => succ.predecessors.includes(task.id));
        
        for (const succ of successors) {
          if ((succ.lateStart ?? Infinity) < minSuccessorLS) {
            minSuccessorLS = succ.lateStart ?? Infinity;
          }
        }

        if (minSuccessorLS === Infinity) minSuccessorLS = projectDuration; // Fallback

        const newLF = minSuccessorLS;
        const newLS = newLF - task.duration;

        if (task.lateFinish !== newLF || task.lateStart !== newLS) {
          task.lateFinish = newLF;
          task.lateStart = newLS;
          hasChanges = true;
        }
      }
    }
  }

  // Finalize Slack and Critical Path
  const criticalPath: string[] = [];
  workingTasks.forEach(t => {
    t.slack = (t.lateStart || 0) - (t.earlyStart || 0);
    // Floating point tolerance
    if (Math.abs(t.slack) < 0.01) {
      t.isCritical = true;
      criticalPath.push(t.id);
    } else {
      t.isCritical = false;
    }
  });

  return {
    tasks: workingTasks,
    projectDuration,
    criticalPath
  };
};