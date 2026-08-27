import React from 'react';
import { useCRM } from '../context/CRMContext';
import {
  LayoutDashboard,
  Kanban,
  Users,
  CreditCard,
  Database,
  LockKeyhole,
  ShieldCheck,
  KeyRound,
  Activity,
  Mail,
  BarChart3,
  Terminal,
  X,
  Shield,
  Cloud
} from 'lucide-react';
import { ActiveNavTab } from '../types/crm';

interface SidebarProps {
  mobileOpen?: boolean;
  isMobileOpen?: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, isMobileOpen, onCloseMobile }) => {
  const isOpen = mobileOpen ?? isMobileOpen ?? false;
  const {
    activeTab,
    setActiveTab,
    deals,
    contacts,
    invoices,
    backups,
    currentRole,
    currentUser,
    mfaEnabled,
    toggleTheme
  } = useCRM();

  const handleNavClick = (tab: ActiveNavTab) => {
    setActiveTab(tab);
    onCloseMobile();
  };

  const navGroups = [
    {
      groupTitle: 'Core Modules',
      items: [
        {
          id: 'overview' as ActiveNavTab,
          label: 'Dashboard',
          icon: LayoutDashboard,
          badge: null
        },
        {
          id: 'deals' as ActiveNavTab,
          label: 'Pipeline Deals',
          icon: Kanban,
          badge: deals.length.toString()
        },
        {
          id: 'contacts' as ActiveNavTab,
          label: 'Client Accounts',
          icon: Users,
          badge: contacts.length.toString()
        },
        {
          id: 'billing' as ActiveNavTab,
          label: 'Invoices & Payments',
          icon: CreditCard,
          badge: invoices.filter((i) => i.status === 'PENDING' || i.status === 'OVERDUE').length > 0 ? 'Due' : null,
          badgeColor: 'bg-amber-500 text-white'
        },
        {
          id: 'erp' as ActiveNavTab,
          label: 'Subscription ERP',
          icon: Database,
          badge: 'Live',
          badgeColor: 'bg-emerald-500 text-white'
        }
      ]
    },
    {
      groupTitle: 'Infrastructure & Security',
      items: [
        {
          id: 'activity' as ActiveNavTab,
          label: 'API Logs & Health',
          icon: Activity,
          badge: null
        },
        {
          id: 'backups' as ActiveNavTab,
          label: 'Backup History',
          icon: LockKeyhole,
          badge: 'AES-256',
          badgeColor: 'bg-blue-600 text-white'
        },
        {
          id: 'rbac' as ActiveNavTab,
          label: 'RBAC Access Matrix',
          icon: ShieldCheck,
          badge: null
        },
        {
          id: 'security' as ActiveNavTab,
          label: 'MFA & Cryptography',
          icon: KeyRound,
          badge: mfaEnabled ? 'SOC2' : null,
          badgeColor: 'bg-emerald-600 text-white'
        },
        {
          id: 'notifications' as ActiveNavTab,
          label: 'Event Triggers',
          icon: Mail,
          badge: null
        },
        {
          id: 'analytics' as ActiveNavTab,
          label: 'Reports & Export',
          icon: BarChart3,
          badge: null
        },
        {
          id: 'developer' as ActiveNavTab,
          label: 'Developer Docs',
          icon: Terminal,
          badge: 'v2.4',
          badgeColor: 'bg-slate-800 text-slate-300'
        }
      ]
    }
  ];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:h-screen lg:shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-white shadow-sm">
              C
            </div>
            <div>
              <div className="font-bold text-white tracking-tight text-lg leading-tight">
                CloudCRM Pro
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                OmniSync Enterprise
              </div>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-3 space-y-5 overflow-y-auto">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">
                {group.groupTitle}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-800 text-white font-semibold'
                        : 'hover:bg-slate-800 hover:text-white text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isActive ? (
                        <span className="w-1 h-4 bg-blue-400 rounded-full shrink-0" />
                      ) : (
                        <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                          item.badgeColor
                            ? item.badgeColor
                            : isActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom User Card */}
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                ● {mfaEnabled ? 'MFA Secure' : 'MFA Active'}
              </span>
              <button
                onClick={toggleTheme}
                className="text-slate-400 hover:text-white underline cursor-pointer text-[11px]"
              >
                Toggle Theme
              </button>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full bg-slate-600 border border-slate-500 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate leading-tight">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  RBAC: {currentRole === 'SUPER_ADMIN' ? 'Superuser' : currentRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
