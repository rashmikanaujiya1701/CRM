import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  Mail,
  Send,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Settings2,
  Server,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Eye
} from 'lucide-react';
import { NotificationTemplate } from '../types/crm';

export const EmailAndAutomations: React.FC = () => {
  const {
    notificationTemplates,
    updateNotificationTemplate,
    notificationDispatches,
    sendTestNotification,
    addToast
  } = useCRM();

  const [previewingTemplate, setPreviewingTemplate] = useState<NotificationTemplate | null>(null);
  const [testRecipient, setTestRecipient] = useState('executive@enterprise-client.io');

  const handleToggle = (id: string, currentEnabled: boolean) => {
    updateNotificationTemplate(id, { enabled: !currentEnabled });
    addToast(
      !currentEnabled ? 'Automation Activated' : 'Automation Paused',
      `Event trigger status changed.`,
      !currentEnabled ? 'success' : 'info'
    );
  };

  const handleSendTest = (templateId: string) => {
    sendTestNotification(templateId, testRecipient);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300">
              Automated Email Dispatcher
            </span>
            <span className="text-[11px] text-indigo-600 dark:text-indigo-400 flex items-center gap-1 font-mono">
              <Zap className="w-3.5 h-3.5" /> Event-Driven Webhooks
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Automated Email Notifications & Key Event Triggers
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time transactional email pipelines notifying clients, account executives, and administrators
          </p>
        </div>
      </div>

      {/* SMTP Relay Health Status */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Transactional Cloud Mail Relay (Amazon SES / SendGrid Cluster)
              </h2>
              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-600 border border-emerald-300">
                TLS 1.3 Verified
              </span>
            </div>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              Host: email-smtp.us-east-1.amazonaws.com • Port: 587 • DKIM / SPF Signed
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <div>
            <span className="text-slate-400 text-[10px] block uppercase font-bold">Delivery Rate</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-sm">
              99.8%
            </span>
          </div>
          <div>
            <span className="text-slate-400 text-[10px] block uppercase font-bold">Average Latency</span>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-sm">
              340 ms
            </span>
          </div>
        </div>
      </div>

      {/* Automation Templates List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Configured Event Triggers & Templates
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            {notificationTemplates.filter((t) => t.enabled).length} of {notificationTemplates.length} Triggers Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notificationTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all shadow-sm space-y-4 ${
                tpl.enabled
                  ? 'border-slate-200 dark:border-slate-800'
                  : 'border-slate-200/60 dark:border-slate-800/60 opacity-70'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Event: {tpl.triggerEvent}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                    {tpl.name}
                  </h3>
                </div>

                <button
                  onClick={() => handleToggle(tpl.id, tpl.enabled)}
                  className={`p-1 rounded-lg transition-colors ${
                    tpl.enabled
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                  title={tpl.enabled ? 'Disable trigger' : 'Enable trigger'}
                >
                  {tpl.enabled ? (
                    <ToggleRight className="w-8 h-8 text-emerald-500" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-slate-400" />
                  )}
                </button>
              </div>

              {/* Subject line preview */}
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">
                  Subject Line:
                </span>
                <span className="font-mono text-slate-800 dark:text-slate-200 mt-0.5 block truncate">
                  {tpl.subject}
                </span>
              </div>

              {/* Channels */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Channels:</span>
                {tpl.channels.map((ch) => (
                  <span
                    key={ch}
                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                  >
                    {ch}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setPreviewingTemplate(tpl)}
                  className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview Template
                </button>

                <button
                  onClick={() => handleSendTest(tpl.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors"
                >
                  <Send className="w-3 h-3" />
                  Send Test Email
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dispatches Recent Log */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Recent Automated Email Dispatches
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Recipient</th>
                <th className="py-2.5 px-3">Trigger Event</th>
                <th className="py-2.5 px-3">Delivery Status</th>
                <th className="py-2.5 px-3">Snippet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {notificationDispatches.map((dsp) => (
                <tr key={dsp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2 px-3 text-slate-400 font-mono text-[11px]">{dsp.timestamp}</td>
                  <td className="py-2 px-3 font-semibold text-slate-800 dark:text-slate-200 font-mono">{dsp.recipient}</td>
                  <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{dsp.templateName}</td>
                  <td className="py-2 px-3">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      {dsp.status}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-slate-500 truncate max-w-xs">{dsp.messageSnippet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Template Preview Modal */}
      {previewingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Email Preview: {previewingTemplate.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewingTemplate(null)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs space-y-1">
                <div>
                  <span className="text-slate-400">From:</span> OmniSync Cloud Notifications &lt;no-reply@omnisync.cloud&gt;
                </div>
                <div>
                  <span className="text-slate-400">Subject:</span> {previewingTemplate.subject}
                </div>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                {previewingTemplate.bodyTemplate}
              </div>
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setPreviewingTemplate(null)}
                className="px-4 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
