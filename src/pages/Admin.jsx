import React, { useState } from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const sidebarItems = [
    { label: 'Platform Overview', icon: 'dashboard', active: activeTab === 'overview', href: '#', onClick: () => setActiveTab('overview') },
    { label: 'User Management', icon: 'manage_accounts', active: activeTab === 'users', href: '#', onClick: () => setActiveTab('users') },
    { label: 'Content Moderation', icon: 'rate_review', active: activeTab === 'content', href: '#', onClick: () => setActiveTab('content') },
    { label: 'System Settings', icon: 'settings', active: activeTab === 'settings', href: '#', onClick: () => setActiveTab('settings') },
  ];

  const renderOverview = () => (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="animate-fade-in-up">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Admin Control Center</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Platform metrics and system health overview.</p>
        </div>
        <Button variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)] animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <span className="material-symbols-outlined text-[20px] mr-2">download</span> Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Users</span>
                <span className="material-symbols-outlined text-primary">group</span>
            </div>
            <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white">12,450</span>
                <p className="text-sm font-bold text-primary mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> +12% this month
                </p>
            </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Experts</span>
                <span className="material-symbols-outlined text-blue-500">verified</span>
            </div>
            <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white">142</span>
                <p className="text-sm font-bold text-blue-500 mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> +5 new
                </p>
            </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Monthly MRR</span>
                <span className="material-symbols-outlined text-amber-500">payments</span>
            </div>
            <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white">$84.2k</span>
                <p className="text-sm font-bold text-amber-500 mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> +8% vs last
                </p>
            </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Flagged Content</span>
                <span className="material-symbols-outlined text-red-500">warning</span>
            </div>
            <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white">24</span>
                <p className="text-sm font-bold text-red-500 mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">priority_high</span> Needs review
                </p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Signups */}
        <div className="lg:col-span-2 flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Registrations</h3>
                <Button variant="ghost" className="text-sm" onClick={() => setActiveTab('users')}>View All</Button>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-500">
                      <th className="p-4 font-semibold">User</th>
                      <th className="p-4 font-semibold hidden md:table-cell">Role</th>
                      <th className="p-4 font-semibold">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xs">TR</div>
                          <span className="font-bold text-slate-900 dark:text-white text-sm">Thomas Reed</span>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-slate-600 dark:text-slate-400 text-sm">Patient</td>
                      <td className="p-4 text-slate-500 text-sm">10 mins ago</td>
                    </tr>
                    <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-blue-500/20 flex items-center justify-center font-bold text-blue-500 text-xs">EL</div>
                          <span className="font-bold text-slate-900 dark:text-white text-sm">Dr. Emma Lin</span>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-slate-600 dark:text-slate-400 text-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-blue-500">verified</span> Expert
                      </td>
                      <td className="p-4 text-slate-500 text-sm">2 hours ago</td>
                    </tr>
                  </tbody>
                </table>
            </div>
        </div>

        {/* System Health */}
        <div className="flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">System Status</h3>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">AI API Servers</h4>
                    </div>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">Operational</span>
                </div>
                <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">Database Cluster</h4>
                    </div>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">Operational</span>
                </div>
                <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-2 rounded-full bg-amber-500"></div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">Payment Gateway</h4>
                    </div>
                    <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded">Degraded</span>
                </div>
            </div>
        </div>

      </div>
    </>
  );

  const renderUsers = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">User Management</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Search, moderate, and manage platform members.</p>
        </div>
        <div className="relative">
          <input type="text" placeholder="Search ID, email, name..." className="block w-full md:w-80 rounded-xl border-0 py-2.5 pl-10 pr-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center gap-2 p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
            <Button variant="primary" className="py-1.5 px-4 text-xs">All Users</Button>
            <Button variant="outline" className="py-1.5 px-4 text-xs bg-white dark:bg-slate-900">Patients Only</Button>
            <Button variant="outline" className="py-1.5 px-4 text-xs bg-white dark:bg-slate-900">Experts Only</Button>
            <Button variant="outline" className="py-1.5 px-4 text-xs bg-white dark:bg-slate-900 ml-auto border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-900/20">Banned</Button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 uppercase tracking-wider">
              <th className="p-4 font-semibold">User Details</th>
              <th className="p-4 font-semibold hidden md:table-cell">Role & Plan</th>
              <th className="p-4 font-semibold hidden sm:table-cell">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex items-center justify-center">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" className="w-full h-full object-cover" alt="User" />
                  </div>
                  <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Dr. Sarah Jenkins</span>
                      <span className="text-xs text-slate-500">sarah.j@example.com</span>
                  </div>
                </div>
              </td>
              <td className="p-4 hidden md:table-cell">
                  <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-blue-500 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified</span> Expert</span>
                      <span className="text-xs text-slate-500">Premium Plan</span>
                  </div>
              </td>
              <td className="p-4 hidden sm:table-cell">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                  Active
                </span>
              </td>
              <td className="p-4 text-right">
                <Button variant="ghost" className="py-1.5 px-3 text-xs"><span className="material-symbols-outlined text-[18px]">more_vert</span></Button>
              </td>
            </tr>
            <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
                      JD
                  </div>
                  <div>
                      <span className="font-bold text-slate-900 dark:text-white block">John Doe</span>
                      <span className="text-xs text-slate-500">john.d@example.com</span>
                  </div>
                </div>
              </td>
              <td className="p-4 hidden md:table-cell">
                  <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Patient</span>
                      <span className="text-xs text-slate-500">Free Plan</span>
                  </div>
              </td>
              <td className="p-4 hidden sm:table-cell">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20">
                  Suspended
                </span>
              </td>
              <td className="p-4 text-right">
                <Button variant="ghost" className="py-1.5 px-3 text-xs"><span className="material-symbols-outlined text-[18px]">more_vert</span></Button>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-center">
            <div className="flex items-center gap-2">
                <button className="size-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
                <button className="size-8 rounded-lg flex items-center justify-center bg-primary text-background-dark font-bold text-sm">1</button>
                <button className="size-8 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm text-slate-600 dark:text-slate-400">2</button>
                <button className="size-8 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm text-slate-600 dark:text-slate-400">3</button>
                <button className="size-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
            </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Content Moderation</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Review flagged posts, images, and community reports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Flagged Item */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col md:flex-row gap-6">
            <div className="md:w-48 flex-shrink-0">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20 mb-3">
                  <span className="material-symbols-outlined text-[14px]">flag</span> Spam / Promotion
                </span>
                <p className="text-xs text-slate-500 font-bold">Reported by 3 users</p>
                <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
            </div>
            <div className="flex-1 border-l-0 md:border-l border-slate-200 dark:border-slate-800 md:pl-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">User: KetoKing</span>
                    <span className="text-xs text-slate-500">ID: #40921</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    "Buy these amazing weight loss pills! Lose 20lbs in 3 days guaranteed!!! [Link Removed]"
                </p>
                <div className="flex gap-3">
                    <Button variant="primary" className="py-2 px-4 text-sm bg-red-500 hover:bg-red-600 shadow-none text-white">Delete & Warn</Button>
                    <Button variant="outline" className="py-2 px-4 text-sm">Ignore Report</Button>
                </div>
            </div>
        </div>

        {/* Flagged Item */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col md:flex-row gap-6">
            <div className="md:w-48 flex-shrink-0">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-3">
                  <span className="material-symbols-outlined text-[14px]">flag</span> Inappropriate Image
                </span>
                <p className="text-xs text-slate-500 font-bold">Reported by Auto-Mod</p>
                <p className="text-xs text-slate-400 mt-1">5 hours ago</p>
            </div>
            <div className="flex-1 border-l-0 md:border-l border-slate-200 dark:border-slate-800 md:pl-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">User: Anonymous99</span>
                </div>
                <div className="w-full sm:w-64 aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative group">
                    <span className="material-symbols-outlined text-slate-400 text-4xl">visibility_off</span>
                    <div className="absolute inset-0 bg-slate-900/80 hidden group-hover:flex items-center justify-center">
                         <span className="text-white text-xs font-bold px-3 py-1 bg-slate-800 rounded-full cursor-pointer">Click to reveal</span>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="primary" className="py-2 px-4 text-sm bg-red-500 hover:bg-red-600 shadow-none text-white">Delete Image</Button>
                    <Button variant="outline" className="py-2 px-4 text-sm">Approve Image</Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">System Settings</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Configure platform rules, billing, and API integrations.</p>
        </div>
        <Button variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)]">
          Save Configuration
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 max-w-3xl">
        <h2 className="text-xl font-bold mb-6 tracking-tight">Platform Rules</h2>
        <form className="space-y-6">
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                  <span className="font-bold text-sm text-slate-900 dark:text-white block mb-0.5">Require Email Verification</span>
                  <span className="text-xs text-slate-500">New users must verify their email before accessing features.</span>
              </div>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors flex-shrink-0 ml-4">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6 shadow-sm"></span>
              </div>
            </label>
            <hr className="border-slate-100 dark:border-slate-800" />
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                  <span className="font-bold text-sm text-slate-900 dark:text-white block mb-0.5">Auto-Moderate Community Images</span>
                  <span className="text-xs text-slate-500">Use AI vision to flag potentially inappropriate uploads.</span>
              </div>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors flex-shrink-0 ml-4">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6 shadow-sm"></span>
              </div>
            </label>
            <hr className="border-slate-100 dark:border-slate-800" />
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                  <span className="font-bold text-sm text-slate-900 dark:text-white block mb-0.5">Maintenance Mode</span>
                  <span className="text-xs text-slate-500">Lock the platform for all non-admin users.</span>
              </div>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300 dark:bg-slate-700 transition-colors flex-shrink-0 ml-4">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 shadow-sm"></span>
              </div>
            </label>
          </div>
          
          <h2 className="text-xl font-bold mb-6 pt-6 tracking-tight border-t border-slate-200 dark:border-slate-800">API Keys</h2>
          
          <div>
            <label className="block text-sm font-semibold mb-2">Stripe Secret Key</label>
            <div className="relative">
                <input type="password" defaultValue="sk_test_51Nx..." className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white font-mono text-sm" />
                <Button variant="ghost" className="absolute right-2 top-2 py-1.5 px-3 text-xs">Reveal</Button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">OpenAI API Key (For Food Tracking)</label>
            <div className="relative">
                <input type="password" defaultValue="sk-proj-9x..." className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white font-mono text-sm" />
                <Button variant="ghost" className="absolute right-2 top-2 py-1.5 px-3 text-xs">Reveal</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <Layout showNavbar={false}>
      <div className="flex flex-col min-h-screen">
        {/* Admin Header */}
        <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 lg:px-10 sticky top-0 z-40">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="size-8 bg-slate-900 dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-slate-900 shadow-sm">
              <span className="material-symbols-outlined">shield_person</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">NutriWell Admin</h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1 rounded-full uppercase tracking-wider">Super Admin</span>
            <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border border-slate-300 dark:border-slate-600 cursor-pointer">
              <img className="h-full w-full object-cover" alt="Admin" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"/>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar items={sidebarItems} />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50/50 dark:bg-background-dark/50">
            <div className="max-w-6xl mx-auto">
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'users' && renderUsers()}
              {activeTab === 'content' && renderContent()}
              {activeTab === 'settings' && renderSettings()}
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
