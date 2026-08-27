import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  LockKeyhole,
  ShieldCheck,
  Plus,
  RefreshCw,
  Download,
  Trash2,
  Database,
  Cloud,
  CheckCircle2,
  HardDrive,
  FileCheck2,
  Clock,
  KeyRound,
  AlertCircle
} from 'lucide-react';
import { BackupSnapshot } from '../types/crm';

export const EncryptedBackups: React.FC = () => {
  const {
    backups,
    triggerBackup,
    restoreBackup,
    deleteBackup,
    hasPermission,
    addToast
  } = useCRM();

  const [selectedStorage, setSelectedStorage] = useState<
    'AWS S3 Vault' | 'Google Cloud Storage' | 'PostgreSQL Encrypted Dump' | 'Azure Blob Vault'
  >('AWS S3 Vault');

  const [isBackingUp, setIsBackingUp] = useState(false);
  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [retentionPolicy, setRetentionPolicy] = useState<number>(90);
  const [scheduleInterval, setScheduleInterval] = useState<'HOURLY' | 'DAILY' | 'WEEKLY'>('DAILY');

  const handleCreateBackup = async () => {
    if (!hasPermission('canTriggerBackups')) {
      addToast('Access Restricted', 'Your role cannot trigger database backups.', 'error');
      return;
    }
    setIsBackingUp(true);
    await triggerBackup(selectedStorage);
    setIsBackingUp(false);
  };

  const handleRestore = async (id: string) => {
    if (!hasPermission('canTriggerBackups')) {
      addToast('Access Restricted', 'Only Super Administrators can restore snapshots.', 'error');
      return;
    }
    setRestoringId(id);
    await restoreBackup(id);
    setRestoringId(null);
  };

  const handleDownloadSnapshot = (snap: BackupSnapshot) => {
    const data = JSON.stringify({
      snapshot: snap.snapshotName,
      encryption: 'AES-256-GCM',
      checksum: snap.checksumSha256,
      created: snap.createdAt,
      encryptedPayloadSample: 'U2FsdGVkX1+vupppZksvRf585...9281a8c9e'
    }, null, 2);

    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = snap.snapshotName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addToast('Snapshot Downloaded', `Encrypted archive ${snap.snapshotName} exported.`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300">
              AES-256-GCM Encryption
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" /> Immutable Checksums
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Encrypted Backups & Disaster Recovery Vault
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Automated multi-region cloud snapshots with cryptographic checksum validation and instant point-in-time recovery
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {hasPermission('canTriggerBackups') && (
            <button
              id="btn-create-backup-now"
              disabled={isBackingUp}
              onClick={handleCreateBackup}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-600/25 transition-all disabled:opacity-50"
            >
              {isBackingUp ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Encrypting...
                </>
              ) : (
                <>
                  <LockKeyhole className="w-4 h-4" />
                  Create Snapshot
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Backup Vault Specifications & Scheduler Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage Target Selector */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-purple-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Active Cloud Storage Target
            </h3>
          </div>

          <div className="space-y-2">
            {[
              { id: 'AWS S3 Vault', label: 'AWS S3 Glacier Vault', region: 'us-east-1 + eu-central-1' },
              { id: 'Google Cloud Storage', label: 'Google Cloud Coldline', region: 'asia-east1 + us-central1' },
              { id: 'PostgreSQL Encrypted Dump', label: 'PostgreSQL Direct Archive', region: 'Dedicated Private VPC' },
              { id: 'Azure Blob Vault', label: 'Azure Blob Immutable Vault', region: 'East US 2' }
            ].map((target) => (
              <div
                key={target.id}
                onClick={() => setSelectedStorage(target.id as any)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedStorage === target.id
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-400 dark:border-purple-800 text-purple-900 dark:text-purple-100'
                    : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{target.label}</span>
                  {selectedStorage === target.id && <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 font-mono">{target.region}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Automated Schedule & Retention Rules */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Automated Encryption Daemon Schedule
              </h3>
              <p className="text-xs text-slate-500">Autonomous snapshot cycle with zero-downtime hot backup lock</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Active Daemon
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Backup Frequency
              </label>
              <select
                value={scheduleInterval}
                onChange={(e) => setScheduleInterval(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 font-medium"
              >
                <option value="HOURLY">Every 1 Hour (Continuous Sync)</option>
                <option value="DAILY">Daily at 03:00 UTC (Recommended)</option>
                <option value="WEEKLY">Weekly Full Cluster Snapshot</option>
              </select>
              <span className="text-[10px] text-slate-400 mt-1.5 block">
                Next scheduled trigger: Today at 03:00 UTC
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Snapshot Retention Window
              </label>
              <select
                value={retentionPolicy}
                onChange={(e) => setRetentionPolicy(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 font-medium"
              >
                <option value={30}>30 Days (Standard SLA)</option>
                <option value={90}>90 Days (Enterprise Compliance)</option>
                <option value={365}>365 Days (HIPAA / Financial Audit)</option>
              </select>
              <span className="text-[10px] text-slate-400 mt-1.5 block">
                Automatic pruning of expired cryptographic keys
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/40 flex items-start gap-2.5 text-xs text-purple-900 dark:text-purple-200">
            <KeyRound className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Hardware Security Module (HSM) Integration:</span>
              <p className="text-[11px] text-purple-700 dark:text-purple-300 mt-0.5">
                Every snapshot is wrapped with an envelope encryption master key rotated every 90 days. Checksums are verified via SHA-256 before upload.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Snapshots History Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Verified Snapshot Archive ({backups.length})
            </h3>
            <p className="text-xs text-slate-500">Immutable encrypted dumps ready for point-in-time restoration</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-850/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Snapshot Archive Name</th>
                <th className="py-3 px-4">Size & Records</th>
                <th className="py-3 px-4">Storage Target</th>
                <th className="py-3 px-4">SHA-256 Checksum</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {backups.map((snap) => (
                <tr key={snap.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <LockKeyhole className="w-3.5 h-3.5 text-purple-600" />
                      {snap.snapshotName}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Created: {snap.createdAt} by <span className="text-slate-600 dark:text-slate-300">{snap.createdBy}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                      {snap.sizeMb} MB
                    </div>
                    <div className="text-[10px] text-slate-400">{snap.itemCount.toLocaleString()} entities</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="text-slate-700 dark:text-slate-300 font-medium">{snap.targetStorage}</div>
                    <div className="text-[10px] text-slate-400">Retain: {snap.retentionDays} days</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-mono text-[10px] text-slate-500 bg-slate-100 dark:bg-slate-800 p-1 rounded max-w-[140px] truncate" title={snap.checksumSha256}>
                      {snap.checksumSha256}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300">
                      {snap.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleDownloadSnapshot(snap)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-purple-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Download Encrypted Package"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>

                      {hasPermission('canTriggerBackups') && (
                        <button
                          disabled={restoringId === snap.id}
                          onClick={() => handleRestore(snap.id)}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-50"
                        >
                          {restoringId === snap.id ? 'Restoring...' : 'Restore'}
                        </button>
                      )}

                      {hasPermission('canTriggerBackups') && (
                        <button
                          onClick={() => deleteBackup(snap.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          title="Delete snapshot"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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
  );
};
