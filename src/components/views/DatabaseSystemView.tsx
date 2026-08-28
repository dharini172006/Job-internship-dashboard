import React, { useState } from 'react';
import {
  Database,
  Layers,
  Copy,
  CheckCircle2,
  RefreshCw,
  Server,
  Key,
  ShieldCheck,
  Zap,
  Radio,
  FileCode2,
  Activity
} from 'lucide-react';
import { DATABASE_SCHEMA_TABLES, POSTGRESQL_DDL_SCRIPT } from '../../data/dbSchema';
import { ACTIVE_CONNECTORS, RECENT_INGESTION_LOGS, IngestionLog } from '../../services/connectorArchitecture';
import confetti from 'canvas-confetti';

interface DatabaseSystemViewProps {
  isHighContrast: boolean;
}

export const DatabaseSystemView: React.FC<DatabaseSystemViewProps> = ({
  isHighContrast
}) => {
  const [selectedTable, setSelectedTable] = useState<string>(DATABASE_SCHEMA_TABLES[4].name); // Default to 'jobs' table
  const [copiedDdl, setCopiedDdl] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [logs, setLogs] = useState<IngestionLog[]>(RECENT_INGESTION_LOGS);

  const currentTable = DATABASE_SCHEMA_TABLES.find(t => t.name === selectedTable) || DATABASE_SCHEMA_TABLES[0];

  const handleCopyDdl = () => {
    navigator.clipboard.writeText(POSTGRESQL_DDL_SCRIPT);
    setCopiedDdl(true);
    setTimeout(() => setCopiedDdl(false), 2000);
  };

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const newLog: IngestionLog = {
        timestamp: 'Just now',
        source: 'Multi-Feed Orchestrator',
        rawCount: 38,
        normalizedCount: 36,
        duplicatesFiltered: 2,
        status: 'success',
        message: 'Successfully normalized 36 new tech opportunities with canonical skill synonyms.'
      };
      setLogs([newLog, ...logs]);
      confetti({
        particleCount: 50,
        spread: 45,
        origin: { y: 0.7 }
      });
    }, 1500);
  };

  return (
    <div id="database-system-view" className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                PostgreSQL & Cloud Ingestion Architecture
              </span>
              <span className="text-xs text-slate-400">Enterprise Data Model</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <span>Relational Schema & Continuous Data Ingestion Engine</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Inspect the production relational database tables, foreign keys, deduplication hashes, and active feed connectors powering CareerOS.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={handleTriggerSync}
              disabled={isSyncing}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Ingesting Feeds...' : 'Trigger Ingestion Sync'}</span>
            </button>

            <button
              onClick={handleCopyDdl}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold text-xs flex items-center space-x-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedDdl ? 'DDL Copied!' : 'Copy SQL DDL'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: Relational Database Schema Explorer */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>PostgreSQL Relational Schema ({DATABASE_SCHEMA_TABLES.length} Normalized Tables)</span>
          </h3>
        </div>

        {/* Table Selector Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {DATABASE_SCHEMA_TABLES.map(table => (
            <button
              key={table.name}
              onClick={() => setSelectedTable(table.name)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all border ${
                selectedTable === table.name
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                  : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {table.name}
            </button>
          ))}
        </div>

        {/* Selected Table Schema Details */}
        <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700 space-y-4">
          <div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-bold">
              TABLE: public.{currentTable.name}
            </span>
            <p className="text-xs text-slate-300 mt-1">{currentTable.description}</p>
          </div>

          {/* Columns Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400 font-bold uppercase text-[10px]">
                  <th className="pb-2.5">Column Name</th>
                  <th className="pb-2.5">Type</th>
                  <th className="pb-2.5">Constraints</th>
                  <th className="pb-2.5">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60 font-mono text-slate-300">
                {currentTable.columns.map(col => (
                  <tr key={col.name} className="hover:bg-slate-700/30 transition-colors">
                    <td className="py-2.5 font-bold text-white flex items-center space-x-1.5">
                      {col.isPrimary && <Key className="w-3 h-3 text-amber-400 shrink-0" />}
                      <span>{col.name}</span>
                    </td>
                    <td className="py-2.5 text-cyan-400">{col.type}</td>
                    <td className="py-2.5 text-[11px]">
                      {col.isPrimary ? (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-sans font-bold">PRIMARY KEY</span>
                      ) : col.isForeign ? (
                        <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-sans font-bold">
                          FK &rarr; {col.foreignRef}
                        </span>
                      ) : col.isNullable === false ? (
                        <span className="text-rose-400 font-sans">NOT NULL</span>
                      ) : (
                        <span className="text-slate-500 font-sans">NULLABLE</span>
                      )}
                    </td>
                    <td className="py-2.5 text-slate-300 font-sans text-xs">{col.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Indexes */}
          {currentTable.indexes.length > 0 && (
            <div className="pt-3 border-t border-slate-700 space-y-1 text-xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Table Indexes & Constraints:
              </span>
              <div className="space-y-1">
                {currentTable.indexes.map((idx, i) => (
                  <p key={i} className="text-indigo-300 font-mono text-[11px] bg-slate-900/60 p-1.5 rounded-lg border border-slate-800">
                    {idx}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 2: Active Ingestion Connectors & Pipeline Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Connectors */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Multi-Source Ingestion Connectors</span>
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
              5 Connected
            </span>
          </div>

          <div className="space-y-2.5">
            {ACTIVE_CONNECTORS.map(conn => (
              <div
                key={conn.id}
                className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white">{conn.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 font-mono">
                      {conn.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Last sync: {conn.lastSync} • {conn.totalIngested.toLocaleString()} items ingested
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-400">{conn.reliabilityScore}%</span>
                  <p className="text-[10px] text-slate-400">Reliability</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Ingestion Logs */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              <span>Live Ingestion & Deduplication Stream</span>
            </h3>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {logs.map((l, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-cyan-300">{l.source}</span>
                  <span className="text-[10px] text-slate-500">{l.timestamp}</span>
                </div>
                <p className="text-slate-200 text-[11px] leading-relaxed">{l.message}</p>
                <div className="flex items-center space-x-3 text-[10px] text-slate-400 pt-0.5">
                  <span>Raw: {l.rawCount}</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold">Normalized: {l.normalizedCount}</span>
                  <span>•</span>
                  <span className="text-amber-400 font-semibold">Deduplicated: {l.duplicatesFiltered}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
