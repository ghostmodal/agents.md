import React from 'react';
import { Task, Agent } from '@/lib/orchestratorState';

interface TaskCardProps {
  task: Task;
  agent?: Agent;
}

export default function TaskCard({ task, agent }: TaskCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-3 hover:shadow-md transition-shadow">
      <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">{task.title}</h4>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{task.description}</p>

      {agent && (
        <div className="mt-3 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-xs">
            {agent.avatar}
          </span>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
            {agent.name}
          </span>
        </div>
      )}
    </div>
  );
}
