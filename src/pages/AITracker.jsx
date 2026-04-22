import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';

export default function AITracker() {
  const sidebarItems = [
    { label: 'Dashboard', icon: 'dashboard', active: false },
    { label: 'AI Calorie Tracker', icon: 'photo_camera', active: true },
  ];

  return (
    <Layout showNavbar={false}>
      <div className="flex flex-col min-h-screen">
        {/* Header - Custom for Dashboard */}
        <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">nutrition</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">NutriWell</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-slate-200 overflow-hidden">
              <img className="h-full w-full object-cover" alt="Avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"/>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar items={sidebarItems} />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10">
            <div className="max-w-5xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-black tracking-tight">AI Calorie Tracker</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Snap, upload, and track. Get instant nutritional breakdown.</p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Left Column - Upload */}
                <div className="flex flex-col gap-6">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-center cursor-pointer min-h-[400px]">
                    <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                      <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Upload Meal Photo</h3>
                    <p className="text-slate-500 max-w-xs mb-8">Drag and drop your food photo here, or browse.</p>
                    <Button variant="primary" className="py-3 px-8">Select Image</Button>
                  </div>
                </div>

                {/* Right Column - Results */}
                <div className="flex flex-col gap-6">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold">AI Analysis Results</h3>
                      <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase">Calculated</span>
                    </div>
                    
                    <div className="text-center mb-10">
                      <span className="text-6xl font-black">482</span><span className="text-slate-500 font-medium ml-2">kcal</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-10">
                      <MacroCard label="Protein" value="32g" color="blue" percent={70} />
                      <MacroCard label="Carbs" value="45g" color="yellow" percent={55} />
                      <MacroCard label="Fats" value="18g" color="red" percent={40} />
                    </div>

                    <Button variant="primary" className="w-full py-4">Add to Daily Log</Button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}

const MacroCard = ({ label, value, color, percent }) => {
  const colorMap = {
    blue: 'bg-blue-400',
    yellow: 'bg-yellow-400',
    red: 'bg-red-400',
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl text-center">
      <p className="text-xs text-slate-500 uppercase font-bold mb-1">{label}</p>
      <p className="text-xl font-bold">{value}</p>
      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2">
        <div className={`${colorMap[color]} h-full`} style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
};