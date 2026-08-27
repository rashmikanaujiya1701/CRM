import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  Terminal,
  Search,
  Filter,
  Download,
  Trash2,
  RefreshCw,
  Play,
  Pause,
  Clock,
  ArrowUpRight,
  Code2,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
  RotateCw
} from 'lucide-react';
import { ApiLog } from '../types/crm';

export const ApiLogsAndTelemetry: React.FC = () => {
  const {
    apiLogs,
    clearApiLogs,
    replayApiRequest,
    isRealtimeSyncing,
    syncLatency,
    addToast
  } = useCRM();

  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [selectedLog, setSelectedLog] = useState<ApiLog | null>(null);

  const filteredLogs = apiLogs.filter((log) => {
    const matchesSearch =
      log.endpoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ip.includes(searchQuery) ||
      (log.authenticatedAs && log.authenticatedAs.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesMethod = methodFilter === 'all' || log.method === methodFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === '2xx' && log.status >= 200 && log.status < 300) ||
      (statusFilter === '4xx' && log.status >= 400 && log.status < 500) ||
      (statusFilter === '5xx' && log.status >= 500);

    return matchesSearch && matchesMethod && matchesStatus;
  });

  const exportLogsJSON = () => {
    const data = JSON.stringify(filteredLogs, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `omnisync_api_logs_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addToast('Logs Exported', `Exported ${filteredLogs.length} API log entries`, 'success');
  };

  const getStatusBadge = (code: number) => {
    if (code >= 200 && code < 300) {
      return (
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300">
          {code} OK
        </span>
      );
    }
    if (code >= 400 && code < 500) {
      return (
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300">
          {code} CLIENT ERR
        </span>
      );
    }
    return (
      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300">
        {code} SERVER ERR
      </span>
    );
  };

  const getMethodBadge = (method: string) => {
    const colors: Record<string, string> = {
      GET: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200',
      POST: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200',
      PUT: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200',
      DELETE: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200'
    };
    return (
      <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${colors[method] || ''}`}>
        {method}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              OpenTelemetry v1.28
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Ingress Stream Active ({syncLatency}ms)
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            API Gateway Ingress & Real-Time Telemetry
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time HTTP request trace logging, latency profiler, and payload inspector for developer troubleshooting
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors ${
              isPaused
                ? 'bg-amber-500 text-white border-amber-600'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {isPaused ? 'Resume Stream' : 'Pause Stream'}
          </button>

          <button
            onClick={exportLogsJSON}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" /> Export JSON
          </button>

          <button
            onClick={clearApiLogs}
            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
            title="Clear buffer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search endpoint, IP, or user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Method:</span>
          {['all', 'GET', 'POST', 'PUT', 'DELETE'].map((m) => (
            <button
              key={m}
              onClick={() => setMethodFilter(m)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                methodFilter === m
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {m}
            </button>
          ))}

          <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Status:</span>
          {['all', '2xx', '4xx', '5xx'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                statusFilter === s
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Table */}
      <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm font-mono">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900 text-slate-300 border-b border-slate-800 text-[10px] uppercase font-bold tracking-wider">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Method</th>
                <th className="py-2.5 px-3">Endpoint Route</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Latency</th>
                <th className="py-2.5 px-3">Caller IP</th>
                <th className="py-2.5 px-3">Operator</th>
                <th className="py-2.5 px-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className="hover:bg-indigo-50/40 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                >
                  <td className="py-2.5 px-3 text-slate-400 text-[11px] whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-2.5 px-3">{getMethodBadge(log.method)}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-200">
                    {log.endpoint}
                  </td>
                  <td className="py-2.5 px-3">{getStatusBadge(log.status)}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`text-[11px] font-bold ${
                        log.latencyMs < 50
                          ? 'text-emerald-500'
                          : log.latencyMs < 200
                          ? 'text-amber-500'
                          : 'text-rose-500'
                      }`}
                    >
                      {log.latencyMs}ms
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-400">{log.ip}</td>
                  <td className="py-2.5 px-3 text-slate-500 font-sans text-xs">{log.authenticatedAs || 'Anonymous'}</td>
                  <td className="py-2.5 px-3 text-right">
                    <button className="p-1 rounded text-slate-400 hover:text-indigo-600">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 font-sans text-xs">
                    No API log traces match your current filter parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Payload & Request Details Drawer/Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col max-h-[85vh] font-mono">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-2 text-xs">
                {getMethodBadge(selectedLog.method)}
                <span className="font-bold text-white">{selectedLog.endpoint}</span>
                {getStatusBadge(selectedLog.status)}
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-xs text-slate-400 hover:text-white px-2 py-1"
              >
                ✕ Close
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                <div>
                  <span className="text-slate-400 text-[10px] block">Trace ID:</span>
                  <span className="font-bold text-indigo-400">{selectedLog.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Execution Duration:</span>
                  <span className="font-bold text-emerald-400">{selectedLog.latencyMs} ms</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Client Host / IP:</span>
                  <span>{selectedLog.ip}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Authenticated Operator:</span>
                  <span>{selectedLog.authenticatedAs || 'System Anonymous'}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[11px] font-bold block mb-1">
                  HTTP Request Headers:
                </span>
                <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-emerald-400 overflow-x-auto">
{`Host: api.omnisync.cloud
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
User-Agent: ${selectedLog.userAgent || 'OmniSync-Client/2.4'}
X-Correlation-Id: ${selectedLog.id}
Accept: application/json`}
                </pre>
              </div>

              {selectedLog.requestPayload && (
                <div>
                  <span className="text-slate-400 text-[11px] font-bold block mb-1">
                    Request Payload:
                  </span>
                  <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-amber-300 overflow-x-auto">
{selectedLog.requestPayload}
                  </pre>
                </div>
              )}

              <div>
                <span className="text-slate-400 text-[11px] font-bold block mb-1">
                  Payload / Response Body:
                </span>
                <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-indigo-300 overflow-x-auto">
{selectedLog.responsePayload || JSON.stringify({ status: 'success', data: 'Processed by PostgreSQL engine' }, null, 2)}
                </pre>
              </div>
            </div>

            <div className="p-3 border-t border-slate-800 flex items-center justify-between bg-slate-950">
              <button
                onClick={() => {
                  replayApiRequest(selectedLog.id);
                  setSelectedLog(null);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700"
              >
                <RotateCw className="w-3.5 h-3.5" /> Replay Trace
              </button>

              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 text-white"
              >
                Dismiss Trace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
