import React, { useState } from 'react';
import { CRMProvider, useCRM } from './context/CRMContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { DealsPipeline } from './components/DealsPipeline';
import { ContactsAndLeads } from './components/ContactsAndLeads';
import { BillingAndInvoices } from './components/BillingAndInvoices';
import { RBACManagement } from './components/RBACManagement';
import { SecurityAndMFA } from './components/SecurityAndMFA';
import { EncryptedBackups } from './components/EncryptedBackups';
import { ERPAndPostgreSQLSync } from './components/ERPAndPostgreSQLSync';
import { EmailAndAutomations } from './components/EmailAndAutomations';
import { ApiLogsAndTelemetry } from './components/ApiLogsAndTelemetry';
import { AnalyticsAndReports } from './components/AnalyticsAndReports';
import { DeveloperDocs } from './components/DeveloperDocs';
import { NotificationToast } from './components/NotificationToast';

const MainLayout: React.FC = () => {
  const { activeTab, setActiveTab } = useCRM();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview onNavigate={(view) => setActiveTab(view as any)} />;
      case 'deals':
        return <DealsPipeline />;
      case 'contacts':
        return <ContactsAndLeads />;
      case 'billing':
        return <BillingAndInvoices />;
      case 'rbac':
        return <RBACManagement />;
      case 'security':
        return <SecurityAndMFA />;
      case 'backups':
        return <EncryptedBackups />;
      case 'erp':
        return <ERPAndPostgreSQLSync />;
      case 'notifications':
        return <EmailAndAutomations />;
      case 'activity':
        return <ApiLogsAndTelemetry />;
      case 'developer':
        return <DeveloperDocs />;
      case 'analytics':
        return <AnalyticsAndReports />;
      default:
        return <DashboardOverview onNavigate={(view) => setActiveTab(view as any)} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8FAFC] dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors duration-200">
      {/* Sidebar Navigation (Dark #0F172A) */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        isMobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content & Header Area */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header
          onToggleMobileSidebar={() => setMobileMenuOpen(!mobileMenuOpen)}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        {/* Scrollable Main View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#F8FAFC] dark:bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderActiveView()}
          </div>
        </main>

        {/* Enterprise Bottom Footer matching Design HTML */}
        <footer className="mt-auto h-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 md:px-8 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
          <div className="flex items-center gap-4 sm:gap-6">
            <span>Cloud: Streamlit / GCP</span>
            <span className="hidden sm:inline">Stack: PostgreSQL + Node.js 20</span>
            <span className="hidden md:inline">Encryption: RSA-4096 / AES-256</span>
          </div>
          <div>Documentation v2.4.0-build.82</div>
        </footer>
      </div>

      {/* Real-time Notification Toast Overlay */}
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <CRMProvider>
      <MainLayout />
    </CRMProvider>
  );
}
