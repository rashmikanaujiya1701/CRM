import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  BarChart3,
  TrendingUp,
  Download,
  Printer,
  Calendar,
  DollarSign,
  PieChart as PieChartIcon,
  Layers,
  ArrowUpRight,
  Filter,
  CheckCircle2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { formatCurrency, convertCurrency } from '../lib/currencies';
import { REVENUE_MONTHLY_DATA } from '../lib/mockData';

export const AnalyticsAndReports: React.FC = () => {
  const { deals, invoices, selectedCurrency, addToast } = useCRM();
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | 'qtd' | 'ytd'>('30d');

  // Convert revenue chart data to selected currency
  const convertedRevenueData = REVENUE_MONTHLY_DATA.map((item) => ({
    month: item.month,
    revenue: convertCurrency(item.revenue, 'USD', selectedCurrency),
    pipeline: convertCurrency(item.pipeline, 'USD', selectedCurrency),
    target: convertCurrency(item.target, 'USD', selectedCurrency)
  }));

  // Regional breakdown
  const regionalData = [
    { name: 'North America (US/CA)', value: 45, color: '#6366f1' },
    { name: 'EMEA (UK/EU/UAE)', value: 30, color: '#3b82f6' },
    { name: 'Asia Pacific (SG/JP/AU)', value: 18, color: '#10b981' },
    { name: 'Latin America (BR/MX)', value: 7, color: '#f59e0b' }
  ];

  // Stage distribution
  const stageCounts = [
    { stage: 'Lead In', count: deals.filter((d) => d.stage === 'lead').length, fill: '#94a3b8' },
    { stage: 'Qualification', count: deals.filter((d) => d.stage === 'qualification').length, fill: '#60a5fa' },
    { stage: 'Proposal', count: deals.filter((d) => d.stage === 'proposal').length, fill: '#818cf8' },
    { stage: 'Negotiation', count: deals.filter((d) => d.stage === 'negotiation').length, fill: '#a855f7' },
    { stage: 'Closed Won', count: deals.filter((d) => d.stage === 'won').length, fill: '#10b981' },
    { stage: 'Closed Lost', count: deals.filter((d) => d.stage === 'lost').length, fill: '#f43f5e' }
  ];

  const handleExportCSV = () => {
    const headers = ['Deal Title', 'Company', 'Stage', 'Value', 'Currency', 'Probability (%)', 'Assigned To', 'Created Date'];
    const rows = deals.map((d) => [
      `"${d.title}"`,
      `"${d.company}"`,
      d.stage,
      d.value,
      d.currency,
      d.probability,
      `"${d.assignedTo}"`,
      d.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `omnisync_analytics_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('Report Exported', 'Full analytical performance CSV generated.', 'success');
  };

  const handlePrintBrief = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300">
              Executive BI Telemetry
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Enterprise Analytical Reports & Export Suite
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-currency financial projections, win-loss conversion velocity, and regional revenue metrics
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Timeframe selector */}
          <div className="flex items-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 shadow-sm text-xs">
            {(['7d', '30d', 'qtd', 'ytd'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-2.5 py-1 rounded-lg font-semibold uppercase text-[11px] transition-colors ${
                  timeframe === t
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={handlePrintBrief}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" /> Print Brief
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25 transition-all"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Main Revenue Trajectory Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Revenue & Pipeline Velocity ({selectedCurrency})
            </h2>
            <p className="text-xs text-slate-500">
              Actual settled revenue vs. active pipeline projections and annual quota target
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono font-semibold">
            <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> Settled Revenue
            </span>
            <span className="flex items-center gap-1.5 text-purple-500">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Pipeline
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={convertedRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorPipe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
              <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis
                tickLine={false}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                tickFormatter={(val) => formatCurrency(val, selectedCurrency, true)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px'
                }}
                formatter={(val: any) => [formatCurrency(Number(val), selectedCurrency), '']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
              <Area type="monotone" dataKey="pipeline" stroke="#a855f7" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorPipe)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Column Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deal Stage Distribution */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Active Stage Conversion Funnel
            </h3>
            <p className="text-xs text-slate-500">Distribution of deals currently progressing through sales stages</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageCounts} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.2} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis dataKey="stage" type="category" tick={{ fontSize: 11, fill: '#94a3b8' }} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {stageCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Revenue Geographic Share */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Regional Revenue Distribution
            </h3>
            <p className="text-xs text-slate-500">Geographic share of closed accounts across international subsidiaries</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={regionalData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {regionalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  formatter={(val: any) => [`${val}% Share`, 'Volume']}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(val) => <span className="text-xs text-slate-600 dark:text-slate-300">{val}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
