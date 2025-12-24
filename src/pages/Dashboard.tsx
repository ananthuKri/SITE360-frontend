import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Performance from '../components/dashboard/Performance';
import analyticsDataRaw from '../assets/processed.json';
import type { AnalyticsData } from '../types/analytics';

const analyticsData = analyticsDataRaw as AnalyticsData;

const Dashboard: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));
  const [activeTab, setActiveTab] = useState('performance'); // Default to performance as per user snippet
  const [urlInput, setUrlInput] = useState('');
  const navigate = useNavigate();

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  };

  const menuItems = [
    { id: 'performance', icon: 'speed', label: 'Performance', active: true },
    { id: 'seo', icon: 'search', label: 'SEO' },
    { id: 'accessibility', icon: 'accessibility_new', label: 'Accessibility' },
  ];

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setActiveTab('performance');
  };

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden h-screen w-full flex">
      {/* Sidebar */}
      <aside className="w-72 flex-none flex flex-col bg-white dark:bg-[#111318] border-r border-slate-200 dark:border-slate-800 h-full transition-all duration-300">
        <div className="h-20 flex items-center px-6 border-b border-transparent dark:border-slate-800/50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('performance')}>
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>pie_chart</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Site 360</h1>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-2 px-4 py-6 overflow-y-auto">
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left w-full ${
                  activeTab === item.id 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-primary dark:hover:text-white'
                }`} 
              >
                <span className={`material-symbols-outlined ${activeTab === item.id ? 'icon-filled' : ''}`}>{item.icon}</span>
                <span className={`text-sm ${activeTab === item.id ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161b22]">
          <p className="px-3 mb-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Profile</p>
          <div className="flex flex-col gap-1">
            <a className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined">account_circle</span>
              <span className="text-sm font-medium">User Profile</span>
            </a>
            <button 
              onClick={() => navigate('/')}
              className="group flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-red-500 dark:hover:text-red-400 transition-all text-left"
            >
              <span className="material-symbols-outlined">login</span>
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-20 flex-none flex items-center justify-between px-8 bg-background-light dark:bg-background-dark border-b border-transparent dark:border-slate-800/50">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {activeTab === 'performance' ? 'Performance Reports' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1) + ' Analysis'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {activeTab === 'performance' ? "Detailed metrics for your site's performance." : `Viewing ${activeTab} data for specified URL.`}
            </p>
          </div>

          <div className="flex-1 max-w-xl mx-8">
            <form onSubmit={handleUrlSubmit} className="relative group">
              <input 
                type="text" 
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Analyze a new URL..." 
                className="w-full h-12 pl-12 pr-28 rounded-2xl bg-white dark:bg-[#111318] border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                required
                style={{ paddingLeft: '41px' }}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
              <button 
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 px-4 rounded-xl bg-primary hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-md shadow-primary/20 active:scale-95"
                style={{ paddingLeft: '24px', paddingRight: '24px' }}
              >
                Go
              </button>
            </form>
          </div>

          <div className="flex items-center gap-4">
            <button 
              aria-label="Toggle Dark Mode" 
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary shadow-sm border border-slate-200 dark:border-slate-700 transition-all font-display" 
              onClick={toggleDarkMode}
            >
              <span className={`material-symbols-outlined ${isDarkMode ? 'hidden' : 'block'}`} style={{ fontSize: '20px' }}>dark_mode</span>
              <span className={`material-symbols-outlined ${isDarkMode ? 'block' : 'hidden'}`} style={{ fontSize: '20px' }}>light_mode</span>
            </button>
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary shadow-sm border border-slate-200 dark:border-slate-700">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>notifications</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-400 border-2 border-white dark:border-slate-800 shadow-md"></div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-8 custom-scrollbar">
          {activeTab === 'performance' ? (
            <Performance data={analyticsData} searchQuery={urlInput} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 gap-4">
              <span className="material-symbols-outlined text-6xl">construction</span>
              <p className="text-xl font-semibold">{activeTab.toUpperCase()} View is coming soon</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
