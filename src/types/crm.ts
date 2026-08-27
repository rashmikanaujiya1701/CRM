export type UserRole = 'SUPER_ADMIN' | 'SALES_MANAGER' | 'ACCOUNT_EXECUTIVE' | 'CLIENT_PORTAL';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  status: 'ACTIVE' | 'AWAY' | 'OFFLINE';
  mfaEnabled: boolean;
  lastActive: string;
  department: string;
  phone?: string;
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD' | 'AUD' | 'INR';

export type DealStage = 'lead' | 'qualification' | 'proposal' | 'negotiation' | 'won' | 'lost';

export interface Deal {
  id: string;
  title: string;
  company: string;
  contactName: string;
  contactEmail: string;
  value: number;
  currency: CurrencyCode;
  stage: DealStage;
  probability: number;
  assignedTo: string;
  assignedAvatar?: string;
  closeDate: string;
  createdAt: string;
  notes: string;
  tags: string[];
  erpSynced?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: 'lead' | 'customer' | 'partner' | 'churned';
  leadScore: number;
  tags: string[];
  totalDealsValue: number;
  currency: CurrencyCode;
  lastContactedAt: string;
  avatar: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  company: string;
  amount: number;
  taxAmount: number;
  currency: CurrencyCode;
  status: 'PAID' | 'PENDING' | 'OVERDUE' | 'DRAFT';
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  paymentMethod: string;
  gatewaySyncStatus: 'synced' | 'pending' | 'failed';
  notes?: string;
}

export interface Subscription {
  id: string;
  customerName: string;
  company: string;
  plan: 'Enterprise Cloud' | 'Scale Pro' | 'Growth Starter' | 'Custom Global';
  billingCycle: 'monthly' | 'annual';
  amount: number;
  currency: CurrencyCode;
  status: 'active' | 'trialing' | 'canceled' | 'past_due';
  nextBillingDate: string;
  autoRenew: boolean;
  paymentGateway: 'Stripe' | 'PayPal' | 'Direct Debit' | 'ERP Invoiced';
  seats: number;
}

export interface RolePermissions {
  canManageUsers: boolean;
  canEditDeals: boolean;
  canDeleteDeals: boolean;
  canViewFinancials: boolean;
  canManageInvoices: boolean;
  canTriggerBackups: boolean;
  canManageERP: boolean;
  canAccessApiLogs: boolean;
  canExportData: boolean;
  canEditPermissions: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  module: 'DEALS' | 'RBAC' | 'SECURITY' | 'BACKUPS' | 'INVOICES' | 'ERP_SYNC' | 'API';
  status: 'success' | 'warning' | 'error';
  details: string;
  ipAddress: string;
}

export interface BackupSnapshot {
  id: string;
  snapshotName: string;
  createdAt: string;
  sizeMb: number;
  status: 'COMPLETED' | 'ENCRYPTING' | 'VERIFIED' | 'FAILED';
  encryptionAlgorithm: 'AES-256-GCM';
  checksumSha256: string;
  targetStorage: 'AWS S3 Vault' | 'Google Cloud Storage' | 'PostgreSQL Encrypted Dump' | 'Azure Blob Vault';
  createdBy: string;
  retentionDays: number;
  itemCount: number;
}

export interface ERPIntegration {
  id: string;
  name: string;
  provider: 'SAP S/4HANA' | 'NetSuite ERP' | 'Salesforce Enterprise' | 'Microsoft Dynamics 365' | 'PostgreSQL Direct Pool';
  type: 'ERP' | 'DATABASE' | 'WEBHOOK';
  status: 'CONNECTED' | 'SYNCING' | 'PAUSED' | 'ERROR';
  lastSync: string;
  recordsSynced: number;
  latencyMs: number;
  autoSyncIntervalMin: number;
  syncDirection: 'BI_DIRECTIONAL' | 'PULL_ONLY' | 'PUSH_ONLY';
  endpoint: string;
  sslMode: 'require' | 'verify-full' | 'disable';
}

export interface ApiLog {
  id: string;
  timestamp: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  status: number;
  latencyMs: number;
  ip: string;
  userAgent: string;
  requestPayload?: string;
  responsePayload?: string;
  authenticatedAs?: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  triggerEvent: string;
  subject: string;
  bodyTemplate: string;
  enabled: boolean;
  channels: ('EMAIL' | 'IN_APP' | 'WEBHOOK')[];
}

export interface NotificationDispatch {
  id: string;
  timestamp: string;
  recipient: string;
  templateName: string;
  channel: 'EMAIL' | 'IN_APP' | 'WEBHOOK';
  status: 'DELIVERED' | 'BOUNCED' | 'QUEUED' | 'OPENED';
  messageSnippet: string;
}

export interface UserActivity {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  location: string;
  ip: string;
  device: string;
  timestamp: string;
  avatar: string;
  online: boolean;
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  isCurrent: boolean;
  lastActive: string;
}

export type ActiveNavTab = 
  | 'overview'
  | 'deals'
  | 'contacts'
  | 'billing'
  | 'rbac'
  | 'security'
  | 'backups'
  | 'erp'
  | 'notifications'
  | 'activity'
  | 'analytics'
  | 'developer';
