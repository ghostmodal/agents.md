import React from 'react';
import { Task, Agent, TaskStatus } from '@/lib/orchestratorState';
import TaskCard from './TaskCard';

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  agents: Agent[];
}

const statusColors: Record<TaskStatus, string> = {
  'todo': 'bg-gray-100 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700',
  'in-progress': 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800',
  'review': 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800',
  'done': 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800',
};

export default function Column({ title, status, tasks, agents }: ColumnProps) {
  return (
    <div className={`flex flex-col rounded-xl p-4 min-w-[280px] w-full sm:w-72 border ${statusColors[status]}`}>
      <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-gray-600 dark:text-gray-300 flex justify-between">
        {title}
        <span className="bg-white dark:bg-gray-800 px-2 py-0.5 rounded-full text-xs shadow-sm">
          {tasks.length}
        </span>
      </h3>

      <div className="flex-1 overflow-y-auto min-h-[200px]">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            agent={agents.find(a => a.id === task.assignedTo)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="h-full flex items-center justify-center text-gray-400 text-xs italic py-10">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
