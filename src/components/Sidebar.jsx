import React from 'react';

const Sidebar = ({ items = [] }) => {
  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <nav className="flex flex-col gap-2">
        {items.map((item, index) => (
          <a 
            key={index}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${item.active ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`} 
            href={item.href || "#"}
            onClick={item.onClick ? (e) => { e.preventDefault(); item.onClick(); } : undefined}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto p-4 bg-primary/5 rounded-xl border border-primary/10">
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Daily Goal</p>
        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
          <div className="bg-primary h-full w-[65%]"></div>
        </div>
        <p className="text-xs text-slate-500 mt-2">1,450 / 2,200 kcal</p>
      </div>
    </aside>
  );
};

export default Sidebar;
