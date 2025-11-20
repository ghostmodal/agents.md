export type AgentStatus = 'idle' | 'thinking' | 'working' | 'reviewing' | 'completed';

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  avatar?: string;
}

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo?: string; // Agent ID
}

export interface LogEntry {
  id: string;
  timestamp: number;
  agentId?: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface OrchestratorState {
  agents: Agent[];
  tasks: Task[];
  logs: LogEntry[];
}

// Mock Data Generators
const AGENTS: Agent[] = [
  { id: 'planner', name: 'Planner', role: 'Architect', status: 'idle', avatar: '🧠' },
  { id: 'coder', name: 'Coder', role: 'Developer', status: 'idle', avatar: '💻' },
  { id: 'reviewer', name: 'Reviewer', role: 'QA/Audit', status: 'idle', avatar: '🔍' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Analyze Requirements', description: 'Read AGENTS.md and understand the goal', status: 'todo' },
  { id: 't2', title: 'Scaffold Project', description: 'Initialize Next.js app structure', status: 'todo' },
  { id: 't3', title: 'Implement Components', description: 'Build React components for the UI', status: 'todo' },
  { id: 't4', title: 'Write Tests', description: 'Add unit tests for utility functions', status: 'todo' },
];

import { useState, useEffect } from 'react';

export function useAgentSimulation() {
  const [state, setState] = useState<OrchestratorState>({
    agents: AGENTS,
    tasks: INITIAL_TASKS,
    logs: [],
  });

  // Add a log entry helper
  const addLog = (message: string, type: LogEntry['type'] = 'info', agentId?: string) => {
    setState(prev => ({
      ...prev,
      logs: [
        {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
          message,
          type,
          agentId,
        },
        ...prev.logs,
      ].slice(0, 50), // Keep last 50 logs
    }));
  };

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const newState = { ...prev };

        // Randomly pick an action:
        // 1. Move a task forward
        // 2. Assign a task
        // 3. Change agent status

        const roll = Math.random();

        if (roll < 0.3) {
          // Move a task
          const inProgressTasks = newState.tasks.filter(t => t.status === 'in-progress');
          const todoTasks = newState.tasks.filter(t => t.status === 'todo');
          const reviewTasks = newState.tasks.filter(t => t.status === 'review');

          if (reviewTasks.length > 0 && Math.random() > 0.5) {
             const task = reviewTasks[0];
             task.status = 'done';
             newState.tasks = newState.tasks.map(t => t.id === task.id ? task : t);
             // Find the agent who did it and free them
             const agent = newState.agents.find(a => a.id === task.assignedTo);
             if (agent) {
                agent.status = 'idle';
                newState.agents = newState.agents.map(a => a.id === agent.id ? agent : a);
                // Use a clean functional update approach for logs
                return {
                    ...newState,
                    logs: [{ id: Date.now().toString(), timestamp: Date.now(), message: `Task "${task.title}" completed!`, type: 'success', agentId: agent.id }, ...prev.logs]
                };
             }
          } else if (inProgressTasks.length > 0) {
             const task = inProgressTasks[0];
             task.status = 'review';
             newState.tasks = newState.tasks.map(t => t.id === task.id ? task : t);
             const agent = newState.agents.find(a => a.id === task.assignedTo);
             if (agent) {
                 agent.status = 'reviewing';
                 newState.agents = newState.agents.map(a => a.id === agent.id ? agent : a);
                 return {
                     ...newState,
                     logs: [{ id: Date.now().toString(), timestamp: Date.now(), message: `Task "${task.title}" sent for review`, type: 'info', agentId: agent.id }, ...prev.logs]
                 };
             }
          } else if (todoTasks.length > 0) {
             const task = todoTasks[0];
             const freeAgent = newState.agents.find(a => a.status === 'idle');
             if (freeAgent) {
                 task.status = 'in-progress';
                 task.assignedTo = freeAgent.id;
                 freeAgent.status = 'working';
                 newState.tasks = newState.tasks.map(t => t.id === task.id ? task : t);
                 newState.agents = newState.agents.map(a => a.id === freeAgent.id ? freeAgent : a);
                 return {
                     ...newState,
                     logs: [{ id: Date.now().toString(), timestamp: Date.now(), message: `Started working on "${task.title}"`, type: 'info', agentId: freeAgent.id }, ...prev.logs]
                 };
             }
          }
        } else if (roll < 0.6) {
           // Agent "thinking" log
           const workingAgent = newState.agents.find(a => a.status === 'working' || a.status === 'thinking');
           if (workingAgent) {
               const thoughts = ["Analyzing dependencies...", "Writing code...", "Checking AGENTS.md instructions...", "Refactoring..."];
               const thought = thoughts[Math.floor(Math.random() * thoughts.length)];
               return {
                   ...newState,
                   logs: [{ id: Date.now().toString(), timestamp: Date.now(), message: thought, type: 'info', agentId: workingAgent.id }, ...prev.logs]
               };
           }
        }

        return newState;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return state;
}
