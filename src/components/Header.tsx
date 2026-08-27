import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  Search,
  Activity,
  Sun,
  Moon,
  Shield,
  Bell,
  Menu,
  ChevronDown,
  Lock,
  Globe,
  Download,
  FileSpreadsheet
} from 'lucide-react';
import { CURRENCIES } from '../lib/currencies';
import { CurrencyCode, UserRole } from '../types/crm';

interface HeaderProps {
  onToggleMobileMenu?: () => void;
  onToggleMobileSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileMenu, onToggleMobileSidebar }) => {
  const handleToggle = onToggleMobileSidebar || onToggleMobileMenu || (() => {});

  const {
    currentUser,
    users,
    switchUser,
    currentRole,
    setRoleOverride,
    theme,
    toggleTheme,
    isRealtimeSyncing,
    toggleRealtimeSync,
    syncLatency,
    selectedCurrency,
    setSelectedCurrency,
    globalSearchQuery,
    setGlobalSearchQuery,
    notificationDispatches,
    setActiveTab,
    activeTab,
    mfaEnabled,
    deals,
    addToast
  } = useCRM();

  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const getTabTitle = () => {
    switch (activeTab) {
      case 'overview':
        return 'Enterprise Overview';
      case 'deals':
        return 'Deals & Pipeline Management';
      case 'contacts':
        return 'Client Accounts & Contacts';
      case 'billing':
        return 'Invoices & Payments';
      case 'erp':
        return 'PostgreSQL & ERP Connectors';
      case 'backups':
        return 'AES-256 Encrypted Backups';
      case 'rbac':
        return 'Role-Based Access Control';
      case 'security':
        return 'MFA & Cryptographic Security';
      case 'activity':
        return 'Live Activity & Telemetry';
      case 'notifications':
        return 'Automated Event Triggers';
      case 'analytics':
        return 'Executive Reports & Analytics';
      case 'developer':
        return 'API Gateway & Developer Hub';
      default:
        return 'Enterprise Overview';
    }
  };

  const handleExportQuickCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['ID,Deal Title,Company,Value,Currency,Stage,Probability,Assigned To']
        .concat(
          deals.map(
            (d) =>
              `"${d.id}","${d.title}","${d.company}",${d.value},"${d.currency}","${d.stage}",${d.probability}%,"${d.assignedTo}"`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `cloudcrm_enterprise_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('Report Exported', 'Enterprise CSV dataset downloaded.', 'success');
  };

  const roleColors: Record<UserRole, string> = {
    SUPER_ADMIN: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200',
    SALES_MANAGER: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200',
    ACCOUNT_EXECUTIVE: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200',
    CLIENT_PORTAL: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200'
  };

  const roleLabels: Record<UserRole, string> = {
    SUPER_ADMIN: 'Superuser',
    SALES_MANAGER: 'Sales Manager',
    ACCOUNT_EXECUTIVE: 'Account Exec',
    CLIENT_PORTAL: 'Client Portal'
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 sticky top-0 transition-colors">
      {/* Left section: Title & Real-time status */}
      <div className="flex items-center gap-4 md:gap-6 min-w-0">
        <button
          id="btn-mobile-menu"
          onClick={handleToggle}
          className="lg:hidden p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex items-center gap-3">
          <h1 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight truncate">
            {getTabTitle()}
          </h1>

          <div
            onClick={toggleRealtimeSync}
            className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-100 dark:border-emerald-900/50 text-xs font-medium uppercase cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors shrink-0"
            title="Click to toggle sync"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isRealtimeSyncing ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
              }`}
            />
            <span>{isRealtimeSyncing ? 'Real-time Sync Active' : 'Sync Paused'}</span>
            <span className="text-[10px] opacity-75 font-mono">({syncLatency}ms)</span>
          </div>
        </div>
      </div>

      {/* Right section: Search, Actions, Currency, Theme, Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Global Search Bar */}
        <div className="relative w-36 sm:w-48 md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
          <input
            id="input-global-search"
            type="text"
            placeholder="Search..."
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            className="w-full h-9 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 pl-8 pr-3 text-xs md:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none focus:border-blue-500 transition-colors"
          />
          {globalSearchQuery && (
            <button
              onClick={() => setGlobalSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Currency Switcher */}
        <div className="relative hidden md:block">
          <button
            id="btn-currency-dropdown"
            onClick={() => {
              setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen);
              setIsUserDropdownOpen(false);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-1.5 h-9 px-2.5 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{selectedCurrency}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isCurrencyDropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-slate-200 dark:border-slate-800 py-1 z-40">
              <div className="px-3 py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Global Currency
                </span>
              </div>
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setSelectedCurrency(code);
                    setIsCurrencyDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-xs text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${
                    selectedCurrency === code
                      ? 'text-blue-600 dark:text-blue-400 font-semibold bg-blue-50/60 dark:bg-blue-950/40'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>
                    {code} ({CURRENCIES[code].symbol})
                  </span>
                  <span className="text-[10px] text-slate-400">{CURRENCIES[code].name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dark/Light Mode Toggle */}
        <button
          id="btn-theme-toggle"
          onClick={toggleTheme}
          className="h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors"
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* Notifications Tray */}
        <div className="relative">
          <button
            id="btn-notifications-tray"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsUserDropdownOpen(false);
              setIsCurrencyDropdownOpen(false);
            }}
            className="relative h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full" />
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-3 z-40">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Event Dispatches & Telemetry
                </span>
                <button
                  onClick={() => {
                    setActiveTab('notifications');
                    setIsNotifOpen(false);
                  }}
                  className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  View All
                </button>
              </div>
              <div className="mt-2 space-y-2 max-h-64 overflow-y-auto pr-1">
                {notificationDispatches.slice(0, 4).map((d) => (
                  <div
                    key={d.id}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{d.templateName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{d.timestamp.split(' ')[1] || 'Live'}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-snug">{d.messageSnippet}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                        {d.status}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{d.recipient}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Primary Export Button */}
        <button
          id="btn-header-export-report"
          onClick={handleExportQuickCSV}
          className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs sm:text-sm font-semibold transition-colors shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Report</span>
        </button>

        {/* User Profile & Role Switcher */}
        <div className="relative">
          <button
            id="btn-user-profile-menu"
            onClick={() => {
              setIsUserDropdownOpen(!isUserDropdownOpen);
              setIsCurrencyDropdownOpen(false);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2 h-9 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isUserDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-40">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{currentUser.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">Current Role:</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold border ${roleColors[currentRole]}`}>
                    {roleLabels[currentRole]}
                  </span>
                </div>
              </div>

              {/* Fast switch user */}
              <div className="py-2">
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Switch Active Persona
                </div>
                <div className="space-y-1">
                  {users.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        switchUser(user.id);
                        setIsUserDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs text-left transition-colors ${
                        currentUser.id === user.id
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <img src={user.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                        <span className="truncate">{user.name}</span>
                      </div>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded border ${roleColors[user.role]}`}>
                        {roleLabels[user.role]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Role Override */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Simulate Role Enforcement
                </div>
                <div className="grid grid-cols-2 gap-1 px-1">
                  {(['SUPER_ADMIN', 'SALES_MANAGER', 'ACCOUNT_EXECUTIVE', 'CLIENT_PORTAL'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setRoleOverride(r);
                        setIsUserDropdownOpen(false);
                      }}
                      className={`px-2 py-1 text-[10px] rounded border text-center font-medium transition-all ${
                        currentRole === r
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {roleLabels[r]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 px-1">
                <button
                  onClick={() => {
                    setActiveTab('security');
                    setIsUserDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md font-medium"
                >
                  <Shield className="w-3.5 h-3.5 text-blue-500" />
                  MFA & Security Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
