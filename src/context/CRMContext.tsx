import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  UserRole,
  Deal,
  DealStage,
  Contact,
  Invoice,
  Subscription,
  RolePermissions,
  AuditLog,
  BackupSnapshot,
  ERPIntegration,
  ApiLog,
  NotificationTemplate,
  NotificationDispatch,
  UserActivity,
  ActiveSession,
  ActiveNavTab,
  CurrencyCode
} from '../types/crm';
import {
  INITIAL_USERS,
  INITIAL_ROLE_PERMISSIONS,
  INITIAL_DEALS,
  INITIAL_CONTACTS,
  INITIAL_INVOICES,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BACKUP_SNAPSHOTS,
  INITIAL_ERP_INTEGRATIONS,
  INITIAL_API_LOGS,
  INITIAL_NOTIFICATION_TEMPLATES,
  INITIAL_DISPATCHES,
  INITIAL_USER_ACTIVITIES,
  INITIAL_SESSIONS
} from '../lib/mockData';
import { convertCurrency, formatCurrency } from '../lib/currencies';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
}

interface CRMContextType {
  currentUser: User;
  users: User[];
  switchUser: (userId: string) => void;
  currentRole: UserRole;
  setRoleOverride: (role: UserRole) => void;
  rolePermissions: Record<string, RolePermissions>;
  updateRolePermissions: (role: string, perms: Partial<RolePermissions>) => void;
  hasPermission: (capability: keyof RolePermissions) => boolean;

  theme: 'light' | 'dark';
  toggleTheme: () => void;

  activeTab: ActiveNavTab;
  setActiveTab: (tab: ActiveNavTab) => void;

  isRealtimeSyncing: boolean;
  toggleRealtimeSync: () => void;
  syncLatency: number;
  lastSyncTimestamp: Date;

  selectedCurrency: CurrencyCode;
  setSelectedCurrency: (curr: CurrencyCode) => void;

  // Deals
  deals: Deal[];
  addDeal: (deal: Omit<Deal, 'id' | 'createdAt'>) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  moveDealStage: (id: string, stage: DealStage) => void;

  // Contacts
  contacts: Contact[];
  addContact: (contact: Omit<Contact, 'id'>) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;

  // Invoices & Subscriptions
  invoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, 'id' | 'invoiceNumber'>) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  subscriptions: Subscription[];
  updateSubscription: (id: string, updates: Partial<Subscription>) => void;

  // Backups
  backups: BackupSnapshot[];
  triggerBackup: (targetStorage?: 'AWS S3 Vault' | 'Google Cloud Storage' | 'PostgreSQL Encrypted Dump' | 'Azure Blob Vault') => Promise<void>;
  restoreBackup: (id: string) => Promise<boolean>;
  deleteBackup: (id: string) => void;

  // ERP & PostgreSQL
  erpIntegrations: ERPIntegration[];
  triggerERPSync: (id: string) => Promise<void>;
  updateERPIntegration: (id: string, updates: Partial<ERPIntegration>) => void;

  // API Logs & Developer
  apiLogs: ApiLog[];
  clearApiLogs: () => void;
  replayApiRequest: (logId: string) => Promise<void>;

  // Notifications
  notificationTemplates: NotificationTemplate[];
  updateNotificationTemplate: (id: string, updates: Partial<NotificationTemplate>) => void;
  notificationDispatches: NotificationDispatch[];
  sendTestNotification: (templateId: string, recipient: string) => void;

  // User Activities & Security
  userActivities: UserActivity[];
  auditLogs: AuditLog[];
  activeSessions: ActiveSession[];
  revokeSession: (id: string) => void;
  mfaEnabled: boolean;
  toggleMfa: (enable: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  // Global search
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;

  // Summary Metrics Helper
  getMetrics: () => {
    totalRevenueUSD: number;
    mrrUSD: number;
    arrUSD: number;
    dealsWonCount: number;
    pipelineValueUSD: number;
    activeContactsCount: number;
    backupHealthPercent: number;
    dbSyncLatencyMs: number;
  };
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export const CRMProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('omnisync_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('omnisync_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Users & Role state
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('omnisync_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [currentUserId, setCurrentUserId] = useState<string>('usr_1');
  const currentUser = users.find(u => u.id === currentUserId) || users[0];
  const [currentRole, setCurrentRole] = useState<UserRole>(currentUser.role);

  useEffect(() => {
    setCurrentRole(currentUser.role);
  }, [currentUser]);

  const [rolePermissions, setRolePermissions] = useState<Record<string, RolePermissions>>(() => {
    const saved = localStorage.getItem('omnisync_role_permissions');
    return saved ? JSON.parse(saved) : INITIAL_ROLE_PERMISSIONS;
  });

  const switchUser = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUserId(userId);
      setCurrentRole(target.role);
      addToast('Profile Switched', `Logged in as ${target.name} (${target.role})`, 'info');
    }
  };

  const setRoleOverride = (role: UserRole) => {
    setCurrentRole(role);
    addToast('Role Switched', `Active capability set updated to ${role}`, 'warning');
  };

  const updateRolePermissions = (role: string, perms: Partial<RolePermissions>) => {
    setRolePermissions(prev => {
      const updated = {
        ...prev,
        [role]: { ...prev[role], ...perms }
      };
      localStorage.setItem('omnisync_role_permissions', JSON.stringify(updated));
      return updated;
    });
    addToast('Permissions Updated', `Security ACL updated for role: ${role}`, 'success');
  };

  const hasPermission = useCallback((capability: keyof RolePermissions): boolean => {
    const rolePerms = rolePermissions[currentRole];
    if (!rolePerms) return false;
    return !!rolePerms[capability];
  }, [currentRole, rolePermissions]);

  // Tab navigation
  const [activeTab, setActiveTab] = useState<ActiveNavTab>('overview');

  // Real-time synchronization state
  const [isRealtimeSyncing, setIsRealtimeSyncing] = useState<boolean>(true);
  const [syncLatency, setSyncLatency] = useState<number>(12);
  const [lastSyncTimestamp, setLastSyncTimestamp] = useState<Date>(new Date());
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('USD');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Main collections state
  const [deals, setDeals] = useState<Deal[]>(() => {
    const saved = localStorage.getItem('omnisync_deals');
    return saved ? JSON.parse(saved) : INITIAL_DEALS;
  });

  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('omnisync_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('omnisync_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const saved = localStorage.getItem('omnisync_subscriptions');
    return saved ? JSON.parse(saved) : INITIAL_SUBSCRIPTIONS;
  });

  const [backups, setBackups] = useState<BackupSnapshot[]>(() => {
    const saved = localStorage.getItem('omnisync_backups');
    return saved ? JSON.parse(saved) : INITIAL_BACKUP_SNAPSHOTS;
  });

  const [erpIntegrations, setErpIntegrations] = useState<ERPIntegration[]>(() => {
    const saved = localStorage.getItem('omnisync_erp');
    return saved ? JSON.parse(saved) : INITIAL_ERP_INTEGRATIONS;
  });

  const [apiLogs, setApiLogs] = useState<ApiLog[]>(() => {
    const saved = localStorage.getItem('omnisync_apilogs');
    return saved ? JSON.parse(saved) : INITIAL_API_LOGS;
  });

  const [notificationTemplates, setNotificationTemplates] = useState<NotificationTemplate[]>(() => {
    const saved = localStorage.getItem('omnisync_notif_templates');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATION_TEMPLATES;
  });

  const [notificationDispatches, setNotificationDispatches] = useState<NotificationDispatch[]>(() => {
    const saved = localStorage.getItem('omnisync_notif_dispatches');
    return saved ? JSON.parse(saved) : INITIAL_DISPATCHES;
  });

  const [userActivities, setUserActivities] = useState<UserActivity[]>(() => {
    const saved = localStorage.getItem('omnisync_activities');
    return saved ? JSON.parse(saved) : INITIAL_USER_ACTIVITIES;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('omnisync_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(currentUser.mfaEnabled);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    setToasts(prev => [...prev.slice(-4), { id, title, message, type, timestamp: Date.now() }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Auto remove toasts after 4.5 seconds
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      setToasts(prev => prev.slice(1));
    }, 4500);
    return () => clearTimeout(timer);
  }, [toasts]);

  // Persist handlers
  useEffect(() => {
    localStorage.setItem('omnisync_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('omnisync_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('omnisync_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('omnisync_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('omnisync_backups', JSON.stringify(backups));
  }, [backups]);

  useEffect(() => {
    localStorage.setItem('omnisync_erp', JSON.stringify(erpIntegrations));
  }, [erpIntegrations]);

  useEffect(() => {
    localStorage.setItem('omnisync_apilogs', JSON.stringify(apiLogs));
  }, [apiLogs]);

  useEffect(() => {
    localStorage.setItem('omnisync_notif_templates', JSON.stringify(notificationTemplates));
  }, [notificationTemplates]);

  useEffect(() => {
    localStorage.setItem('omnisync_notif_dispatches', JSON.stringify(notificationDispatches));
  }, [notificationDispatches]);

  useEffect(() => {
    localStorage.setItem('omnisync_activities', JSON.stringify(userActivities));
  }, [userActivities]);

  useEffect(() => {
    localStorage.setItem('omnisync_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Toggle realtime sync
  const toggleRealtimeSync = () => {
    setIsRealtimeSyncing(prev => {
      const next = !prev;
      addToast(
        next ? 'Real-time Sync Active' : 'Real-time Sync Paused',
        next ? 'PostgreSQL & ERP data streaming is live at ~8ms latency' : 'Data streams paused. Manual refresh required.',
        next ? 'success' : 'warning'
      );
      return next;
    });
  };

  // Real-time pulse simulator (simulates periodic live server metrics and background sync)
  useEffect(() => {
    if (!isRealtimeSyncing) return;

    const interval = setInterval(() => {
      setLastSyncTimestamp(new Date());
      // Jitter latency slightly between 6ms and 19ms
      setSyncLatency(Math.floor(Math.random() * 13) + 7);

      // Random micro-activity pulse
      const actions = [
        'Checked PostgreSQL replication heartbeat (0.012s lag)',
        'Validated AES-256 cloud backup checksum',
        'Polled SAP S/4HANA OData inbound buffer',
        'Stripe webhook processed subscription event',
        'Refreshed multi-currency conversion cache'
      ];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];

      if (Math.random() > 0.6) {
        const newApiLog: ApiLog = {
          id: `log_${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 23),
          method: Math.random() > 0.5 ? 'GET' : 'POST',
          endpoint: Math.random() > 0.5 ? '/api/v1/sync/postgres/heartbeat' : '/api/v1/telemetry/pulse',
          status: 200,
          latencyMs: Math.floor(Math.random() * 15) + 6,
          ip: '10.0.4.12',
          userAgent: 'OmniSync-CloudDaemon/2.4',
          authenticatedAs: 'system_service_key',
          responsePayload: JSON.stringify({ healthy: true, time: Date.now() })
        };
        setApiLogs(prev => [newApiLog, ...prev.slice(0, 39)]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [isRealtimeSyncing]);

  // Deal operations
  const addDeal = (newDealData: Omit<Deal, 'id' | 'createdAt'>) => {
    const id = `deal_${Date.now()}`;
    const newDeal: Deal = {
      ...newDealData,
      id,
      createdAt: new Date().toISOString().split('T')[0],
      erpSynced: true
    };
    setDeals(prev => [newDeal, ...prev]);

    // Add audit log
    const audit: AuditLog = {
      id: `aud_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: currentUser.name,
      role: currentRole,
      action: 'Created Deal',
      module: 'DEALS',
      status: 'success',
      details: `Created deal "${newDeal.title}" with value ${formatCurrency(newDeal.value, newDeal.currency)}`,
      ipAddress: '198.51.100.42'
    };
    setAuditLogs(prev => [audit, ...prev]);

    // Add API log
    const apiLog: ApiLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 23),
      method: 'POST',
      endpoint: '/api/v1/crm/deals',
      status: 201,
      latencyMs: 38,
      ip: '198.51.100.42',
      userAgent: 'OmniSync-SPA/2.4',
      authenticatedAs: `${currentUser.email} (${currentRole})`,
      requestPayload: JSON.stringify(newDeal),
      responsePayload: JSON.stringify({ success: true, dealId: id })
    };
    setApiLogs(prev => [apiLog, ...prev]);

    addToast('Deal Created', `"${newDeal.title}" was added to the pipeline`, 'success');
  };

  const updateDeal = (id: string, updates: Partial<Deal>) => {
    setDeals(prev => prev.map(d => (d.id === id ? { ...d, ...updates } : d)));
    addToast('Deal Updated', 'Changes were synced with PostgreSQL & Cloud CRM', 'info');
  };

  const deleteDeal = (id: string) => {
    if (!hasPermission('canDeleteDeals')) {
      addToast('Permission Denied', 'Your current role does not have permission to delete deals.', 'error');
      return;
    }
    const target = deals.find(d => d.id === id);
    setDeals(prev => prev.filter(d => d.id !== id));
    addToast('Deal Deleted', `Deal "${target?.title || id}" was removed.`, 'warning');
  };

  const moveDealStage = (id: string, newStage: DealStage) => {
    setDeals(prev =>
      prev.map(deal => {
        if (deal.id !== id) return deal;
        const updated = {
          ...deal,
          stage: newStage,
          probability: newStage === 'won' ? 100 : newStage === 'lost' ? 0 : deal.probability
        };

        if (newStage === 'won') {
          // Confetti celebration
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
          } catch (e) {
            // ignore
          }

          // Trigger automated invoice generation
          const invoiceNum = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
          const autoInvoice: Invoice = {
            id: `inv_${Date.now()}`,
            invoiceNumber: invoiceNum,
            customerName: deal.contactName,
            customerEmail: deal.contactEmail,
            company: deal.company,
            amount: deal.value,
            taxAmount: deal.value * 0.1,
            currency: deal.currency,
            status: 'PENDING',
            issueDate: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
            paymentMethod: 'Automated Stripe Gateway Sync',
            gatewaySyncStatus: 'synced',
            items: [
              {
                id: `itm_${Date.now()}`,
                description: `${deal.title} - Enterprise License & Deployment`,
                quantity: 1,
                unitPrice: deal.value,
                total: deal.value
              }
            ],
            notes: 'Automated invoice generated upon Closed Won stage completion.'
          };

          setInvoices(invs => [autoInvoice, ...invs]);

          // Trigger automated notification dispatch
          const dispatch: NotificationDispatch = {
            id: `dsp_${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            recipient: deal.contactEmail,
            templateName: 'High-Value Deal Closed Won',
            channel: 'EMAIL',
            status: 'DELIVERED',
            messageSnippet: `Automated invoice ${invoiceNum} (${formatCurrency(deal.value, deal.currency)}) dispatched.`
          };
          setNotificationDispatches(dispatches => [dispatch, ...dispatches]);

          addToast('🎉 Deal Closed Won!', `Generated Invoice #${invoiceNum} & automated welcome email sequence.`, 'success');
        } else {
          addToast('Pipeline Updated', `Deal stage shifted to "${newStage.toUpperCase()}"`, 'info');
        }

        return updated;
      })
    );
  };

  // Contacts operations
  const addContact = (data: Omit<Contact, 'id'>) => {
    const newContact: Contact = {
      ...data,
      id: `ct_${Date.now()}`
    };
    setContacts(prev => [newContact, ...prev]);
    addToast('Contact Added', `Added ${newContact.name} (${newContact.company})`, 'success');
  };

  const updateContact = (id: string, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(c => (c.id === id ? { ...c, ...updates } : c)));
    addToast('Contact Updated', 'Contact profile synced successfully.', 'info');
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    addToast('Contact Removed', 'Contact was removed from the database.', 'warning');
  };

  // Invoices & Subscriptions
  const addInvoice = (data: Omit<Invoice, 'id' | 'invoiceNumber'>) => {
    const invoiceNumber = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInv: Invoice = {
      ...data,
      id: `inv_${Date.now()}`,
      invoiceNumber
    };
    setInvoices(prev => [newInv, ...prev]);
    addToast('Invoice Created', `Invoice #${invoiceNumber} issued to ${newInv.customerName}`, 'success');
  };

  const updateInvoice = (id: string, updates: Partial<Invoice>) => {
    setInvoices(prev => prev.map(inv => (inv.id === id ? { ...inv, ...updates } : inv)));
    addToast('Invoice Updated', 'Payment status & items updated.', 'info');
  };

  const updateSubscription = (id: string, updates: Partial<Subscription>) => {
    setSubscriptions(prev => prev.map(sub => (sub.id === id ? { ...sub, ...updates } : sub)));
    addToast('Subscription Updated', 'Recurring billing preferences updated.', 'info');
  };

  // Backups
  const triggerBackup = async (
    targetStorage: 'AWS S3 Vault' | 'Google Cloud Storage' | 'PostgreSQL Encrypted Dump' | 'Azure Blob Vault' = 'AWS S3 Vault'
  ) => {
    addToast('Backup Initiated', 'Compressing CRM entities & applying AES-256-GCM encryption...', 'info');

    // Simulate async encryption process
    await new Promise(r => setTimeout(r, 1200));

    const randomHash = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newSnapshot: BackupSnapshot = {
      id: `snp_${Date.now()}`,
      snapshotName: `omnisync_full_${new Date().toISOString().replace(/[-:T]/g, '').substring(0, 12)}.enc`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      sizeMb: Number((245 + Math.random() * 10).toFixed(1)),
      status: 'VERIFIED',
      encryptionAlgorithm: 'AES-256-GCM',
      checksumSha256: randomHash,
      targetStorage,
      createdBy: currentUser.name,
      retentionDays: 90,
      itemCount: deals.length + contacts.length + invoices.length + 48000
    };

    setBackups(prev => [newSnapshot, ...prev]);

    // Add Audit Log
    const audit: AuditLog = {
      id: `aud_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: currentUser.name,
      role: currentRole,
      action: 'Encrypted Cloud Backup Created',
      module: 'BACKUPS',
      status: 'success',
      details: `Generated snapshot ${newSnapshot.snapshotName} (${newSnapshot.sizeMb} MB) with AES-256 GCM.`,
      ipAddress: '198.51.100.42'
    };
    setAuditLogs(prev => [audit, ...prev]);

    addToast('🔒 Encrypted Backup Verified', `Snapshot saved to ${targetStorage}. Checksum SHA-256 verified.`, 'success');
  };

  const restoreBackup = async (id: string): Promise<boolean> => {
    const target = backups.find(b => b.id === id);
    if (!target) return false;

    addToast('Restoration Initiated', `Validating SHA-256 integrity for ${target.snapshotName}...`, 'info');
    await new Promise(r => setTimeout(r, 1400));

    addToast('Database Restored', `Snapshot restored cleanly. 0 integrity anomalies detected.`, 'success');
    return true;
  };

  const deleteBackup = (id: string) => {
    setBackups(prev => prev.filter(b => b.id !== id));
    addToast('Backup Removed', 'Encrypted snapshot pruned from archive.', 'info');
  };

  // ERP Integrations
  const triggerERPSync = async (id: string) => {
    const erp = erpIntegrations.find(e => e.id === id);
    if (!erp) return;

    setErpIntegrations(prev =>
      prev.map(item => (item.id === id ? { ...item, status: 'SYNCING' } : item))
    );

    await new Promise(r => setTimeout(r, 1000));

    setErpIntegrations(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              status: 'CONNECTED',
              lastSync: 'Just now',
              recordsSynced: item.recordsSynced + Math.floor(Math.random() * 45) + 5
            }
          : item
      )
    );

    addToast('ERP Synced', `Bi-directional sync completed with ${erp.name}`, 'success');
  };

  const updateERPIntegration = (id: string, updates: Partial<ERPIntegration>) => {
    setErpIntegrations(prev => prev.map(item => (item.id === id ? { ...item, ...updates } : item)));
    addToast('ERP Settings Saved', 'Connector parameters updated.', 'info');
  };

  // API logs
  const clearApiLogs = () => {
    setApiLogs([]);
    addToast('Logs Cleared', 'HTTP debug stream reset.', 'info');
  };

  const replayApiRequest = async (logId: string) => {
    const target = apiLogs.find(l => l.id === logId);
    if (!target) return;

    addToast('Replaying API Request', `${target.method} ${target.endpoint}...`, 'info');
    await new Promise(r => setTimeout(r, 600));

    const replayedLog: ApiLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 23),
      method: target.method,
      endpoint: target.endpoint,
      status: target.status,
      latencyMs: Math.floor(Math.random() * 20) + 10,
      ip: '198.51.100.42 (Replay Client)',
      userAgent: 'OmniSync-DevTools/Replay',
      authenticatedAs: `${currentUser.email} (${currentRole})`,
      requestPayload: target.requestPayload,
      responsePayload: target.responsePayload
    };

    setApiLogs(prev => [replayedLog, ...prev]);
    addToast('Replay Completed', `Received HTTP ${target.status} in ${replayedLog.latencyMs}ms`, 'success');
  };

  // Notification templates
  const updateNotificationTemplate = (id: string, updates: Partial<NotificationTemplate>) => {
    setNotificationTemplates(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
    addToast('Template Saved', 'Automated email trigger updated.', 'success');
  };

  const sendTestNotification = (templateId: string, recipient: string) => {
    const template = notificationTemplates.find(t => t.id === templateId);
    if (!template) return;

    const dispatch: NotificationDispatch = {
      id: `dsp_${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      recipient,
      templateName: template.name,
      channel: 'EMAIL',
      status: 'DELIVERED',
      messageSnippet: `Dispatched "${template.subject.replace('{{deal_title}}', 'Sample Enterprise Deal')}"`
    };

    setNotificationDispatches(prev => [dispatch, ...prev]);
    addToast('Test Email Dispatched', `Automated notification sent to ${recipient}`, 'success');
  };

  // Sessions & MFA
  const revokeSession = (id: string) => {
    setActiveSessions(prev => prev.filter(s => s.id !== id));
    addToast('Session Revoked', 'Active token destroyed from Redis session store.', 'warning');
  };

  const toggleMfa = (enable: boolean) => {
    setMfaEnabled(enable);
    setUsers(prev =>
      prev.map(u => (u.id === currentUser.id ? { ...u, mfaEnabled: enable } : u))
    );
    addToast(
      enable ? 'MFA Activated' : 'MFA Deactivated',
      enable ? 'Time-based OTP (TOTP) is now enforced for sign-in.' : 'Two-factor requirement removed.',
      enable ? 'success' : 'warning'
    );
  };

  // Metrics calculation
  const getMetrics = () => {
    let totalRevenueUSD = 0;
    let pipelineValueUSD = 0;
    let wonCount = 0;

    deals.forEach(deal => {
      const valUSD = convertCurrency(deal.value, deal.currency, 'USD');
      if (deal.stage === 'won') {
        totalRevenueUSD += valUSD;
        wonCount++;
      } else if (deal.stage !== 'lost') {
        pipelineValueUSD += valUSD;
      }
    });

    let mrrUSD = 0;
    subscriptions.forEach(sub => {
      if (sub.status === 'active') {
        const subUSD = convertCurrency(sub.amount, sub.currency as CurrencyCode, 'USD');
        if (sub.billingCycle === 'monthly') {
          mrrUSD += subUSD;
        } else {
          mrrUSD += subUSD / 12;
        }
      }
    });

    return {
      totalRevenueUSD,
      mrrUSD,
      arrUSD: mrrUSD * 12,
      dealsWonCount: wonCount,
      pipelineValueUSD,
      activeContactsCount: contacts.length,
      backupHealthPercent: 100,
      dbSyncLatencyMs: syncLatency
    };
  };

  return (
    <CRMContext.Provider
      value={{
        currentUser,
        users,
        switchUser,
        currentRole,
        setRoleOverride,
        rolePermissions,
        updateRolePermissions,
        hasPermission,

        theme,
        toggleTheme,

        activeTab,
        setActiveTab,

        isRealtimeSyncing,
        toggleRealtimeSync,
        syncLatency,
        lastSyncTimestamp,

        selectedCurrency,
        setSelectedCurrency,

        deals,
        addDeal,
        updateDeal,
        deleteDeal,
        moveDealStage,

        contacts,
        addContact,
        updateContact,
        deleteContact,

        invoices,
        addInvoice,
        updateInvoice,
        subscriptions,
        updateSubscription,

        backups,
        triggerBackup,
        restoreBackup,
        deleteBackup,

        erpIntegrations,
        triggerERPSync,
        updateERPIntegration,

        apiLogs,
        clearApiLogs,
        replayApiRequest,

        notificationTemplates,
        updateNotificationTemplate,
        notificationDispatches,
        sendTestNotification,

        userActivities,
        auditLogs,
        activeSessions,
        revokeSession,
        mfaEnabled,
        toggleMfa,

        toasts,
        addToast,
        removeToast,

        globalSearchQuery,
        setGlobalSearchQuery,

        getMetrics
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = (): CRMContextType => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
};
