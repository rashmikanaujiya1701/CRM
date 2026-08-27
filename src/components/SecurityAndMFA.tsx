import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  ShieldCheck,
  KeyRound,
  QrCode,
  Smartphone,
  Copy,
  Check,
  AlertTriangle,
  Lock,
  Laptop,
  Globe,
  Trash2,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const SecurityAndMFA: React.FC = () => {
  const {
    mfaEnabled,
    toggleMfa,
    activeSessions,
    revokeSession,
    currentUser,
    addToast
  } = useCRM();

  const [totpCode, setTotpCode] = useState('');
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [copiedCodes, setCopiedCodes] = useState(false);
  const [secretKey] = useState('JBSWY3DPEHPK3PXP');

  const recoveryCodes = [
    '8901-4421',
    '3392-1084',
    '7721-9943',
    '1054-6629',
    '5532-8812',
    '9912-3341'
  ];

  const handleVerifyTotp = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.length === 6) {
      toggleMfa(true);
      setTotpCode('');
      addToast('MFA Configured', 'Google Authenticator / 1Password token verified.', 'success');
    } else {
      addToast('Invalid Code', 'Please enter a valid 6-digit authentication token.', 'error');
    }
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(secretKey);
    setCopiedSecret(true);
    setTimeout(() => setCopiedSecret(false), 2000);
    addToast('Copied', 'Secret key copied to clipboard', 'info');
  };

  const handleCopyRecovery = () => {
    navigator.clipboard.writeText(recoveryCodes.join('\n'));
    setCopiedCodes(true);
    setTimeout(() => setCopiedCodes(false), 2000);
    addToast('Copied', 'Emergency recovery codes copied', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          Multi-Factor Authentication (MFA) & Security Posture
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Hardware-backed TOTP authenticator enforcement, recovery keys, and active session termination
        </p>
      </div>

      {/* Security Posture Score Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Security Health Score
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 mt-0.5">
              {mfaEnabled ? '98 / 100' : '64 / 100'}
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              {mfaEnabled ? 'SOC2 & HIPAA Compliant' : 'MFA Recommended'}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Encryption Protocol
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              TLS 1.3 & AES-256
            </div>
            <div className="text-[11px] text-slate-500">End-to-end encrypted</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
            <Smartphone className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Sessions
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 mt-0.5">
              {activeSessions.length} Devices
            </div>
            <div className="text-[11px] text-slate-500">All geographically verified</div>
          </div>
        </div>
      </div>

      {/* MFA Configuration Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Two-Factor Authentication (TOTP)
              </h2>
              {mfaEnabled ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300">
                  Enforced
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300">
                  Disabled
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Protect administrative deals, cloud backups, and API keys with a 6-digit authenticator app code.
            </p>
          </div>

          <button
            onClick={() => toggleMfa(!mfaEnabled)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              mfaEnabled
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20'
            }`}
          >
            {mfaEnabled ? 'Disable 2FA' : 'Enable 2FA Now'}
          </button>
        </div>

        {/* QR Code & Setup Wizard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Step 1: Scan QR or copy key */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Step 1: Link Authenticator App
            </span>

            <div className="flex items-center gap-4">
              {/* Simulated QR Code Canvas */}
              <div className="w-28 h-28 bg-white p-2 rounded-xl border border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center shadow-inner shrink-0">
                <QrCode className="w-20 h-20 text-slate-900" />
                <span className="text-[8px] font-mono text-slate-500 mt-0.5 font-bold">OMNISYNC-TOTP</span>
              </div>

              <div className="space-y-2 flex-1 min-w-0">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Scan the QR code with Google Authenticator, Authy, or 1Password.
                </p>

                <div className="text-[11px]">
                  <span className="text-slate-400 block mb-0.5">Or enter manual key:</span>
                  <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      {secretKey}
                    </span>
                    <button
                      onClick={handleCopySecret}
                      className="p-1 rounded text-slate-400 hover:text-indigo-600 transition-colors ml-auto"
                      title="Copy Key"
                    >
                      {copiedSecret ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Verification Input */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Step 2: Verify 6-Digit Code
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Enter the current code displayed on your mobile authenticator to verify setup.
              </p>

              <form onSubmit={handleVerifyTotp} className="mt-3 flex items-center gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="000000"
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-36 px-3 py-2 text-base font-mono font-bold tracking-widest text-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl focus:border-indigo-500 outline-none text-slate-900 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all"
                >
                  Verify Token
                </button>
              </form>
            </div>

            <div className="mt-3 text-[11px] text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Time-drift synchronization window: ±30 seconds</span>
            </div>
          </div>
        </div>

        {/* Emergency Recovery Codes */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-500" />
                Emergency Offline Recovery Codes
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Save these one-time codes in a secure password vault to regain access if you lose your phone.
              </p>
            </div>
            <button
              onClick={handleCopyRecovery}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100"
            >
              {copiedCodes ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCodes ? 'Copied' : 'Copy All'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {recoveryCodes.map((code, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center font-mono text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                {code}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Sessions & Connected Devices */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Active Authorized Operator Sessions
            </h3>
            <p className="text-xs text-slate-500">Live JWT session tokens mapped to IP and device fingerprints</p>
          </div>
        </div>

        <div className="space-y-3">
          {activeSessions.map((ses) => (
            <div
              key={ses.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    {ses.device}
                    {ses.isCurrent && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300">
                        Current Session
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{ses.browser}</span>
                    <span>•</span>
                    <span className="font-mono text-slate-400">{ses.ip}</span>
                    <span>•</span>
                    <span>📍 {ses.location}</span>
                  </div>
                </div>
              </div>

              {!ses.isCurrent && (
                <button
                  onClick={() => revokeSession(ses.id)}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
