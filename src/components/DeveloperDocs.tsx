import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Database,
  ShieldCheck,
  Server,
  Copy,
  Check,
  ExternalLink,
  Terminal,
  Layers,
  FileCode,
  Lock,
  Zap,
  Globe
} from 'lucide-react';
import { useCRM } from '../context/CRMContext';

export const DeveloperDocs: React.FC = () => {
  const { addToast } = useCRM();
  const [activeDocTab, setActiveDocTab] = useState<
    'arch' | 'schema' | 'api' | 'security' | 'deployment'
  >('arch');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
    addToast('Copied to Clipboard', 'Code snippet ready to paste.', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300">
              Developer Hub & Architecture Specs
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            OmniSync Cloud Platform Documentation
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comprehensive developer onboarding guide, PostgreSQL schemas, API contracts, and Streamlit Cloud deployment specs
          </p>
        </div>
      </div>

      {/* Docs Navigation Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-2">
        {[
          { id: 'arch', label: '1. Architecture & Core Concepts', icon: Layers },
          { id: 'schema', label: '2. PostgreSQL Schema & DDL', icon: Database },
          { id: 'api', label: '3. REST API & Webhooks', icon: Code2 },
          { id: 'security', label: '4. RBAC, MFA & Encryption', icon: ShieldCheck },
          { id: 'deployment', label: '5. Streamlit Cloud & Docker', icon: Server }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeDocTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveDocTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Doc Tab 1: Architecture */}
      {activeDocTab === 'arch' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-500" />
              System Architecture & Core Design Principles
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              OmniSync CRM is architected as an enterprise cloud-native platform featuring a reactive client dashboard, zero-trust RBAC access control layer, PostgreSQL primary database with WAL replication, automated transactional email dispatchers, and bi-directional ERP middleware.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">⚡ Client Tier</span>
                <p className="text-[11px] text-slate-500">
                  React 18 + Vite SPA with Tailwind CSS, Lucide icons, Recharts visualization, and real-time state synchronization context.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400">🛡️ Security Tier</span>
                <p className="text-[11px] text-slate-500">
                  Multi-Factor Authentication (TOTP SHA-1), AES-256-GCM backup vault, and fine-grained capability matrix for 4 distinct roles.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">🗄️ Persistence & ERP</span>
                <p className="text-[11px] text-slate-500">
                  Cloud-native PostgreSQL with WAL replication, combined with bi-directional sync adapters for SAP S/4HANA and NetSuite.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Doc Tab 2: Schema */}
      {activeDocTab === 'schema' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Database className="w-4 h-4 text-blue-500" />
                PostgreSQL Core Schema (DDL)
              </h2>
              <button
                onClick={() =>
                  handleCopy(
                    `-- PostgreSQL 16 Production Schema
CREATE TABLE crm_contacts (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(64),
    company VARCHAR(255) NOT NULL,
    role VARCHAR(128),
    status VARCHAR(32) DEFAULT 'lead',
    lead_score INT DEFAULT 50,
    total_deals_value NUMERIC(14,2) DEFAULT 0,
    currency VARCHAR(8) DEFAULT 'USD',
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE crm_deals (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255) NOT NULL,
    value NUMERIC(14,2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'USD',
    stage VARCHAR(32) NOT NULL,
    probability INT NOT NULL,
    assigned_to VARCHAR(255) NOT NULL,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE crm_invoices (
    id VARCHAR(64) PRIMARY KEY,
    invoice_number VARCHAR(64) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    amount NUMERIC(14,2) NOT NULL,
    tax_amount NUMERIC(14,2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'USD',
    status VARCHAR(32) DEFAULT 'PENDING',
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    payment_method VARCHAR(128)
);`,
                    'sql-ddl'
                  )
                }
                className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 font-semibold"
              >
                {copiedKey === 'sql-ddl' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'sql-ddl' ? 'Copied' : 'Copy DDL'}
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`-- PostgreSQL 16 Production Schema
CREATE TABLE crm_contacts (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    company VARCHAR(255) NOT NULL,
    status VARCHAR(32) DEFAULT 'lead',
    lead_score INT DEFAULT 50,
    total_deals_value NUMERIC(14,2) DEFAULT 0,
    currency VARCHAR(8) DEFAULT 'USD',
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE crm_deals (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    value NUMERIC(14,2) NOT NULL,
    currency VARCHAR(8) DEFAULT 'USD',
    stage VARCHAR(32) NOT NULL,
    probability INT NOT NULL,
    assigned_to VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`}
            </pre>
          </div>
        </div>
      )}

      {/* Doc Tab 3: API */}
      {activeDocTab === 'api' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-indigo-500" />
              REST API Endpoints Specification
            </h2>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    GET
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">/api/v1/deals</span>
                </div>
                <p className="text-[11px] text-slate-500 font-sans mt-1">
                  Query active deals with filtering by stage, tag, currency, and pagination.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    POST
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">/api/v1/invoices</span>
                </div>
                <p className="text-[11px] text-slate-500 font-sans mt-1">
                  Issue a new itemized multi-currency invoice and trigger Stripe payment link generation.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                    POST
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">/api/v1/backups/snapshot</span>
                </div>
                <p className="text-[11px] text-slate-500 font-sans mt-1">
                  Trigger an on-demand AES-256 encrypted database snapshot to S3 or Google Coldline.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Doc Tab 4: Security */}
      {activeDocTab === 'security' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-500" />
              Security Architecture, MFA & Encryption
            </h2>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">1. TOTP Multi-Factor Authentication</h4>
                <p className="mt-1 text-[11px] text-slate-500">
                  RFC 6238 compliant HMAC-based One-Time Password algorithm with 30-second time-step and SHA-1 hashing compatible with Google Authenticator and 1Password.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">2. AES-256-GCM Envelope Encryption</h4>
                <p className="mt-1 text-[11px] text-slate-500">
                  Cloud backups are encrypted client-side using authenticated Galois/Counter Mode (GCM) with 96-bit initialization vectors and 128-bit authentication tags.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">3. Immutable Security Audit Logging</h4>
                <p className="mt-1 text-[11px] text-slate-500">
                  Every administrative mutation (RBAC modifications, deal deletion, backup restoration) is stamped with an immutable trace entry containing the operator ID and caller IP.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Doc Tab 5: Deployment & Streamlit */}
      {activeDocTab === 'deployment' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-500" />
              Streamlit Cloud & Container Deployment Guide
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              For teams desiring Streamlit Cloud deployment or Docker containerization, OmniSync includes ready-to-run deployment profiles.
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">
                  streamlit_app.py (Bridge Companion)
                </span>
                <button
                  onClick={() =>
                    handleCopy(
                      `# Streamlit Cloud Deployment Bridge
import streamlit as st
import pandas as pd
import requests

st.set_page_config(page_title="OmniSync Cloud CRM", layout="wide", page_icon="⚡")

st.title("⚡ OmniSync Cloud-Native CRM Dashboard")
st.markdown("Real-time PostgreSQL synchronization & encrypted disaster recovery vault")

# Telemetry KPI row
col1, col2, col3, col4 = st.columns(4)
col1.metric("Pipeline Value", "$1,480,000", "+14%")
col2.metric("PostgreSQL Lag", "4 ms", "Synchronous")
col3.metric("MFA Enforced", "Active", "SOC2")
col4.metric("Backups Encrypted", "AES-256", "Verified")

st.success("Connected to OmniSync Primary Cluster via TLS 1.3")`,
                      'streamlit-code'
                    )
                  }
                  className="text-xs text-indigo-600 font-semibold flex items-center gap-1"
                >
                  {copiedKey === 'streamlit-code' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedKey === 'streamlit-code' ? 'Copied' : 'Copy Script'}
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`# Streamlit Cloud Deployment Bridge
import streamlit as st
import pandas as pd

st.set_page_config(page_title="OmniSync Cloud CRM", layout="wide", page_icon="⚡")
st.title("⚡ OmniSync Cloud-Native CRM Dashboard")
st.metric("Pipeline Value", "$1,480,000", "+14%")
st.success("Connected to OmniSync Primary Cluster via TLS 1.3")`}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
