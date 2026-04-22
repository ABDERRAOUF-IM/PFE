import React, { useState } from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const sidebarItems = [
    { label: 'Dashboard', icon: 'dashboard', active: activeTab === 'dashboard', href: '#', onClick: () => setActiveTab('dashboard') },
    { label: 'AI Calorie Tracker', icon: 'photo_camera', active: false, href: '/ai-tracker' },
    { label: 'Consultations', icon: 'medical_services', active: false, href: '/consultation' },
    { label: 'Meal Plans', icon: 'restaurant_menu', active: activeTab === 'meal_plans', href: '#', onClick: () => setActiveTab('meal_plans') },
    { label: 'Settings', icon: 'settings', active: activeTab === 'settings', href: '#', onClick: () => setActiveTab('settings') },
  ];

  const renderDashboard = () => (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="animate-fade-in-up">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Welcome back, Amina! 👋</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Here's your health overview for today.</p>
        </div>
        <Button href="/ai-tracker" variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)] animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <span className="material-symbols-outlined text-[20px]">add</span> Log Meal
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Calories */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Calories</span>
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">1,450</span>
                    <span className="text-slate-500 font-medium">/ 2,200 kcal</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-4">
                    <div className="bg-primary h-full w-[65%] rounded-full"></div>
                </div>
            </div>
        </div>

        {/* Hydration */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Hydration</span>
                <span className="material-symbols-outlined text-blue-500">water_drop</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">1.5</span>
                    <span className="text-slate-500 font-medium">/ 2.5 L</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-4">
                    <div className="bg-blue-500 h-full w-[60%] rounded-full"></div>
                </div>
            </div>
        </div>

        {/* Weight Goal */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Goal Progress</span>
                <span className="material-symbols-outlined text-amber-500">monitor_weight</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">-4.5</span>
                    <span className="text-slate-500 font-medium">lbs</span>
                </div>
                <p className="text-sm font-bold text-primary mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_down</span> On track
                </p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Upcoming Consultations */}
        <div className="lg:col-span-2 flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Upcoming Appointments</h3>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 group hover:border-primary/50 transition-colors">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="size-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 flex-shrink-0">
                        <img className="w-full h-full object-cover" alt="Dr Sarah Jenkins" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"/>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                        <h4 className="font-black text-lg text-slate-900 dark:text-white">Dr. Sarah Jenkins</h4>
                        <p className="text-sm font-medium text-primary">Clinical Nutritionist</p>
                    </div>
                    <div className="text-center sm:text-right bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-700">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Tomorrow</p>
                        <p className="font-bold text-slate-900 dark:text-white">10:30 AM</p>
                    </div>
                    <div className="w-full sm:w-auto">
                        <Button variant="secondary" className="w-full py-3">Reschedule</Button>
                    </div>
                </div>
            </div>
        </div>

        {/* Today's Meals */}
        <div className="flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Today's Meals</h3>
                <a href="#" className="text-sm font-bold text-primary hover:text-primary-hover transition-colors" onClick={(e) => { e.preventDefault(); setActiveTab('meal_plans'); }}>View all</a>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 rounded-lg">
                            <span className="material-symbols-outlined text-[20px]">bakery_dining</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Breakfast</h4>
                            <p className="text-xs text-slate-500">Oatmeal & Berries</p>
                        </div>
                    </div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">320 kcal</span>
                </div>

                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 rounded-lg">
                            <span className="material-symbols-outlined text-[20px]">lunch_dining</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Lunch</h4>
                            <p className="text-xs text-slate-500">Grilled Salmon Salad</p>
                        </div>
                    </div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">482 kcal</span>
                </div>

                <a href="/ai-tracker" className="block p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                        <div className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-lg border border-dashed border-slate-300 dark:border-slate-600 group-hover:text-primary group-hover:border-primary/50 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">add</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-500 group-hover:text-primary transition-colors">Add Dinner</h4>
                    </div>
                </a>

            </div>
        </div>

      </div>
    </>
  );

  const renderMealPlans = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Your Meal Plans</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Personalized nutrition tailored to your goals.</p>
        </div>
        <Button variant="secondary" className="py-3 shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
          <span className="material-symbols-outlined text-[20px]">download</span> Download PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Today's Plan</h2>
              <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase">Target: 2,200 kcal</span>
            </div>
            
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6 group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-4 -mx-4 rounded-xl transition-colors">
                <div className="size-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200 dark:border-slate-700">
                  <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&q=80" className="w-full h-full object-cover" alt="Breakfast" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Breakfast</h3>
                    <span className="font-bold text-primary">450 kcal</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">Avocado Toast with Berries & Almonds</p>
                  <p className="text-xs text-slate-500">Macros: 15g Protein • 55g Carbs • 18g Fat</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-4 -mx-4 rounded-xl transition-colors">
                <div className="size-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200 dark:border-slate-700">
                  <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80" className="w-full h-full object-cover" alt="Lunch" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Lunch</h3>
                    <span className="font-bold text-primary">650 kcal</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">Grilled Chicken Quinoa Bowl</p>
                  <p className="text-xs text-slate-500">Macros: 45g Protein • 40g Carbs • 22g Fat</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-4 -mx-4 rounded-xl transition-colors">
                <div className="size-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:border-primary/50 transition-colors">
                  <span className="material-symbols-outlined text-3xl">restaurant</span>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-slate-500 group-hover:text-primary transition-colors">Dinner</h3>
                  </div>
                  <p className="text-slate-400 text-sm font-medium mb-3">Not logged yet</p>
                  <Button href="/ai-tracker" variant="outline" className="w-fit py-1.5 px-4 text-xs group-hover:border-primary group-hover:text-primary transition-colors">Log Dinner</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-4 tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">shopping_cart</span>
              Shopping List
            </h3>
            <div className="space-y-3">
              {['Fresh Spinach', 'Cherry Tomatoes', 'Almond Milk', 'Chicken Breast', 'Quinoa', 'Avocados'].map((item, i) => (
                <label key={i} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center group-hover:border-primary transition-colors">
                    <span className="material-symbols-outlined text-[14px] text-transparent group-hover:text-primary transition-colors">check</span>
                  </div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{item}</span>
                </label>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 py-2.5">View Full List</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Manage your account preferences and profile.</p>
        </div>
        <Button variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)]">
          Save Changes
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 max-w-3xl">
        <h2 className="text-xl font-bold mb-6 tracking-tight">Profile Information</h2>
        
        <div className="flex items-center gap-6 mb-8">
          <div className="h-24 w-24 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-primary/20">
            <img className="h-full w-full object-cover" alt="Avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"/>
          </div>
          <div>
            <Button variant="outline" className="py-2 mb-2 hover:bg-slate-50 dark:hover:bg-slate-800">Change Avatar</Button>
            <p className="text-xs text-slate-500">JPG, GIF or PNG. Max size of 800K</p>
          </div>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">First Name</label>
              <input type="text" defaultValue="Amina" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Last Name</label>
              <input type="text" defaultValue="Doe" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Email Address</label>
            <input type="email" defaultValue="amina.doe@example.com" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Dietary Preferences</label>
            <div className="relative">
              <select className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white appearance-none cursor-pointer">
                <option>No Restrictions</option>
                <option>Vegetarian</option>
                <option>Vegan</option>
                <option>Pescatarian</option>
                <option>Keto</option>
                <option>Paleo</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-400 pointer-events-none">expand_more</span>
            </div>
          </div>
          
          <hr className="border-slate-200 dark:border-slate-800 my-8" />
          
          <h2 className="text-xl font-bold mb-6 tracking-tight">Notifications</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="font-semibold text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Daily Meal Reminders</span>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6 shadow-sm"></span>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="font-semibold text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Consultation Alerts</span>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6 shadow-sm"></span>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="font-semibold text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Weekly Progress Reports</span>
              <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300 dark:bg-slate-700 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 shadow-sm"></span>
              </div>
            </label>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <Layout showNavbar={false}>
      <div className="flex flex-col min-h-screen">
        {/* Header - Custom for Dashboard */}
        <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(25,230,94,0.2)]">
              <span className="material-symbols-outlined">nutrition</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">NutriWell</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-slate-500 hover:text-primary transition-colors relative" aria-label="Notifications">
                <span className="material-symbols-outlined text-[24px]">notifications</span>
                <span className="absolute top-1.5 right-2 size-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-primary/20 cursor-pointer hover:border-primary transition-colors">
              <img className="h-full w-full object-cover" alt="Avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"/>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar items={sidebarItems} />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10">
            <div className="max-w-5xl mx-auto">
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'meal_plans' && renderMealPlans()}
              {activeTab === 'settings' && renderSettings()}
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
