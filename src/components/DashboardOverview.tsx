import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  TrendingUp,
  DollarSign,
  Briefcase,
  Users,
  Database,
  LockKeyhole,
  Activity,
  ArrowUpRight,
  Plus,
  RefreshCw,
  FileText,
  ShieldCheck,
  Zap,
  Layers,
  ChevronRight,
  Server,
  Download
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { formatCurrency, convertCurrency } from '../lib/currencies';
import { DealModal } from './DealModal';
import { InvoiceModal } from './InvoiceModal';

interface DashboardOverviewProps {
  onNavigate?: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const {
    getMetrics,
    selectedCurrency,
    deals,
    contacts,
    invoices,
    erpIntegrations,
    userActivities,
    backups,
    setActiveTab,
    triggerBackup,
    triggerERPSync,
    isRealtimeSyncing,
    syncLatency,
    hasPermission,
    currentRole,
    addToast
  } = useCRM();

  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);

  const metrics = getMetrics();

  // Convert key metrics to active currency
  const totalRevenue = convertCurrency(metrics.totalRevenueUSD, 'USD', selectedCurrency);
  const mrr = convertCurrency(metrics.mrrUSD, 'USD', selectedCurrency);
  const arr = convertCurrency(metrics.arrUSD, 'USD', selectedCurrency);
  const pipelineValue = convertCurrency(metrics.pipelineValueUSD, 'USD', selectedCurrency);

  // Revenue chart data
  const revenueChartData = [
    { month: 'Mar', revenue: 420000, pipeline: 650000 },
    { month: 'Apr', revenue: 580000, pipeline: 810000 },
    { month: 'May', revenue: 750000, pipeline: 980000 },
    { month: 'Jun', revenue: 920000, pipeline: 1120000 },
    { month: 'Jul', revenue: 1080000, pipeline: 1210000 },
    { month: 'Aug (Current)', revenue: Math.round(totalRevenue), pipeline: Math.round(pipelineValue) }
  ];

  // Stage distribution data
  const stagesList = [
    { key: 'lead', label: 'Lead In', color: '#94a3b8' },
    { key: 'qualification', label: 'Qualified', color: '#60a5fa' },
    { key: 'proposal', label: 'Proposal', color: '#3b82f6' },
    { key: 'negotiation', label: 'Negotiating', color: '#818cf8' },
    { key: 'won', label: 'Closed Won', color: '#10b981' }
  ];

  const stageData = stagesList.map((st) => {
    const stageDeals = deals.filter((d) => d.stage === st.key);
    const sumVal = stageDeals.reduce((acc, d) => acc + convertCurrency(d.value, d.currency, selectedCurrency), 0);
    return {
      stage: st.label,
      value: Math.round(sumVal),
      count: stageDeals.length,
      color: st.color
    };
  });

  // Recent enterprise client events matching the design
  const recentClientActivities = [
    {
      id: 'act_1',
      client: 'Acme Global Corp',
      event: 'ERP Sync: Automated',
      security: 'TLS 1.3',
      status: 'Completed',
      statusColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 'act_2',
      client: 'Vanguard Tech Solutions',
      event: 'Invoice Generation',
      security: 'AES-256',
      status: 'Pending',
      statusColor: 'text-amber-600 dark:text-amber-400'
    },
    {
      id: 'act_3',
      client: 'Horizon AI Labs',
      event: 'User Login (MFA)',
      security: 'OAuth2',
      status: 'Verified',
      statusColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 'act_4',
      client: 'Nexus Financial Corp',
      event: 'Multi-Currency Settlement',
      security: 'PCI-DSS',
      status: 'Settled',
      statusColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 'act_5',
      client: 'Synthetix Cloud',
      event: 'Database Re-indexing',
      security: 'SHA-256',
      status: 'Completed',
      statusColor: 'text-emerald-600 dark:text-emerald-400'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Actions Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              Cloud Operations Center
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Cluster: us-east-1 • Node 14.8
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Enterprise Pipeline & Infrastructure Overview
          </h2>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {hasPermission('canEditDeals') && (
            <button
              id="btn-quick-new-deal"
              onClick={() => setIsDealModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              New Deal
            </button>
          )}

          {hasPermission('canManageInvoices') && (
            <button
              id="btn-quick-new-invoice"
              onClick={() => setIsInvoiceModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-blue-500" />
              New Invoice
            </button>
          )}

          {hasPermission('canTriggerBackups') && (
            <button
              id="btn-quick-backup"
              onClick={() => triggerBackup('AWS S3 Vault')}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <LockKeyhole className="w-3.5 h-3.5 text-blue-500" />
              Instant Backup
            </button>
          )}

          <button
            id="btn-quick-sync-check"
            onClick={() => triggerERPSync('erp_1')}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
            Sync ({syncLatency}ms)
          </button>
        </div>
      </div>

      {/* KPI Metric Cards (Grid of 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1: Total Revenue */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            Total Revenue ({selectedCurrency})
          </p>
          <h2 className="text-2xl font-bold mt-1 text-slate-900 dark:text-slate-100 font-mono">
            {formatCurrency(totalRevenue, selectedCurrency, true)}
          </h2>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12.4% vs last month
          </p>
        </div>

        {/* Metric 2: Active Sessions */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            Active Sessions
          </p>
          <h2 className="text-2xl font-bold mt-1 text-slate-900 dark:text-slate-100 font-mono">
            482
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Across 12 global regions
          </p>
        </div>

        {/* Metric 3: DB Performance */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            DB Performance
          </p>
          <h2 className="text-2xl font-bold mt-1 text-slate-900 dark:text-slate-100 font-mono">
            {syncLatency}ms
          </h2>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-2">
            PostgreSQL optimized
          </p>
        </div>

        {/* Metric 4: Last Backup */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            Last Backup
          </p>
          <h2 className="text-2xl font-bold mt-1 text-slate-900 dark:text-slate-100 font-mono">
            {backups[0]?.createdAt.split(' ')[1] || '14:02:11'}
          </h2>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-2">
            AES-256 Encrypted
          </p>
        </div>
      </div>

      {/* Main 12-Column Grid matching Professional Polish theme */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Columns: Charts & Activity Table */}
        <div className="lg:col-span-8 space-y-6">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-2">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                  Revenue & Pipeline Forecast ({selectedCurrency})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Historical progression and weighted pipeline volume
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Won Revenue
                </span>
                <span className="flex items-center gap-1.5 text-slate-400 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" /> Forecast
                </span>
              </div>
            </div>

            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPipe" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    tickFormatter={(val) => formatCurrency(val, selectedCurrency, true)}
                  />
                  <Tooltip
                    formatter={(val: any) => [formatCurrency(Number(val), selectedCurrency), '']}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '0.5rem',
                      color: '#f8fafc',
                      fontSize: '12px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="pipeline"
                    name="Pipeline Forecast"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPipe)"
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Won Revenue"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorRev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Client Activity Table (Exact layout from Design HTML) */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/40">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Recent Client Activity</h3>
              <span className="text-xs font-medium text-slate-500 font-mono">Streamlit Cloud Deployment Log</span>
            </div>

            <div className="overflow-x-auto max-h-[350px]">
              <table className="w-full text-left">
                <thead className="text-xs text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800 bg-slate-50/20">
                  <tr>
                    <th className="px-6 py-3 font-semibold uppercase">Client</th>
                    <th className="px-6 py-3 font-semibold uppercase">Event</th>
                    <th className="px-6 py-3 font-semibold uppercase">Security</th>
                    <th className="px-6 py-3 font-semibold uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-50 dark:divide-slate-800/60">
                  {recentClientActivities.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                        {row.client}
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                        {row.event}
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded text-[10px] font-bold">
                          {row.security}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={row.statusColor}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Cloud Infrastructure & Notifications Hub */}
        <div className="lg:col-span-4 space-y-6">
          {/* Cloud Infrastructure Widget (Dark widget with glowing sphere & progress bars) */}
          <div className="bg-[#0F172A] text-white p-6 rounded-xl shadow-lg border border-slate-800 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full pointer-events-none" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
              Cloud Infrastructure
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-slate-300">API Response Time</span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">0.02s</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 w-[85%] h-full rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-slate-300">Worker Node Health</span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">Optimal</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 w-[92%] h-full rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-slate-300">PostgreSQL Buffer Pool</span>
                  <span className="text-xs font-mono text-blue-400 font-semibold">99.4% Cache</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 w-[99%] h-full rounded-full" />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Cluster: us-east-1</span>
                <span className="text-emerald-400">Replicas: 3/3 OK</span>
              </div>
            </div>
          </div>

          {/* Notifications Hub */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Notifications Hub</h3>
              <span className="text-[10px] font-mono text-slate-400">Real-time Feed</span>
            </div>

            <div className="space-y-3.5">
              <div className="flex gap-3 text-slate-700 dark:text-slate-300">
                <div className="w-2 h-2 mt-1.5 bg-blue-500 rounded-full shrink-0" />
                <p className="text-xs leading-relaxed">
                  <span className="font-bold text-slate-900 dark:text-slate-100">System:</span> Automated weekly backup successfully stored in AWS S3 (Virginia).
                </p>
              </div>

              <div className="flex gap-3 text-slate-700 dark:text-slate-300">
                <div className="w-2 h-2 mt-1.5 bg-amber-500 rounded-full shrink-0" />
                <p className="text-xs leading-relaxed">
                  <span className="font-bold text-slate-900 dark:text-slate-100">Billing:</span> Multi-currency invoice generated for Client #2904-B.
                </p>
              </div>

              <div className="flex gap-3 text-slate-700 dark:text-slate-300">
                <div className="w-2 h-2 mt-1.5 bg-slate-400 rounded-full shrink-0" />
                <p className="text-xs leading-relaxed">
                  <span className="font-bold text-slate-900 dark:text-slate-100">Dev Log:</span> API endpoint /v1/auth latency spiked 5ms above baseline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isDealModalOpen && <DealModal onClose={() => setIsDealModalOpen(false)} />}
      {isInvoiceModalOpen && <InvoiceModal onClose={() => setIsInvoiceModalOpen(false)} />}
    </div>
  );
};
