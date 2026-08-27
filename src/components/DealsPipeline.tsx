import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import {
  Plus,
  Search,
  Filter,
  DollarSign,
  Calendar,
  Building,
  MoreVertical,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Tag,
  Trash2,
  Edit2
} from 'lucide-react';
import { Deal, DealStage, CurrencyCode } from '../types/crm';
import { formatCurrency, convertCurrency } from '../lib/currencies';
import { DealModal } from './DealModal';

export const DealsPipeline: React.FC = () => {
  const {
    deals,
    moveDealStage,
    deleteDeal,
    selectedCurrency,
    hasPermission,
    currentRole
  } = useCRM();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [isNewDealOpen, setIsNewDealOpen] = useState(false);

  const stages: { key: DealStage; label: string; bgHeader: string }[] = [
    { key: 'lead', label: 'Lead In', bgHeader: 'border-slate-400 dark:border-slate-600' },
    { key: 'qualification', label: 'Qualification', bgHeader: 'border-blue-400 dark:border-blue-500' },
    { key: 'proposal', label: 'Proposal & Demo', bgHeader: 'border-indigo-400 dark:border-indigo-500' },
    { key: 'negotiation', label: 'Negotiation', bgHeader: 'border-purple-400 dark:border-purple-500' },
    { key: 'won', label: 'Closed Won', bgHeader: 'border-emerald-400 dark:border-emerald-500' },
    { key: 'lost', label: 'Closed Lost', bgHeader: 'border-rose-400 dark:border-rose-500' }
  ];

  // Collect all unique tags
  const allTags = Array.from(new Set(deals.flatMap((d) => d.tags)));

  // Filter deals
  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.contactName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || deal.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const nextStageMap: Record<DealStage, DealStage | null> = {
    lead: 'qualification',
    qualification: 'proposal',
    proposal: 'negotiation',
    negotiation: 'won',
    won: null,
    lost: null
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Deals & Pipeline Board
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time visual Kanban stage manager with automated PostgreSQL invoice generation on Closed Won
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {hasPermission('canEditDeals') && (
            <button
              id="btn-add-deal-pipeline"
              onClick={() => setIsNewDealOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25 transition-all"
            >
              <Plus className="w-4 h-4" />
              New Deal
            </button>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search deals, accounts, reps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Filter className="w-3 h-3" /> Tag:
          </span>
          <button
            onClick={() => setSelectedTag('all')}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
              selectedTag === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors whitespace-nowrap ${
                selectedTag === tag
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Board Columns (Horizontal Scrolling for responsive views) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageDeals = filteredDeals.filter((d) => d.stage === stage.key);
          const stageTotal = stageDeals.reduce(
            (acc, d) => acc + convertCurrency(d.value, d.currency, selectedCurrency),
            0
          );

          return (
            <div
              key={stage.key}
              className="flex flex-col rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3 min-w-[260px] flex-1 max-h-[75vh]"
            >
              {/* Column Header */}
              <div
                className={`pb-2.5 mb-2.5 border-b-2 ${stage.bgHeader} flex items-center justify-between`}
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {stage.label}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {stageDeals.length}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    {formatCurrency(stageTotal, selectedCurrency, true)}
                  </div>
                </div>
              </div>

              {/* Deals Card List */}
              <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
                {stageDeals.map((deal) => {
                  const dealValConverted = convertCurrency(deal.value, deal.currency, selectedCurrency);
                  const nextStage = nextStageMap[deal.stage];

                  return (
                    <div
                      key={deal.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group"
                    >
                      {/* Deal Title & Company */}
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                          {deal.title}
                        </h4>
                        {hasPermission('canEditDeals') && (
                          <button
                            onClick={() => setEditingDeal(deal)}
                            className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Edit deal"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        <Building className="w-3 h-3 shrink-0" />
                        <span className="truncate">{deal.company}</span>
                      </div>

                      {/* Value & Probability */}
                      <div className="mt-2.5 flex items-baseline justify-between">
                        <span className="text-xs font-bold font-mono text-indigo-600 dark:text-indigo-400">
                          {formatCurrency(dealValConverted, selectedCurrency)}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          {deal.probability}% Prob
                        </span>
                      </div>

                      {/* Tags */}
                      {deal.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {deal.tags.map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Footer: Assigned Rep + Quick Actions */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {deal.assignedAvatar ? (
                            <img
                              src={deal.assignedAvatar}
                              alt=""
                              className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-300"
                            />
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-[9px] flex items-center justify-center font-bold">
                              {deal.assignedTo.charAt(0)}
                            </div>
                          )}
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[80px]">
                            {deal.assignedTo.split(' ')[0]}
                          </span>
                        </div>

                        {/* Stage Progression Actions */}
                        {hasPermission('canEditDeals') && (
                          <div className="flex items-center gap-1">
                            {nextStage && (
                              <button
                                onClick={() => moveDealStage(deal.id, nextStage)}
                                className="flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-semibold rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
                                title={`Move to ${nextStage}`}
                              >
                                <span>Advance</span>
                                <ArrowRight className="w-2.5 h-2.5" />
                              </button>
                            )}

                            {deal.stage !== 'won' && (
                              <button
                                onClick={() => moveDealStage(deal.id, 'won')}
                                className="p-1 rounded text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                                title="Mark as Won"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {hasPermission('canDeleteDeals') && (
                              <button
                                onClick={() => deleteDeal(deal.id)}
                                className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors opacity-0 group-hover:opacity-100"
                                title="Delete deal"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {stageDeals.length === 0 && (
                  <div className="py-8 text-center text-[11px] text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                    No deals in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit or New Deal Modal */}
      {(isNewDealOpen || editingDeal) && (
        <DealModal
          dealToEdit={editingDeal || undefined}
          onClose={() => {
            setIsNewDealOpen(false);
            setEditingDeal(null);
          }}
        />
      )}
    </div>
  );
};
