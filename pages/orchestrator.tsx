import React from "react";
import Head from "next/head";
import Link from "next/link";
import { useAgentSimulation } from "@/lib/orchestratorState";
import Board from "@/components/orchestrator/Board";
import ActivityLog from "@/components/orchestrator/ActivityLog";

export default function OrchestratorPage() {
  const state = useAgentSimulation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans overflow-hidden flex flex-col">
      <Head>
        <title>Agent Orchestrator</title>
      </Head>

      <header className="flex-shrink-0 px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 z-20">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold tracking-tight hover:opacity-80">
            AGENTS.md
          </Link>
          <span className="text-gray-300 dark:text-gray-700">/</span>
          <h1 className="text-lg font-medium">Orchestrator</h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Live Simulation
            </span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 p-6 overflow-auto pr-[340px]"> {/* Padding right to account for fixed sidebar */}
          <div className="max-w-[1600px] mx-auto h-full">
             <Board state={state} />
          </div>
        </main>

        <ActivityLog logs={state.logs} agents={state.agents} />
      </div>
    </div>
  );
}
