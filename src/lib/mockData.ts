import {
  Deal,
  Contact,
  Invoice,
  Subscription,
  User,
  RolePermissions,
  AuditLog,
  BackupSnapshot,
  ERPIntegration,
  ApiLog,
  NotificationTemplate,
  NotificationDispatch,
  UserActivity,
  ActiveSession
} from '../types/crm';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_1',
    name: 'Alexandra Chen',
    email: 'alexandra.chen@omnisync.cloud',
    role: 'SUPER_ADMIN',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'ACTIVE',
    mfaEnabled: true,
    lastActive: 'Just now',
    department: 'Executive / IT Security',
    phone: '+1 (415) 890-2341'
  },
  {
    id: 'usr_2',
    name: 'Marcus Vance',
    email: 'marcus.vance@omnisync.cloud',
    role: 'SALES_MANAGER',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'ACTIVE',
    mfaEnabled: true,
    lastActive: '3 mins ago',
    department: 'Global Sales',
    phone: '+1 (415) 772-9901'
  },
  {
    id: 'usr_3',
    name: 'Sofia Rodriguez',
    email: 'sofia.r@omnisync.cloud',
    role: 'ACCOUNT_EXECUTIVE',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'ACTIVE',
    mfaEnabled: false,
    lastActive: '12 mins ago',
    department: 'Enterprise Mid-Market',
    phone: '+1 (415) 334-1182'
  },
  {
    id: 'usr_4',
    name: 'David K. O\'Connor',
    email: 'david.oconnor@acmeglobal.corp',
    role: 'CLIENT_PORTAL',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'ACTIVE',
    mfaEnabled: true,
    lastActive: '1 hour ago',
    department: 'Client Procurement (Acme Corp)',
    phone: '+1 (212) 555-0199'
  }
];

export const INITIAL_ROLE_PERMISSIONS: Record<string, RolePermissions> = {
  SUPER_ADMIN: {
    canManageUsers: true,
    canEditDeals: true,
    canDeleteDeals: true,
    canViewFinancials: true,
    canManageInvoices: true,
    canTriggerBackups: true,
    canManageERP: true,
    canAccessApiLogs: true,
    canExportData: true,
    canEditPermissions: true
  },
  SALES_MANAGER: {
    canManageUsers: false,
    canEditDeals: true,
    canDeleteDeals: true,
    canViewFinancials: true,
    canManageInvoices: true,
    canTriggerBackups: false,
    canManageERP: true,
    canAccessApiLogs: false,
    canExportData: true,
    canEditPermissions: false
  },
  ACCOUNT_EXECUTIVE: {
    canManageUsers: false,
    canEditDeals: true,
    canDeleteDeals: false,
    canViewFinancials: false,
    canManageInvoices: false,
    canTriggerBackups: false,
    canManageERP: false,
    canAccessApiLogs: false,
    canExportData: true,
    canEditPermissions: false
  },
  CLIENT_PORTAL: {
    canManageUsers: false,
    canEditDeals: false,
    canDeleteDeals: false,
    canViewFinancials: true,
    canManageInvoices: false,
    canTriggerBackups: false,
    canManageERP: false,
    canAccessApiLogs: false,
    canExportData: true,
    canEditPermissions: false
  }
};

export const INITIAL_DEALS: Deal[] = [
  {
    id: 'deal_101',
    title: 'Cloud Infrastructure Modernization',
    company: 'Apex Logistics Global',
    contactName: 'Elena Rostova',
    contactEmail: 'elena@apexlogistics.io',
    value: 145000,
    currency: 'USD',
    stage: 'negotiation',
    probability: 85,
    assignedTo: 'Marcus Vance',
    assignedAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-09-15',
    createdAt: '2026-07-10',
    notes: 'Contract review underway with legal department. Key clause is PostgreSQL real-time replication SLA.',
    tags: ['Enterprise', 'Cloud Migration', 'Multi-Region'],
    erpSynced: true
  },
  {
    id: 'deal_102',
    title: 'Unified Omni-Channel CRM License',
    company: 'Nordic Retail Group',
    contactName: 'Henrik Lindqvist',
    contactEmail: 'henrik@nordicretail.se',
    value: 92000,
    currency: 'EUR',
    stage: 'proposal',
    probability: 60,
    assignedTo: 'Sofia Rodriguez',
    assignedAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-10-01',
    createdAt: '2026-08-01',
    notes: 'Presented technical proof-of-concept for SAP S/4HANA connector. Security review passed.',
    tags: ['SaaS', 'SAP-Sync', 'Annual'],
    erpSynced: true
  },
  {
    id: 'deal_103',
    title: 'Financial Analytics Suite Upgrade',
    company: 'Vanguard Equity Partners',
    contactName: 'Jonathan Sterling',
    contactEmail: 'j.sterling@vanguardep.co.uk',
    value: 180000,
    currency: 'GBP',
    stage: 'won',
    probability: 100,
    assignedTo: 'Marcus Vance',
    assignedAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-08-20',
    createdAt: '2026-06-12',
    notes: 'Signed master services agreement. First monthly recurring invoice generated.',
    tags: ['Closed-Won', 'Fintech', 'Encrypted Backups'],
    erpSynced: true
  },
  {
    id: 'deal_104',
    title: 'Automated Supply Chain Sync Module',
    company: 'Tokyo Precision Robotics',
    contactName: 'Kenji Takahashi',
    contactEmail: 'kenji.t@tokyoprecision.jp',
    value: 12500000,
    currency: 'JPY',
    stage: 'qualification',
    probability: 45,
    assignedTo: 'Sofia Rodriguez',
    assignedAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-11-20',
    createdAt: '2026-08-14',
    notes: 'Evaluating multi-currency transaction engine & high-throughput webhook pipelines.',
    tags: ['Robotics', 'High Throughput', 'APAC'],
    erpSynced: false
  },
  {
    id: 'deal_105',
    title: 'Healthcare EHR Data Hub Integration',
    company: 'BioHealth Systems Canada',
    contactName: 'Dr. Sarah Tremblay',
    contactEmail: 'sarah.t@biohealth.ca',
    value: 110000,
    currency: 'CAD',
    stage: 'lead',
    probability: 25,
    assignedTo: 'Alexandra Chen',
    assignedAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-12-05',
    createdAt: '2026-08-22',
    notes: 'Inbound lead via developer documentation portal. Requires HIPAA compliant AES-256 backup audit.',
    tags: ['Inbound', 'Healthcare', 'Compliance'],
    erpSynced: false
  },
  {
    id: 'deal_106',
    title: 'Telecom Billing & CRM Middleware',
    company: 'Australis Telecom Ltd',
    contactName: 'Liam Hemsworth-Wright',
    contactEmail: 'liam@australistelecom.com.au',
    value: 240000,
    currency: 'AUD',
    stage: 'won',
    probability: 100,
    assignedTo: 'Marcus Vance',
    assignedAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-08-18',
    createdAt: '2026-05-19',
    notes: 'Fully deployed. Real-time PostgreSQL synchronization streaming 40k events/hour.',
    tags: ['Telecom', 'High Volume', 'PostgreSQL Direct'],
    erpSynced: true
  },
  {
    id: 'deal_107',
    title: 'Payment Gateway Integration Suite',
    company: 'Bharat Digital Payments',
    contactName: 'Rohan Deshmukh',
    contactEmail: 'rohan@bharatpay.in',
    value: 6500000,
    currency: 'INR',
    stage: 'proposal',
    probability: 70,
    assignedTo: 'Sofia Rodriguez',
    assignedAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    closeDate: '2026-10-15',
    createdAt: '2026-07-28',
    notes: 'Need auto recurring INR billing with GST compliant automated invoice generation.',
    tags: ['Fintech', 'India', 'GST Invoicing'],
    erpSynced: true
  }
];

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'ct_1',
    name: 'Elena Rostova',
    email: 'elena@apexlogistics.io',
    phone: '+1 (555) 234-8901',
    company: 'Apex Logistics Global',
    role: 'VP of Technology',
    status: 'customer',
    leadScore: 94,
    tags: ['Key Account', 'Technical Buyer', 'Decider'],
    totalDealsValue: 145000,
    currency: 'USD',
    lastContactedAt: '2 hours ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ct_2',
    name: 'Henrik Lindqvist',
    email: 'henrik@nordicretail.se',
    phone: '+46 8 123 4567',
    company: 'Nordic Retail Group',
    role: 'Chief Digital Officer',
    status: 'lead',
    leadScore: 82,
    tags: ['Retail', 'EU GDPR', 'SAP S/4HANA'],
    totalDealsValue: 92000,
    currency: 'EUR',
    lastContactedAt: 'Yesterday',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ct_3',
    name: 'Jonathan Sterling',
    email: 'j.sterling@vanguardep.co.uk',
    phone: '+44 20 7946 0912',
    company: 'Vanguard Equity Partners',
    role: 'Managing Partner',
    status: 'customer',
    leadScore: 98,
    tags: ['Fintech', 'VIP', 'Quarterly Review'],
    totalDealsValue: 180000,
    currency: 'GBP',
    lastContactedAt: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ct_4',
    name: 'Kenji Takahashi',
    email: 'kenji.t@tokyoprecision.jp',
    phone: '+81 3 5555 0143',
    company: 'Tokyo Precision Robotics',
    role: 'Head of Automation',
    status: 'lead',
    leadScore: 74,
    tags: ['APAC', 'Hardware + Cloud', 'NetSuite'],
    totalDealsValue: 12500000,
    currency: 'JPY',
    lastContactedAt: '4 days ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ct_5',
    name: 'Dr. Sarah Tremblay',
    email: 'sarah.t@biohealth.ca',
    phone: '+1 (514) 555-0187',
    company: 'BioHealth Systems Canada',
    role: 'Director of Informatics',
    status: 'lead',
    leadScore: 68,
    tags: ['Inbound', 'Healthcare', 'AES-256 Required'],
    totalDealsValue: 110000,
    currency: 'CAD',
    lastContactedAt: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv_901',
    invoiceNumber: 'INV-2026-0881',
    customerName: 'Jonathan Sterling',
    customerEmail: 'j.sterling@vanguardep.co.uk',
    company: 'Vanguard Equity Partners',
    amount: 15000,
    taxAmount: 3000,
    currency: 'GBP',
    status: 'PAID',
    issueDate: '2026-08-01',
    dueDate: '2026-08-15',
    paymentMethod: 'Stripe Corporate Card (•••• 4242)',
    gatewaySyncStatus: 'synced',
    items: [
      { id: 'itm_1', description: 'OmniSync Enterprise Platform Annual License (Tier 1)', quantity: 1, unitPrice: 12000, total: 12000 },
      { id: 'itm_2', description: 'Dedicated PostgreSQL Replicated Instance + Realtime Sync', quantity: 1, unitPrice: 3000, total: 3000 }
    ],
    notes: 'Thank you for your business. Payment received automatically via Stripe gateway.'
  },
  {
    id: 'inv_902',
    invoiceNumber: 'INV-2026-0882',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@apexlogistics.io',
    company: 'Apex Logistics Global',
    amount: 32000,
    taxAmount: 2560,
    currency: 'USD',
    status: 'PENDING',
    issueDate: '2026-08-20',
    dueDate: '2026-09-04',
    paymentMethod: 'ACH Direct Bank Transfer',
    gatewaySyncStatus: 'synced',
    items: [
      { id: 'itm_3', description: 'Enterprise Onboarding & SAP S/4HANA Bi-directional Bridge', quantity: 1, unitPrice: 22000, total: 22000 },
      { id: 'itm_4', description: 'Encrypted Cloud Backup Vault (10TB Multi-Region Tier)', quantity: 1, unitPrice: 10000, total: 10000 }
    ],
    notes: 'Net 15 terms. Invoiced automatically via OmniSync automated billing.'
  },
  {
    id: 'inv_903',
    invoiceNumber: 'INV-2026-0883',
    customerName: 'Liam Hemsworth-Wright',
    customerEmail: 'liam@australistelecom.com.au',
    company: 'Australis Telecom Ltd',
    amount: 45000,
    taxAmount: 4500,
    currency: 'AUD',
    status: 'PAID',
    issueDate: '2026-08-10',
    dueDate: '2026-08-25',
    paymentMethod: 'Wire Transfer / ERP Integration',
    gatewaySyncStatus: 'synced',
    items: [
      { id: 'itm_5', description: 'High-Throughput Webhook & API Cluster (100k req/min)', quantity: 1, unitPrice: 35000, total: 35000 },
      { id: 'itm_6', description: '24/7 Priority SLA & Dedicated Security Engineer', quantity: 1, unitPrice: 10000, total: 10000 }
    ]
  },
  {
    id: 'inv_904',
    invoiceNumber: 'INV-2026-0884',
    customerName: 'Henrik Lindqvist',
    customerEmail: 'henrik@nordicretail.se',
    company: 'Nordic Retail Group',
    amount: 9800,
    taxAmount: 1960,
    currency: 'EUR',
    status: 'OVERDUE',
    issueDate: '2026-07-15',
    dueDate: '2026-07-30',
    paymentMethod: 'SEPA Direct Debit',
    gatewaySyncStatus: 'pending',
    items: [
      { id: 'itm_7', description: 'Custom ERP Field Mapping & Multi-Currency Sandbox', quantity: 1, unitPrice: 9800, total: 9800 }
    ],
    notes: 'Automated reminder email dispatched to accounts payable.'
  }
];

export const INITIAL_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'sub_301',
    customerName: 'Jonathan Sterling',
    company: 'Vanguard Equity Partners',
    plan: 'Enterprise Cloud',
    billingCycle: 'annual',
    amount: 144000,
    currency: 'USD',
    status: 'active',
    nextBillingDate: '2027-08-01',
    autoRenew: true,
    paymentGateway: 'Stripe',
    seats: 250
  },
  {
    id: 'sub_302',
    customerName: 'Elena Rostova',
    company: 'Apex Logistics Global',
    plan: 'Scale Pro',
    billingCycle: 'monthly',
    amount: 8500,
    currency: 'USD',
    status: 'active',
    nextBillingDate: '2026-09-01',
    autoRenew: true,
    paymentGateway: 'ERP Invoiced',
    seats: 120
  },
  {
    id: 'sub_303',
    customerName: 'Henrik Lindqvist',
    company: 'Nordic Retail Group',
    plan: 'Scale Pro',
    billingCycle: 'monthly',
    amount: 7200,
    currency: 'EUR',
    status: 'past_due',
    nextBillingDate: '2026-08-30',
    autoRenew: true,
    paymentGateway: 'Direct Debit',
    seats: 90
  },
  {
    id: 'sub_304',
    customerName: 'Liam Hemsworth-Wright',
    company: 'Australis Telecom Ltd',
    plan: 'Custom Global',
    billingCycle: 'annual',
    amount: 195000,
    currency: 'AUD',
    status: 'active',
    nextBillingDate: '2027-05-15',
    autoRenew: true,
    paymentGateway: 'Stripe',
    seats: 500
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'aud_1',
    timestamp: '2026-08-27 11:58:14',
    user: 'Alexandra Chen (Super Admin)',
    role: 'SUPER_ADMIN',
    action: 'AES-256 Automated Encrypted Backup Verified',
    module: 'BACKUPS',
    status: 'success',
    details: 'Snapshot #SNP-20260827-0900 completed (248.4 MB). SHA-256 hash checksum verified across AWS S3 Vault.',
    ipAddress: '198.51.100.42'
  },
  {
    id: 'aud_2',
    timestamp: '2026-08-27 11:42:09',
    user: 'Marcus Vance',
    role: 'SALES_MANAGER',
    action: 'Deal Moved to Won & Triggered Automated Invoicing',
    module: 'DEALS',
    status: 'success',
    details: 'Deal #deal_103 ($180,000 GBP) converted to Closed Won. Auto-dispatched welcome sequence & invoice.',
    ipAddress: '198.51.100.19'
  },
  {
    id: 'aud_3',
    timestamp: '2026-08-27 11:15:30',
    user: 'System Worker (Cron)',
    role: 'SUPER_ADMIN',
    action: 'PostgreSQL Direct Pool Replication Health Check',
    module: 'ERP_SYNC',
    status: 'success',
    details: 'Replication lag 0.018s. Active connection pool: 28/50. SSL mode: require (TLS 1.3).',
    ipAddress: '10.0.4.12'
  },
  {
    id: 'aud_4',
    timestamp: '2026-08-27 10:48:22',
    user: 'Sofia Rodriguez',
    role: 'ACCOUNT_EXECUTIVE',
    action: 'MFA Verification Token Generated',
    module: 'SECURITY',
    status: 'warning',
    details: 'MFA setup initiated. Pending TOTP 6-digit code confirmation.',
    ipAddress: '203.0.113.88'
  },
  {
    id: 'aud_5',
    timestamp: '2026-08-27 09:30:11',
    user: 'API Webhook Consumer',
    role: 'SUPER_ADMIN',
    action: 'SAP S/4HANA Bi-Directional Synchronization Batch',
    module: 'ERP_SYNC',
    status: 'success',
    details: 'Synced 1,420 inventory & account records. Latency 142ms. Zero conflict errors.',
    ipAddress: '172.16.20.5'
  }
];

export const INITIAL_BACKUP_SNAPSHOTS: BackupSnapshot[] = [
  {
    id: 'snp_1',
    snapshotName: 'omnisync_prod_full_20260827_0900.enc',
    createdAt: '2026-08-27 09:00:00',
    sizeMb: 248.4,
    status: 'VERIFIED',
    encryptionAlgorithm: 'AES-256-GCM',
    checksumSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    targetStorage: 'AWS S3 Vault',
    createdBy: 'Automated Backup Daemon',
    retentionDays: 90,
    itemCount: 48920
  },
  {
    id: 'snp_2',
    snapshotName: 'omnisync_prod_full_20260826_0900.enc',
    createdAt: '2026-08-26 09:00:00',
    sizeMb: 246.1,
    status: 'COMPLETED',
    encryptionAlgorithm: 'AES-256-GCM',
    checksumSha256: '9f83c605791523659220970a248f2e2be6415256e21b70794ab0d4ee227f6782',
    targetStorage: 'Google Cloud Storage',
    createdBy: 'Automated Backup Daemon',
    retentionDays: 90,
    itemCount: 48410
  },
  {
    id: 'snp_3',
    snapshotName: 'omnisync_postgres_cluster_dump_20260825.enc',
    createdAt: '2026-08-25 09:00:00',
    sizeMb: 242.8,
    status: 'COMPLETED',
    encryptionAlgorithm: 'AES-256-GCM',
    checksumSha256: '739268f7004f2f01f801648bc0cc849c71987d65b7c02b28bb353cfc905ee715',
    targetStorage: 'PostgreSQL Encrypted Dump',
    createdBy: 'Alexandra Chen',
    retentionDays: 365,
    itemCount: 47900
  }
];

export const INITIAL_ERP_INTEGRATIONS: ERPIntegration[] = [
  {
    id: 'erp_1',
    name: 'PostgreSQL High-Availability Pool',
    provider: 'PostgreSQL Direct Pool',
    type: 'DATABASE',
    status: 'CONNECTED',
    lastSync: '10 seconds ago',
    recordsSynced: 184500,
    latencyMs: 8,
    autoSyncIntervalMin: 1,
    syncDirection: 'BI_DIRECTIONAL',
    endpoint: 'postgres://app_user:••••••••@db-cluster.us-east-1.omnisync.internal:5432/omnisync_prod',
    sslMode: 'require'
  },
  {
    id: 'erp_2',
    name: 'SAP S/4HANA Enterprise Connector',
    provider: 'SAP S/4HANA',
    type: 'ERP',
    status: 'CONNECTED',
    lastSync: '2 minutes ago',
    recordsSynced: 12400,
    latencyMs: 142,
    autoSyncIntervalMin: 5,
    syncDirection: 'BI_DIRECTIONAL',
    endpoint: 'https://erp-gw.corp.sap.omnisync.com/odata/v4/CoreService',
    sslMode: 'verify-full'
  },
  {
    id: 'erp_3',
    name: 'Oracle NetSuite Financials Hub',
    provider: 'NetSuite ERP',
    type: 'ERP',
    status: 'CONNECTED',
    lastSync: '8 minutes ago',
    recordsSynced: 8930,
    latencyMs: 185,
    autoSyncIntervalMin: 15,
    syncDirection: 'BI_DIRECTIONAL',
    endpoint: 'https://rest.netsuite.com/app/services/rest/record/v1',
    sslMode: 'verify-full'
  },
  {
    id: 'erp_4',
    name: 'Salesforce Enterprise Sync Bridge',
    provider: 'Salesforce Enterprise',
    type: 'ERP',
    status: 'SYNCING',
    lastSync: 'Just now',
    recordsSynced: 43200,
    latencyMs: 95,
    autoSyncIntervalMin: 5,
    syncDirection: 'BI_DIRECTIONAL',
    endpoint: 'https://omnisync.my.salesforce.com/services/data/v58.0',
    sslMode: 'verify-full'
  },
  {
    id: 'erp_5',
    name: 'Microsoft Dynamics 365 Operations',
    provider: 'Microsoft Dynamics 365',
    type: 'ERP',
    status: 'PAUSED',
    lastSync: '3 hours ago',
    recordsSynced: 3100,
    latencyMs: 210,
    autoSyncIntervalMin: 30,
    syncDirection: 'PULL_ONLY',
    endpoint: 'https://omnisync.api.crm.dynamics.com/api/data/v9.2',
    sslMode: 'verify-full'
  }
];

export const INITIAL_API_LOGS: ApiLog[] = [
  {
    id: 'log_1',
    timestamp: '2026-08-27 12:01:44.112',
    method: 'GET',
    endpoint: '/api/v1/crm/deals?limit=50&stage=negotiation',
    status: 200,
    latencyMs: 24,
    ip: '198.51.100.42',
    userAgent: 'OmniSync-SPA/2.4 (Chrome 128.0; x86_64)',
    authenticatedAs: 'alexandra.chen@omnisync.cloud (SUPER_ADMIN)',
    responsePayload: '{"status":"ok","count":14,"totalValue":1845000}'
  },
  {
    id: 'log_2',
    timestamp: '2026-08-27 12:01:10.890',
    method: 'POST',
    endpoint: '/api/v1/sync/postgres/pool/heartbeat',
    status: 200,
    latencyMs: 8,
    ip: '10.0.4.12',
    userAgent: 'PostgreSQL-Worker-Daemon/1.0',
    authenticatedAs: 'system_service_key',
    requestPayload: '{"node":"us-east-1a","poolSize":28,"activeConnections":14}',
    responsePayload: '{"healthy":true,"lagSeconds":0.018}'
  },
  {
    id: 'log_3',
    timestamp: '2026-08-27 11:59:33.401',
    method: 'POST',
    endpoint: '/api/v1/billing/invoices/generate',
    status: 201,
    latencyMs: 148,
    ip: '198.51.100.19',
    userAgent: 'OmniSync-SPA/2.4 (Chrome 128.0; x86_64)',
    authenticatedAs: 'marcus.vance@omnisync.cloud (SALES_MANAGER)',
    requestPayload: '{"dealId":"deal_103","currency":"GBP","amount":180000}',
    responsePayload: '{"invoiceId":"inv_901","status":"PAID","pdfReady":true}'
  },
  {
    id: 'log_4',
    timestamp: '2026-08-27 11:57:02.100',
    method: 'GET',
    endpoint: '/api/v1/security/mfa/status',
    status: 200,
    latencyMs: 12,
    ip: '203.0.113.88',
    userAgent: 'OmniSync-Mobile/1.2 (iOS 18.1)',
    authenticatedAs: 'sofia.r@omnisync.cloud (ACCOUNT_EXECUTIVE)',
    responsePayload: '{"mfaEnforced":true,"totpConfigured":false}'
  },
  {
    id: 'log_5',
    timestamp: '2026-08-27 11:52:19.782',
    method: 'POST',
    endpoint: '/api/v1/webhooks/sap/inbound-inventory',
    status: 200,
    latencyMs: 184,
    ip: '172.16.20.5',
    userAgent: 'SAP-NetWeaver/7.50',
    authenticatedAs: 'sap_service_token_hash',
    requestPayload: '{"batchId":"BATCH_98821","itemCount":1420}',
    responsePayload: '{"success":true,"processed":1420,"errors":0}'
  },
  {
    id: 'log_6',
    timestamp: '2026-08-27 11:44:05.311',
    method: 'DELETE',
    endpoint: '/api/v1/crm/contacts/ct_temp_99',
    status: 403,
    latencyMs: 16,
    ip: '198.51.100.19',
    userAgent: 'OmniSync-SPA/2.4 (Chrome 128.0; x86_64)',
    authenticatedAs: 'david.oconnor@acmeglobal.corp (CLIENT_PORTAL)',
    responsePayload: '{"error":"FORBIDDEN","message":"RBAC policy forbids CLIENT_PORTAL from deleting contacts"}'
  }
];

export const INITIAL_NOTIFICATION_TEMPLATES: NotificationTemplate[] = [
  {
    id: 'tpl_1',
    name: 'High-Value Deal Closed Won',
    triggerEvent: 'DEAL_WON_OVER_50K',
    subject: '🎉 Congratulations! New Enterprise Deal Closed: {{deal_title}}',
    bodyTemplate: 'Hi {{recipient_name}},\n\nGreat news! Deal "{{deal_title}}" with {{company_name}} valued at {{deal_amount}} {{deal_currency}} has just been marked CLOSED WON by {{assigned_rep}}.\n\nNext Steps:\n- Automated invoice {{invoice_number}} generated\n- ERP synchronization initialized in SAP S/4HANA\n- Customer onboarding sequence triggered\n\nBest regards,\nOmniSync Cloud CRM Automated Systems',
    enabled: true,
    channels: ['EMAIL', 'IN_APP', 'WEBHOOK']
  },
  {
    id: 'tpl_2',
    name: 'Encrypted Cloud Backup Completed & Verified',
    triggerEvent: 'BACKUP_VERIFIED',
    subject: '🔒 Security Alert: AES-256 Cloud Backup Verified #{{snapshot_id}}',
    bodyTemplate: 'Security Operations Report:\n\nSnapshot: {{snapshot_name}}\nSize: {{snapshot_size}}\nTarget Vault: {{target_storage}}\nSHA-256 Checksum: {{checksum_sha256}}\nIntegrity Status: PASS\n\nRetention policy: 90 days. Encrypted with hardware-backed KMS AES-256-GCM.',
    enabled: true,
    channels: ['EMAIL', 'IN_APP']
  },
  {
    id: 'tpl_3',
    name: 'Invoice Overdue Notification',
    triggerEvent: 'INVOICE_OVERDUE_ALERT',
    subject: '⚠️ Reminder: Invoice {{invoice_number}} is Past Due',
    bodyTemplate: 'Dear {{customer_name}},\n\nThis is a friendly reminder that invoice {{invoice_number}} for {{invoice_amount}} {{currency}} was due on {{due_date}}.\n\nPlease review and settle the balance via the secure client portal or reply with remittance confirmation.\n\nThank you,\nOmniSync Financial Operations',
    enabled: true,
    channels: ['EMAIL', 'IN_APP']
  },
  {
    id: 'tpl_4',
    name: 'MFA Security Posture Changed',
    triggerEvent: 'MFA_STATUS_CHANGE',
    subject: '🔐 Security Notice: Multi-Factor Authentication Updated',
    bodyTemplate: 'Hello {{user_name}},\n\nYour account multi-factor authentication (TOTP 2FA) settings were updated on {{timestamp}} from IP {{ip_address}}.\n\nIf you did not perform this action, revoke all active sessions immediately.',
    enabled: true,
    channels: ['EMAIL', 'IN_APP']
  }
];

export const INITIAL_DISPATCHES: NotificationDispatch[] = [
  {
    id: 'dsp_1',
    timestamp: '2026-08-27 11:58:15',
    recipient: 'alexandra.chen@omnisync.cloud',
    templateName: 'Encrypted Cloud Backup Completed & Verified',
    channel: 'EMAIL',
    status: 'DELIVERED',
    messageSnippet: 'Snapshot #SNP-20260827-0900 (248.4 MB) AES-256 verified successfully.'
  },
  {
    id: 'dsp_2',
    timestamp: '2026-08-27 11:42:10',
    recipient: 'executive-team@omnisync.cloud',
    templateName: 'High-Value Deal Closed Won',
    channel: 'EMAIL',
    status: 'OPENED',
    messageSnippet: 'Deal "Financial Analytics Suite Upgrade" (£180,000) closed won.'
  },
  {
    id: 'dsp_3',
    timestamp: '2026-08-27 09:15:00',
    recipient: 'henrik@nordicretail.se',
    templateName: 'Invoice Overdue Notification',
    channel: 'EMAIL',
    status: 'DELIVERED',
    messageSnippet: 'Reminder for INV-2026-0884 (€9,800.00 EUR) overdue notice.'
  }
];

export const INITIAL_USER_ACTIVITIES: UserActivity[] = [
  {
    id: 'act_1',
    userId: 'usr_1',
    userName: 'Alexandra Chen',
    role: 'SUPER_ADMIN',
    action: 'Triggered verified AES-256 GCM backup snapshot',
    location: 'San Francisco, CA, USA',
    ip: '198.51.100.42',
    device: 'MacBook Pro 16" (macOS 15.0)',
    timestamp: '2 mins ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    online: true
  },
  {
    id: 'act_2',
    userId: 'usr_2',
    userName: 'Marcus Vance',
    role: 'SALES_MANAGER',
    action: 'Updated Deal "Apex Logistics" probability to 85%',
    location: 'New York, NY, USA',
    ip: '198.51.100.19',
    device: 'ThinkPad X1 Carbon (Ubuntu 24.04)',
    timestamp: '8 mins ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    online: true
  },
  {
    id: 'act_3',
    userId: 'usr_3',
    userName: 'Sofia Rodriguez',
    role: 'ACCOUNT_EXECUTIVE',
    action: 'Created new contact "Kenji Takahashi" in Tokyo Precision Robotics',
    location: 'Austin, TX, USA',
    ip: '203.0.113.88',
    device: 'iPhone 15 Pro (iOS 18)',
    timestamp: '15 mins ago',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    online: true
  },
  {
    id: 'act_4',
    userId: 'usr_4',
    userName: 'David K. O\'Connor',
    role: 'CLIENT_PORTAL',
    action: 'Downloaded invoice PDF #INV-2026-0881',
    location: 'London, UK',
    ip: '81.2.69.142',
    device: 'Dell XPS 15 (Windows 11)',
    timestamp: '45 mins ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    online: false
  }
];

export const INITIAL_SESSIONS: ActiveSession[] = [
  {
    id: 'ses_1',
    device: 'MacBook Pro (Chrome 128)',
    browser: 'Chrome 128.0.6613.85',
    ip: '198.51.100.42',
    location: 'San Francisco, CA, USA',
    isCurrent: true,
    lastActive: 'Just now'
  },
  {
    id: 'ses_2',
    device: 'iPhone 15 Pro (Safari iOS 18)',
    browser: 'Mobile Safari 18.0',
    ip: '172.56.21.90',
    location: 'San Francisco, CA, USA',
    isCurrent: false,
    lastActive: '3 hours ago'
  },
  {
    id: 'ses_3',
    device: 'iPad Pro 12.9" (Safari)',
    browser: 'Mobile Safari 17.6',
    ip: '198.51.100.42',
    location: 'San Francisco, CA, USA',
    isCurrent: false,
    lastActive: '1 day ago'
  }
];

export const REVENUE_MONTHLY_DATA = [
  { month: 'Jan', revenue: 110000, pipeline: 240000, target: 100000 },
  { month: 'Feb', revenue: 135000, pipeline: 280000, target: 120000 },
  { month: 'Mar', revenue: 190000, pipeline: 310000, target: 140000 },
  { month: 'Apr', revenue: 165000, pipeline: 350000, target: 150000 },
  { month: 'May', revenue: 220000, pipeline: 390000, target: 180000 },
  { month: 'Jun', revenue: 280000, pipeline: 440000, target: 200000 },
  { month: 'Jul', revenue: 245000, pipeline: 460000, target: 220000 },
  { month: 'Aug', revenue: 315000, pipeline: 520000, target: 250000 }
];


