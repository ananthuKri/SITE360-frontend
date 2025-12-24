import React, { useState } from 'react';
import type { AnalyticsData, PageAnalytics } from '../../types/analytics';

interface PerformanceProps {
  data: AnalyticsData;
  searchQuery?: string;
}

const Performance: React.FC<PerformanceProps> = ({ data, searchQuery }) => {
  const [expandedPage, setExpandedPage] = useState<string | null>(null);

  // Filter pages based on search query if provided
  const filteredPages = searchQuery 
    ? data.pages.filter(p => p.url.toLowerCase().includes(searchQuery.toLowerCase()) || p.page_name.toLowerCase().includes(searchQuery.toLowerCase()))
    : data.pages;

  const avgScore = Math.round(data.pages.reduce((acc, p) => acc + p.performance_score, 0) / data.pages.length);

  const getScoreColorClass = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400';
    if (score >= 50) return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400';
    return 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400';
  };

  const getStatusDotClass = (score: number) => {
    if (score >= 0.9) return 'bg-green-500';
    if (score >= 0.5) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const PageCard = ({ page }: { page: PageAnalytics }) => {
    const mainMetrics = [
      { key: 'first-contentful-paint', title: 'First Contentful Paint' },
      { key: 'largest-contentful-paint', title: 'Largest Contentful Paint' },
      { key: 'total-blocking-time', title: 'Total Blocking Time' },
      { key: 'cumulative-layout-shift', title: 'Cumulative Layout Shift' },
    ];

    return (
      <div className="bg-white dark:bg-[#161b22] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/20">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl border ${
              page.performance_score >= 90 ? 'bg-green-50 text-green-600 border-green-100 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20' : 
              page.performance_score >= 50 ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' : 
              'bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20'
            }`}>
              {page.performance_score}
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{page.page_name}</h4>
              <a 
                className="text-sm text-primary hover:underline flex items-center gap-1" 
                href={page.url} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                {page.url}
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
              </a>
            </div>
          </div>
          <button 
            onClick={() => setExpandedPage(expandedPage === page.page_id ? null : page.page_id)}
            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            {expandedPage === page.page_id ? 'Hide Details' : 'View Full Report'}
          </button>
        </div>

        <div className="p-6">
          <h5 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-4">Core Web Vitals</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mainMetrics.map((m) => {
              const metric = page.metrics[m.key];
              if (!metric) return null;
              return (
                <div key={m.key} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{m.title}</span>
                    <div className={`w-2 h-2 rounded-full ${getStatusDotClass(metric.score ?? 0)}`}></div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">{metric.displayValue}</span>
                    <span className="text-xs font-mono text-slate-400">(Score: {metric.score})</span>
                  </div>
                </div>
              );
            })}
          </div>

          {expandedPage === page.page_id && (
            <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <h5 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-4">Additional Audits</h5>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <th className="py-3 text-xs font-bold uppercase tracking-wider text-slate-400">Metric</th>
                      <th className="py-3 text-xs font-bold uppercase tracking-wider text-slate-400">Value</th>
                      <th className="py-3 text-xs font-bold uppercase tracking-wider text-slate-400">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {Object.entries(page.metrics).slice(6).map(([key, metric]) => (
                      <tr key={key}>
                        <td className="py-3 text-sm font-medium text-slate-700 dark:text-slate-300">{metric.title}</td>
                        <td className="py-3 text-sm text-slate-500 dark:text-slate-400">{metric.displayValue || 'N/A'}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${getScoreColorClass((metric.score ?? 0) * 100)}`}>
                            {metric.score ?? 'N/A'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Domain Summary Card */}
      <div className="w-full bg-white dark:bg-[#161b22] rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 mb-8 flex items-center justify-between "style={{ marginBottom: '24px',marginTop: '24px' }}>
        <div style={{ paddingLeft: '24px' }}>
          <p className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Domain</p>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">language</span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{data.domain}</h3>
          </div>
        </div>
        <div className="flex gap-12">
          <div className="text-right">
            <p className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Total Pages Scanned</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{data.total_pages}</h3>
          </div>
          <div className="text-right"style={{ paddingRight: '24px' }}>
            <p className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 mb-1">Avg. Score</p>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold ${getScoreColorClass(avgScore)}`}>
              {avgScore}
            </span>
          </div>
        </div>
      </div>

      {/* Pages List */}
      <div className="flex flex-col gap-6 pb-8"style={{ paddingLeft: '14px', paddingRight: '14px' }}>
        {filteredPages.length > 0 ? (
          filteredPages.map(page => <PageCard key={page.page_id} page={page} />)
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400" style={{ paddingLeft: '24px',paddingRight: '24px' }}>
            <span className="material-symbols-outlined text-6xl mb-4 text-slate-300 dark:text-slate-800"style={{ paddingRight: '24px' }}>search_off</span>
            <p className="text-xl font-semibold"style={{ paddingLeft: '24px',paddingRight: '24px' }}>No results found</p>
            <p className="text-sm"style={{ paddingLeft: '24px',paddingRight: '24px' }}>Try a different search query or analyze another URL.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Performance;
