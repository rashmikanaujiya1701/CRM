import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  Database,
  RefreshCw,
  Server,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRightLeft,
  ExternalLink,
  ShieldCheck,
  Zap,
  Activity,
  Settings,
  HardDrive
} from 'lucide-react';
import { ERPIntegration } from '../types/crm';

export const ERPAndPostgreSQLSync: React.FC = () => {
  const {
    erpIntegrations,
    triggerERPSync,
    isRealtimeSyncing,
    syncLatency,
    hasPermission,
    addToast
  } = useCRM();

  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [selectedERPToConfig, setSelectedERPToConfig] = useState<ERPIntegration | null>(null);
  const [dbSyncing, setDbSyncing] = useState(false);

  const handleSyncERP = async (id: string) => {
    setSyncingId(id);
    await triggerERPSync(id);
    setSyncingId(null);
  };

  const handlePostgresLedgerSync = () => {
    setDbSyncing(true);
    setTimeout(() => {
      setDbSyncing(false);
      addToast('PostgreSQL Ledger Re-indexed', 'WAL streaming replication validated with 0ms data loss.', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-300">
              Cloud-Native PostgreSQL 16
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-mono">
              <Activity className="w-3.5 h-3.5" /> WAL Streaming Active
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            PostgreSQL & Enterprise ERP Connectors
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time bi-directional data pipelines syncing SAP S/4HANA, Oracle NetSuite, and PostgreSQL ledgers
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            id="btn-sync-postgres-all"
            disabled={dbSyncing}
            onClick={handlePostgresLedgerSync}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${dbSyncing ? 'animate-spin' : ''}`} />
            {dbSyncing ? 'Replicating...' : 'Force Ledger Sync'}
          </button>
        </div>
      </div>

      {/* PostgreSQL Infrastructure Telemetry Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-xl border border-indigo-900/50 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-400/30">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                PostgreSQL Cluster (Primary + Multi-AZ Read Replica)
              </h2>
              <p className="text-xs text-indigo-200/70 font-mono mt-0.5">
                ep-cluster-prod-99.internal.us-east-1.omnisync.db:5432
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-300/70 block">
                Cluster Health
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> OPTIMAL (99.999% SLA)
              </span>
            </div>
          </div>
        </div>

        {/* Database Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-800/60">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] text-indigo-300 uppercase tracking-wider block font-bold">
              Active Connection Pool
            </span>
            <div className="text-lg font-bold font-mono mt-1">42 / 100</div>
            <span className="text-[10px] text-indigo-300/60 font-mono">PgBouncer Pooled</span>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] text-indigo-300 uppercase tracking-wider block font-bold">
              Replication Lag
            </span>
            <div className="text-lg font-bold font-mono mt-1 text-emerald-400">
              {syncLatency} ms
            </div>
            <span className="text-[10px] text-indigo-300/60 font-mono">Synchronous Commit</span>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] text-indigo-300 uppercase tracking-wider block font-bold">
              Transactions / Sec
            </span>
            <div className="text-lg font-bold font-mono mt-1">1,840 TPS</div>
            <span className="text-[10px] text-indigo-300/60 font-mono">0 Rollbacks in 24h</span>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] text-indigo-300 uppercase tracking-wider block font-bold">
              TLS & Encryption
            </span>
            <div className="text-lg font-bold font-mono mt-1 text-indigo-300">Strict Verify</div>
            <span className="text-[10px] text-indigo-300/60 font-mono">AES-256 Tablespace</span>
          </div>
        </div>
      </div>

      {/* Connected ERP Systems Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Enterprise ERP Connectors & Middlewares
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            {erpIntegrations.filter((e) => e.status === 'CONNECTED').length} of {erpIntegrations.length} Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {erpIntegrations.map((erp) => (
            <div
              key={erp.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                    <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {erp.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono truncate max-w-xs">{erp.endpoint}</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    erp.status === 'CONNECTED'
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300'
                      : erp.status === 'SYNCING'
                      ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-300'
                      : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300'
                  }`}
                >
                  {erp.status}
                </span>
              </div>

              {/* Status Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">Total Records Synced:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {erp.recordsSynced.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Last Sync Cycle:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {erp.lastSync}
                  </span>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedERPToConfig(erp)}
                  className="flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Configure Schema
                </button>

                {hasPermission('canManageERP') && (
                  <button
                    disabled={syncingId === erp.id}
                    onClick={() => handleSyncERP(erp.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncingId === erp.id ? 'animate-spin' : ''}`} />
                    {syncingId === erp.id ? 'Syncing...' : 'Sync Now'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Configure Schema Modal */}
      {selectedERPToConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Configure {selectedERPToConfig.name} Connection
            </h3>
            <p className="text-xs text-slate-500">
              OAuth2 Client Credentials & PostgreSQL Target Table Mapping
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  API Endpoint Gateway URL
                </label>
                <input
                  type="text"
                  defaultValue={selectedERPToConfig.endpoint}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Sync Mode
                </label>
                <select className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none font-medium">
                  <option>Real-Time Bi-Directional Webhook (Recommended)</option>
                  <option>Scheduled Hourly Batch Ingestion</option>
                  <option>Read-Only Mirroring to PostgreSQL</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedERPToConfig(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedERPToConfig(null);
                  addToast('ERP Settings Updated', 'Schema mappings persisted to database config.', 'success');
                }}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
