"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TerminalSquare } from "lucide-react";

export type TerminalCommandKey = "contracts" | "pipeline" | "airflow";

const COMMAND_LOGS: Record<TerminalCommandKey, { cmd: string; output: string[] }> = {
  contracts: {
    cmd: "python -m pandera_contracts.validate --source mongodb --target postgres",
    output: [
      "[Pandera] Validating data contracts for incremental batch...",
      "  Schema: carteira_ativa_v2 ........ [OK]",
      "  Schema: comissoes_assessorias .... [OK]",
      "  Null/Type checks passed without drift.",
    ],
  },
  pipeline: {
    cmd: "dbt build --select +mart_pdd_financeiro",
    output: [
      "Concurrency: dbt Core (PostgreSQL / SQL Server)",
      "1 of 3 START incremental model stg_mongodb_contratos ..... [RUN]",
      "2 of 3 OK created model int_pdd_tarifaria_liquida ......... [SUCCESS]",
      "3 of 3 OK created mart_pdd_financeiro ..................... [SUCCESS]",
    ],
  },
  airflow: {
    cmd: "docker compose exec airflow-scheduler airflow dags list-runs",
    output: [
      "dag_id: etl_mongodb_to_sqlserver      state: success",
      "dag_id: rotina_carteira_corretores    state: success",
      "dag_id: comissoes_assessorias_mensal  state: success",
    ],
  },
};

interface LivingTerminalProps {
  forcedCommand?: TerminalCommandKey;
}

export function LivingTerminal({ forcedCommand }: LivingTerminalProps) {
  const [activeTab, setActiveTab] = useState<TerminalCommandKey>("contracts");

  useEffect(() => {
    if (forcedCommand) {
      setActiveTab(forcedCommand);
    }
  }, [forcedCommand]);

  return (
    <div className="flex h-full flex-col font-mono text-xs">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-3">
        <div className="flex items-center gap-1.5">
          <TerminalSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">living-session.sh</span>
        </div>
        <div className="flex gap-1">
          {(["contracts", "pipeline", "airflow"] as TerminalCommandKey[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded px-2 py-0.5 text-[11px] transition-colors cursor-pointer ${
                activeTab === tab
                  ? "bg-zinc-200 dark:bg-zinc-800 text-emerald-700 dark:text-emerald-400 font-medium"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
        <span className="text-emerald-600 dark:text-emerald-500 font-bold">$</span>
        <span className="text-zinc-800 dark:text-zinc-200 truncate">
          {COMMAND_LOGS[activeTab].cmd}
        </span>
      </div>

      <div className="mt-3 flex-1 rounded-lg border border-zinc-200 dark:border-white/[0.06] bg-zinc-950 p-3 text-[11px] leading-relaxed text-zinc-300 shadow-inner">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="space-y-1"
          >
            {COMMAND_LOGS[activeTab].output.map((line, idx) => (
              <p
                key={idx}
                className={
                  line.includes("SUCCESS") || line.includes("OK") || line.includes("success")
                    ? "text-emerald-400 font-medium"
                    : line.includes("[Pandera]") || line.includes("Concurrency")
                      ? "text-zinc-400 font-medium"
                      : "text-zinc-300"
                }
              >
                {line}
              </p>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
