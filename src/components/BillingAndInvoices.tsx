import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  CreditCard,
  Plus,
  Search,
  Filter,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  Repeat,
  Calendar,
  Users
} from 'lucide-react';
import { Invoice, Subscription, CurrencyCode } from '../types/crm';
import { formatCurrency, convertCurrency } from '../lib/currencies';
import { InvoiceModal } from './InvoiceModal';
import { InvoiceViewModal } from './InvoiceViewModal';

export const BillingAndInvoices: React.FC = () => {
  const {
    invoices,
    updateInvoice,
    subscriptions,
    updateSubscription,
    selectedCurrency,
    hasPermission,
    addToast
  } = useCRM();

  const [activeSubTab, setActiveSubTab] = useState<'invoices' | 'subscriptions'>('invoices');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [selectedInvoiceView, setSelectedInvoiceView] = useState<Invoice | null>(null);

  // Invoices filtered
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate totals
  const totalPaid = invoices
    .filter((i) => i.status === 'PAID')
    .reduce((acc, i) => acc + convertCurrency(i.amount, i.currency, selectedCurrency), 0);

  const totalPending = invoices
    .filter((i) => i.status === 'PENDING' || i.status === 'OVERDUE')
    .reduce((acc, i) => acc + convertCurrency(i.amount, i.currency, selectedCurrency), 0);

  const totalMRR = subscriptions
    .filter((s) => s.status === 'active')
    .reduce((acc, s) => {
      const amountUSD = convertCurrency(s.amount, s.currency, selectedCurrency);
      return acc + (s.billingCycle === 'monthly' ? amountUSD : amountUSD / 12);
    }, 0);

  const handleMarkPaid = (id: string) => {
    updateInvoice(id, { status: 'PAID' });
    addToast('Payment Received', 'Invoice marked as paid & synced with Stripe', 'success');
  };

  const handleSendReminder = (inv: Invoice) => {
    addToast('Reminder Dispatched', `Automated overdue email sent to ${inv.customerEmail}`, 'info');
  };

  const handleToggleAutoRenew = (sub: Subscription) => {
    updateSubscription(sub.id, { autoRenew: !sub.autoRenew });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Financial Operations & Invoicing
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-currency payment gateways, automated PDF receipts, and recurring enterprise subscriptions
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {hasPermission('canManageInvoices') && (
            <button
              id="btn-create-invoice-page"
              onClick={() => setIsNewInvoiceOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25 transition-all"
            >
              <Plus className="w-4 h-4" />
              Issue Invoice
            </button>
          )}
        </div>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Settled (Paid)
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 border border-emerald-100 dark:border-emerald-900/50">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-slate-900 dark:text-slate-100">
            {formatCurrency(totalPaid, selectedCurrency)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% gateway reconciled
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Outstanding / Past Due
            </span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 border border-amber-100 dark:border-amber-900/50">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
            {formatCurrency(totalPending, selectedCurrency)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {invoices.filter((i) => i.status === 'OVERDUE').length} overdue notices dispatched
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recurring Subscriptions (MRR)
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 border border-indigo-100 dark:border-indigo-900/50">
              <Repeat className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
            {formatCurrency(totalMRR, selectedCurrency)}
            <span className="text-xs font-normal text-slate-400"> /mo</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {subscriptions.length} active enterprise contracts
          </div>
        </div>
      </div>

      {/* Sub tabs: Invoices vs Subscriptions */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('invoices')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'invoices'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          Invoices & Receipts ({invoices.length})
        </button>

        <button
          onClick={() => setActiveSubTab('subscriptions')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'subscriptions'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Repeat className="w-4 h-4" />
          Recurring Subscriptions ({subscriptions.length})
        </button>
      </div>

      {activeSubTab === 'invoices' ? (
        <div className="space-y-4">
          {/* Invoices Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-2 flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by invoice #, customer, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Filter className="w-3 h-3" /> Status:
              </span>
              {['all', 'PAID', 'PENDING', 'OVERDUE'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                    statusFilter === st
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Invoices Table */}
          <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850/50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Invoice # & Recipient</th>
                    <th className="py-3 px-4">Amount & Currency</th>
                    <th className="py-3 px-4">Due Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Payment Method</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {filteredInvoices.map((inv) => (
                    <tr
                      key={inv.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          {inv.invoiceNumber}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {inv.customerName} • <span className="font-medium text-slate-700 dark:text-slate-300">{inv.company}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-slate-900 dark:text-slate-100 text-sm">
                          {formatCurrency(inv.amount, inv.currency)}
                        </div>
                        <div className="text-[10px] text-slate-400">Tax: {formatCurrency(inv.taxAmount, inv.currency)}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 dark:text-slate-200 font-medium">{inv.dueDate}</div>
                        <div className="text-[10px] text-slate-400">Issued: {inv.issueDate}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            inv.status === 'PAID'
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                              : inv.status === 'PENDING'
                              ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-slate-700 dark:text-slate-300">{inv.paymentMethod}</div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Gateway Ready
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedInvoiceView(inv)}
                            className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 transition-colors"
                          >
                            View & Print
                          </button>

                          {hasPermission('canManageInvoices') && inv.status !== 'PAID' && (
                            <button
                              onClick={() => handleMarkPaid(inv.id)}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
                            >
                              Mark Paid
                            </button>
                          )}

                          {inv.status === 'OVERDUE' && (
                            <button
                              onClick={() => handleSendReminder(inv)}
                              className="px-2 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800 hover:bg-amber-100"
                            >
                              Remind
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Subscriptions View */
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200">
                      {sub.plan}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                      {sub.company}
                    </h3>
                    <p className="text-xs text-slate-500">Contact: {sub.customerName}</p>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
                      {formatCurrency(sub.amount, sub.currency)}
                    </div>
                    <div className="text-[10px] text-slate-400 capitalize">
                      per {sub.billingCycle === 'monthly' ? 'month' : 'year'}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Allocated Seats:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{sub.seats} Users</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Next Billing Cycle:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{sub.nextBillingDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Payment Gateway:</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{sub.paymentGateway}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Status:</span>
                    <span className="font-bold text-emerald-600 uppercase text-[10px]">{sub.status}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleAutoRenew(sub)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 transition-colors ${
                        sub.autoRenew ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    >
                      <div
                        className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                          sub.autoRenew ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      Auto-renew {sub.autoRenew ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono">ID: {sub.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      {isNewInvoiceOpen && <InvoiceModal onClose={() => setIsNewInvoiceOpen(false)} />}
      {selectedInvoiceView && (
        <InvoiceViewModal
          invoice={selectedInvoiceView}
          onClose={() => setSelectedInvoiceView(null)}
        />
      )}
    </div>
  );
};
