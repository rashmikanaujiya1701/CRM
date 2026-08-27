import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  ShieldCheck,
  Lock,
  UserCheck,
  Users,
  KeyRound,
  FileCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Database,
  History
} from 'lucide-react';
import { UserRole, RolePermissions } from '../types/crm';

export const RBACManagement: React.FC = () => {
  const {
    currentRole,
    setRoleOverride,
    rolePermissions,
    updateRolePermissions,
    users,
    switchUser,
    currentUser,
    auditLogs,
    hasPermission
  } = useCRM();

  const [selectedRoleToEdit, setSelectedRoleToEdit] = useState<UserRole>('SALES_MANAGER');

  const capabilitiesList: { key: keyof RolePermissions; label: string; description: string }[] = [
    {
      key: 'canManageUsers',
      label: 'Manage Team & User Accounts',
      description: 'Create, edit, suspend, and configure employee profiles and assign credentials'
    },
    {
      key: 'canEditDeals',
      label: 'Create & Update Deals Pipeline',
      description: 'Progress deals across Kanban stages and change probability & value'
    },
    {
      key: 'canDeleteDeals',
      label: 'Delete CRM Records',
      description: 'Hard prune deals, contacts, or accounts from the database'
    },
    {
      key: 'canViewFinancials',
      label: 'Access Financial & Revenue Reports',
      description: 'View aggregated MRR, ARR, invoice totals, and currency conversions'
    },
    {
      key: 'canManageInvoices',
      label: 'Issue Invoices & Manage Gateways',
      description: 'Generate tax invoices and trigger Stripe/ERP payment sync'
    },
    {
      key: 'canTriggerBackups',
      label: 'Trigger & Restore Encrypted Backups',
      description: 'Generate AES-256 cloud snapshots and restore database state'
    },
    {
      key: 'canManageERP',
      label: 'Configure ERP & PostgreSQL Sync',
      description: 'Modify SAP S/4HANA, NetSuite, and PostgreSQL connection parameters'
    },
    {
      key: 'canAccessApiLogs',
      label: 'Inspect API Request Logs & Replay',
      description: 'Access developer console, HTTP payloads, and debug logs'
    },
    {
      key: 'canExportData',
      label: 'Export Analytical Data & CSVs',
      description: 'Download bulk database extracts and executive report PDFs'
    }
  ];

  const handleTogglePermission = (capKey: keyof RolePermissions) => {
    if (!hasPermission('canEditPermissions') && currentRole !== 'SUPER_ADMIN') {
      alert('Only Super Administrators can modify role permission ACLs.');
      return;
    }
    const currentVal = rolePermissions[selectedRoleToEdit]?.[capKey] || false;
    updateRolePermissions(selectedRoleToEdit, { [capKey]: !currentVal });
  };

  const roleBadges: Record<UserRole, string> = {
    SUPER_ADMIN: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-300 dark:border-purple-800',
    SALES_MANAGER: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800',
    ACCOUNT_EXECUTIVE: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-300 dark:border-blue-800',
    CLIENT_PORTAL: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300">
              Zero Trust Security
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Role-Based Access Control (RBAC) & Governance
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Granular permission matrices, user profile assignments, and cryptographic access audit logging
          </p>
        </div>

        {/* Current Active Role Indicator */}
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-right">
            <span className="text-slate-400 text-[10px] block">Your Active Role:</span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{currentRole}</span>
          </div>
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Role Selection & Permissions Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Role Selector */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Role to Configure
          </h3>
          {(['SUPER_ADMIN', 'SALES_MANAGER', 'ACCOUNT_EXECUTIVE', 'CLIENT_PORTAL'] as UserRole[]).map((r) => {
            const isSelected = selectedRoleToEdit === r;
            return (
              <button
                key={r}
                onClick={() => setSelectedRoleToEdit(r)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{r.replace('_', ' ')}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                </div>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {r === 'SUPER_ADMIN' && 'Full root administrative governance across backups, ERP syncs, and team members.'}
                  {r === 'SALES_MANAGER' && 'Deal pipeline management, financial revenue insights, and invoice creation.'}
                  {r === 'ACCOUNT_EXECUTIVE' && 'Day-to-day deal creation and lead qualification with restricted delete capabilities.'}
                  {r === 'CLIENT_PORTAL' && 'Restricted client-facing view for invoice tracking, contract downloads, and self-service.'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right column: Permissions Checklist Matrix */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Security Capabilities: {selectedRoleToEdit.replace('_', ' ')}
              </h3>
              <p className="text-xs text-slate-500">Toggle active authorization flags for this role</p>
            </div>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${roleBadges[selectedRoleToEdit]}`}>
              {selectedRoleToEdit}
            </span>
          </div>

          <div className="space-y-3">
            {capabilitiesList.map((cap) => {
              const isEnabled = rolePermissions[selectedRoleToEdit]?.[cap.key] || false;
              const isSuperAdminEditing = selectedRoleToEdit === 'SUPER_ADMIN';

              return (
                <div
                  key={cap.key}
                  onClick={() => !isSuperAdminEditing && handleTogglePermission(cap.key)}
                  className={`flex items-start justify-between p-3 rounded-xl border transition-all ${
                    isEnabled
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/60'
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  } ${!isSuperAdminEditing ? 'cursor-pointer hover:border-indigo-400' : 'cursor-not-allowed opacity-90'}`}
                >
                  <div className="flex-1 pr-4">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {cap.label}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {cap.description}
                    </p>
                  </div>

                  <div className="pt-0.5">
                    <div
                      className={`w-9 h-5 flex items-center rounded-full p-1 transition-colors ${
                        isEnabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    >
                      <div
                        className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                          isEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Users Roster */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Active Member Directory & Role Assignment
            </h3>
            <p className="text-xs text-slate-500">Team members with configured access keys and MFA enforcement</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-3">
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    {u.name}
                    {u.mfaEnabled && (
                      <span className="p-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400" title="MFA Enforced">
                        <Lock className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">{u.email}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{u.department}</div>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${roleBadges[u.role]}`}>
                  {u.role.replace('_', ' ')}
                </span>
                <div className="mt-2">
                  <button
                    onClick={() => switchUser(u.id)}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Login As
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Audit Trail Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <History className="w-4 h-4 text-indigo-500" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Immutable Security Audit Trail
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase text-slate-500">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Operator</th>
                <th className="py-2.5 px-3">Module</th>
                <th className="py-2.5 px-3">Action Description</th>
                <th className="py-2.5 px-3">IP Address</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-400">{log.timestamp}</td>
                  <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">{log.user}</td>
                  <td className="py-3 px-3">
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {log.module}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{log.details}</td>
                  <td className="py-3 px-3 font-mono text-slate-400">{log.ipAddress}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        log.status === 'success'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {log.status}
                    </span>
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
