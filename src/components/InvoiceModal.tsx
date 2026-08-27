import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { X, FileText, Plus, Trash2, DollarSign, Building, User } from 'lucide-react';
import { Invoice, InvoiceItem, CurrencyCode } from '../types/crm';
import { CURRENCIES } from '../lib/currencies';

interface InvoiceModalProps {
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ onClose }) => {
  const { addInvoice, contacts, selectedCurrency } = useCRM();

  const [customerName, setCustomerName] = useState(contacts[0]?.name || '');
  const [customerEmail, setCustomerEmail] = useState(contacts[0]?.email || '');
  const [company, setCompany] = useState(contacts[0]?.company || '');
  const [currency, setCurrency] = useState<CurrencyCode>(selectedCurrency);
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState('Stripe Corporate Card');
  const [notes, setNotes] = useState('Net 14 payment terms. Enterprise SLA included.');

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: `itm_${Date.now()}_1`,
      description: 'OmniSync Cloud Platform Enterprise Annual License (Tier 1)',
      quantity: 1,
      unitPrice: 24000,
      total: 24000
    },
    {
      id: `itm_${Date.now()}_2`,
      description: 'PostgreSQL Real-time Replicated Pool + Encrypted Vault SLA',
      quantity: 1,
      unitPrice: 6000,
      total: 6000
    }
  ]);

  const handleItemChange = (index: number, field: 'description' | 'quantity' | 'unitPrice', val: any) => {
    const next = [...items];
    const item = { ...next[index], [field]: val };
    if (field === 'quantity' || field === 'unitPrice') {
      item.total = Number(item.quantity) * Number(item.unitPrice);
    }
    next[index] = item;
    setItems(next);
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `itm_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
        description: 'New service line item',
        quantity: 1,
        unitPrice: 1000,
        total: 1000
      }
    ]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const subtotal = items.reduce((acc, it) => acc + it.total, 0);
  const taxAmount = subtotal * 0.1; // 10% standard
  const totalAmount = subtotal + taxAmount;

  const handleSelectCustomer = (name: string) => {
    setCustomerName(name);
    const target = contacts.find((c) => c.name === name);
    if (target) {
      setCustomerEmail(target.email);
      setCompany(target.company);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !company || items.length === 0) return;

    addInvoice({
      customerName,
      customerEmail,
      company,
      amount: totalAmount,
      taxAmount,
      currency,
      status: 'PENDING',
      issueDate,
      dueDate,
      items,
      paymentMethod,
      gatewaySyncStatus: 'synced',
      notes
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Generate Enterprise Invoice
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Multi-currency billing engine with automated payment gateway sync
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Customer info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Recipient Customer *
              </label>
              <select
                value={customerName}
                onChange={(e) => handleSelectCustomer(e.target.value)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              >
                {contacts.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} ({c.company})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company / Entity
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>
                    {c} ({CURRENCIES[c].symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Payment Channel
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
              >
                <option value="Stripe Corporate Card">Stripe Corporate Card</option>
                <option value="ACH Direct Debit">ACH Direct Debit</option>
                <option value="SEPA B2B Wire">SEPA B2B Wire</option>
                <option value="SAP ERP Invoiced">SAP ERP Invoiced</option>
              </select>
            </div>
          </div>

          {/* Line items table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Itemized Services & Licenses
              </label>
              <button
                type="button"
                onClick={addItem}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>

            <div className="space-y-2">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <input
                    type="text"
                    required
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                    className="flex-1 px-2.5 py-1.5 text-xs bg-transparent border-0 outline-none text-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                    className="w-16 px-2 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-center outline-none"
                    placeholder="Qty"
                  />
                  <input
                    type="number"
                    min="0"
                    step="50"
                    value={item.unitPrice}
                    onChange={(e) => handleItemChange(index, 'unitPrice', Number(e.target.value))}
                    className="w-24 px-2 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-right font-mono outline-none"
                    placeholder="Price"
                  />
                  <span className="w-20 text-right text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                    {CURRENCIES[currency]?.symbol}
                    {item.total.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    disabled={items.length <= 1}
                    className="p-1 text-slate-400 hover:text-rose-500 disabled:opacity-30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Totals calculation summary */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Subtotal:</span>
              <span className="font-mono">{CURRENCIES[currency]?.symbol}{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Estimated Tax (10%):</span>
              <span className="font-mono">{CURRENCIES[currency]?.symbol}{taxAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-slate-100 pt-1.5 border-t border-slate-200 dark:border-slate-700">
              <span>Total Invoice Amount:</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {CURRENCIES[currency]?.symbol}{totalAmount.toLocaleString()} {currency}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Payment Terms & Remittance Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30 transition-all"
            >
              Issue Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
