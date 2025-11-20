import React from 'react';
import { LogEntry, Agent } from '@/lib/orchestratorState';

interface ActivityLogProps {
  logs: LogEntry[];
  agents: Agent[];
}

export default function ActivityLog({ logs, agents }: ActivityLogProps) {
  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 w-80 fixed right-0 top-[65px] bottom-0 overflow-hidden shadow-xl z-10">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/80 backdrop-blur">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">Agent Activity</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {logs.map(log => {
          const agent = agents.find(a => a.id === log.agentId);
          return (
            <div key={log.id} className="flex gap-3 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex-shrink-0 pt-1">
                {agent ? (
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-lg">
                    {agent.avatar}
                  </span>
                ) : (
                  <div className="w-2 h-2 rounded-full bg-gray-400 mt-2 ml-3" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                   <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                     {agent?.name || 'System'}
                   </span>
                   <span className="text-[10px] text-gray-400">
                     {new Date(log.timestamp).toLocaleTimeString()}
                   </span>
                </div>
                <p className={`text-sm mt-0.5 ${
                    log.type === 'success' ? 'text-green-600 dark:text-green-400' :
                    log.type === 'error' ? 'text-red-600 dark:text-red-400' :
                    'text-gray-600 dark:text-gray-400'
                }`}>
                  {log.message}
                </p>
              </div>
            </div>
          );
        })}
        {logs.length === 0 && (
            <div className="text-center text-gray-400 text-sm py-10">
                Waiting for agent activity...
            </div>
        )}
      </div>
    </div>
  );
}
