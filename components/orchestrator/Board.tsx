import React from 'react';
import { OrchestratorState } from '@/lib/orchestratorState';
import Column from './Column';

interface BoardProps {
  state: OrchestratorState;
}

export default function Board({ state }: BoardProps) {
  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Active Agents Header */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        {state.agents.map(agent => (
          <div key={agent.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors ${
              agent.status !== 'idle'
              ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
              : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 opacity-60'
          }`}>
            <span className="text-lg">{agent.avatar}</span>
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{agent.name}</span>
            <span className={`w-2 h-2 rounded-full ${
                agent.status === 'working' ? 'bg-green-500 animate-pulse' :
                agent.status === 'reviewing' ? 'bg-yellow-500 animate-pulse' :
                agent.status === 'thinking' ? 'bg-purple-500 animate-pulse' :
                'bg-gray-300'
            }`} />
            <span className="text-xs text-gray-500 capitalize">{agent.status}</span>
          </div>
        ))}
      </div>

      {/* Kanban Columns */}
      <div className="flex flex-1 gap-6 overflow-x-auto pb-4 items-start">
        <Column
          title="To Do"
          status="todo"
          tasks={state.tasks.filter(t => t.status === 'todo')}
          agents={state.agents}
        />
        <Column
          title="In Progress"
          status="in-progress"
          tasks={state.tasks.filter(t => t.status === 'in-progress')}
          agents={state.agents}
        />
        <Column
          title="Review"
          status="review"
          tasks={state.tasks.filter(t => t.status === 'review')}
          agents={state.agents}
        />
        <Column
          title="Done"
          status="done"
          tasks={state.tasks.filter(t => t.status === 'done')}
          agents={state.agents}
        />
      </div>
    </div>
  );
}
