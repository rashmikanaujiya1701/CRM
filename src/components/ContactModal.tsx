import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { X, User, Building, Mail, Phone, Tag, ShieldCheck } from 'lucide-react';
import { Contact, CurrencyCode } from '../types/crm';
import { CURRENCIES } from '../lib/currencies';

interface ContactModalProps {
  contactToEdit?: Contact;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ contactToEdit, onClose }) => {
  const { addContact, updateContact, selectedCurrency } = useCRM();

  const [name, setName] = useState(contactToEdit?.name || '');
  const [email, setEmail] = useState(contactToEdit?.email || '');
  const [phone, setPhone] = useState(contactToEdit?.phone || '+1 (555) ');
  const [company, setCompany] = useState(contactToEdit?.company || '');
  const [role, setRole] = useState(contactToEdit?.role || 'Director of Operations');
  const [status, setStatus] = useState<'lead' | 'customer' | 'partner' | 'churned'>(
    contactToEdit?.status || 'lead'
  );
  const [leadScore, setLeadScore] = useState(contactToEdit?.leadScore || 75);
  const [totalDealsValue, setTotalDealsValue] = useState(contactToEdit?.totalDealsValue || 0);
  const [currency, setCurrency] = useState<CurrencyCode>(contactToEdit?.currency || selectedCurrency);
  const [tagInput, setTagInput] = useState(contactToEdit?.tags.join(', ') || 'VIP, Cloud Infrastructure');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (contactToEdit) {
      updateContact(contactToEdit.id, {
        name,
        email,
        phone,
        company,
        role,
        status,
        leadScore: Number(leadScore),
        totalDealsValue: Number(totalDealsValue),
        currency,
        tags
      });
    } else {
      addContact({
        name,
        email,
        phone,
        company,
        role,
        status,
        leadScore: Number(leadScore),
        totalDealsValue: Number(totalDealsValue),
        currency,
        tags,
        lastContactedAt: 'Just now',
        avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?w=150&auto=format&fit=crop&q=80`
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {contactToEdit ? 'Edit Contact Profile' : 'Add New Contact or Lead'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Managed in PostgreSQL ledger & synced with ERP directories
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Maya Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Corporate Email *
              </label>
              <input
                type="email"
                required
                placeholder="maya@globalcorp.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company / Organization
              </label>
              <input
                type="text"
                placeholder="e.g. Apex Global Tech"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Job Title / Role
              </label>
              <input
                type="text"
                placeholder="VP of Engineering"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Account Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100 capitalize"
              >
                <option value="lead">Lead (Prospect)</option>
                <option value="customer">Active Customer</option>
                <option value="partner">Strategic Partner</option>
                <option value="churned">Churned / Inactive</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Lead Score Quality: {leadScore}/100
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={leadScore}
                onChange={(e) => setLeadScore(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Lifetime Deal Value
              </label>
              <input
                type="number"
                min="0"
                value={totalDealsValue}
                onChange={(e) => setTotalDealsValue(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Tags & Segments (comma separated)
            </label>
            <input
              type="text"
              placeholder="Enterprise, Healthcare, Decider"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="w-full px-3.5 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 outline-none text-slate-900 dark:text-slate-100"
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
              {contactToEdit ? 'Save Profile' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
