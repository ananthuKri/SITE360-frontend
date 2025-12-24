import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));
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
    { icon: 'speed', label: 'Performance', active: true, filled: true },
    { icon: 'search', label: 'SEO' },
    { icon: 'accessibility_new', label: 'Accessibility' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden h-screen w-full flex">
      <aside className="w-72 flex-none flex flex-col bg-white dark:bg-[#111318] border-r border-slate-200 dark:border-slate-800 h-full transition-all duration-300">
        <div className="h-20 flex items-center px-6 border-b border-transparent dark:border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>pie_chart</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Site 360</h1>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-2 px-4 py-6 overflow-y-auto">
          <div className="flex flex-col gap-1">
            {menuItems.map((item, index) => (
              <a 
                key={index}
                className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  item.active 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-primary dark:hover:text-white'
                }`} 
                href="#"
              >
                <span className={`material-symbols-outlined ${item.filled ? 'icon-filled' : ''}`}>{item.icon}</span>
                <span className={`text-sm ${item.active ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
              </a>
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
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-20 flex-none flex items-center justify-between px-8 bg-background-light dark:bg-background-dark">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">Dashboard Overview</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Welcome back! Here is your site overview.</p>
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
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 flex items-center justify-center min-h-[500px] rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-[#161b22]/50 backdrop-blur-sm p-8">
              <div className="max-w-md w-full flex flex-col items-center text-center gap-8 animate-in fade-in zoom-in duration-500">
                <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-[#0f141c] rounded-2xl overflow-hidden shadow-inner flex items-center justify-center group">
                  <div className="absolute inset-0 opacity-20 dark:opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-700 shadow-xl flex items-center justify-center text-primary dark:text-blue-400 mb-4 z-10 group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>analytics</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-white/80 dark:from-[#111318]/80 to-transparent"></div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Select a metric to view reports</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">
                    Your dashboard is ready. Choose a category from the sidebar like Performance or SEO to view detailed analytics and insights.
                  </p>
                </div>
                <button className="inline-flex items-center justify-center h-11 px-6 font-semibold tracking-wide text-white transition-colors rounded-xl bg-primary hover:bg-blue-600 focus:ring-4 focus:ring-blue-500/20 shadow-lg shadow-blue-500/30">
                  <span>View Documentation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
