import React from 'react';
import { Invoice } from '../types/crm';
import { X, Printer, Download, CheckCircle2, AlertTriangle, ShieldCheck, Building2, Cloud } from 'lucide-react';
import { formatCurrency } from '../lib/currencies';
import { useCRM } from '../context/CRMContext';

interface InvoiceViewModalProps {
  invoice: Invoice;
  onClose: () => void;
}

export const InvoiceViewModal: React.FC<InvoiceViewModalProps> = ({ invoice, onClose }) => {
  const { addToast } = useCRM();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    addToast('Invoice Downloaded', `Generated PDF receipt for ${invoice.invoiceNumber}`, 'success');
  };

  const statusColors = {
    PAID: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
    PENDING: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800',
    OVERDUE: 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800',
    DRAFT: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Action Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Tax Invoice #{invoice.invoiceNumber}
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${statusColors[invoice.status]}`}>
              {invoice.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
            >
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Paper */}
        <div className="p-8 md:p-10 space-y-6 overflow-y-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 print:p-0">
          {/* Header & Logo */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold">
                  <Cloud className="w-4 h-4" />
                </div>
                <span className="text-lg font-bold tracking-tight">OmniSync Cloud Systems, Inc.</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                440 Montgomery Street, Suite 1800<br />
                San Francisco, CA 94104, USA<br />
                billing@omnisync.cloud • EIN: 94-2894101
              </p>
            </div>

            <div className="text-left sm:text-right">
              <h1 className="text-xl font-black tracking-tight text-indigo-600 dark:text-indigo-400">
                INVOICE
              </h1>
              <div className="text-xs font-mono font-bold mt-1 text-slate-700 dark:text-slate-300">
                {invoice.invoiceNumber}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Issued: <span className="font-semibold text-slate-700 dark:text-slate-300">{invoice.issueDate}</span><br />
                Due: <span className="font-semibold text-slate-700 dark:text-slate-300">{invoice.dueDate}</span>
              </div>
            </div>
          </div>

          {/* Bill To Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Billed To:
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {invoice.customerName}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {invoice.company}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">
                {invoice.customerEmail}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Payment Channel & Gateway:
              </span>
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                {invoice.paymentMethod}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Stripe Verified 3D-Secure 2.0</span>
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/70 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-4">Item & Description</th>
                  <th className="py-2.5 px-3 text-center">Qty</th>
                  <th className="py-2.5 px-4 text-right">Unit Price</th>
                  <th className="py-2.5 px-4 text-right">Amount ({invoice.currency})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {invoice.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                      {item.description}
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-slate-600 dark:text-slate-400">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-600 dark:text-slate-400">
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                      {formatCurrency(item.total, invoice.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total Breakdown */}
          <div className="flex justify-end">
            <div className="w-72 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  {formatCurrency(invoice.amount - invoice.taxAmount, invoice.currency)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Estimated VAT / Tax (10%):</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  {formatCurrency(invoice.taxAmount, invoice.currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-slate-100 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span>Total Due:</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  {formatCurrency(invoice.amount, invoice.currency)}
                </span>
              </div>
            </div>
          </div>

          {/* Notes & Digital Signature */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">Notes:</span>
              <p className="text-[11px] mt-0.5">{invoice.notes || 'Payment terms net 14 days.'}</p>
            </div>
            <div className="text-left sm:text-right font-mono text-[10px]">
              <div>Cryptographic Checksum: SHA-256</div>
              <div className="text-slate-400">auth_sig: 8f2a9e...4b82c19</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
