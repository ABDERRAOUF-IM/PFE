import React, { useState } from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const renderCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const today = new Date();
    today.setHours(0,0,0,0);

    let days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`}></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      const isToday = dateObj.toDateString() === today.toDateString();
      const hasEvent = [12, 14, 15, 18, 22].includes(i); // Fake events

      days.push(
        <button 
          key={i} 
          className={`aspect-square flex flex-col items-center justify-center rounded-xl transition-all font-medium relative border border-transparent
            ${isToday ? 'bg-primary text-background-dark font-bold shadow-[0_4px_14px_rgba(25,230,94,0.39)] transform scale-105 z-10' : 
            'hover:border-primary/50 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50'}`}
        >
          {i}
          {hasEvent && !isToday && <span className="absolute bottom-2 size-1.5 bg-primary rounded-full"></span>}
          {hasEvent && isToday && <span className="absolute bottom-2 size-1.5 bg-background-dark rounded-full"></span>}
        </button>
      );
    }
    return days;
  };

  const sidebarItems = [
    { label: 'Dashboard', icon: 'dashboard', active: activeTab === 'dashboard', href: '#', onClick: () => setActiveTab('dashboard') },
    { label: 'My Patients', icon: 'group', active: activeTab === 'patients', href: '#', onClick: () => setActiveTab('patients') },
    { label: 'Schedule', icon: 'calendar_month', active: activeTab === 'schedule', href: '#', onClick: () => setActiveTab('schedule') },
    { label: 'Settings', icon: 'settings', active: activeTab === 'settings', href: '#', onClick: () => setActiveTab('settings') },
  ];

  const renderDashboard = () => (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="animate-fade-in-up">
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Welcome back, Dr. Jenkins! 👋</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Here's your schedule and patient overview for today.</p>
        </div>
        <Button onClick={() => setActiveTab('schedule')} variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)] animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <span className="material-symbols-outlined text-[20px]">add</span> Add Availability
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Appointments */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Today's Appts</span>
                <span className="material-symbols-outlined text-primary">event</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">4</span>
                    <span className="text-slate-500 font-medium">/ 6</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-4">
                    <div className="bg-primary h-full w-[66%] rounded-full"></div>
                </div>
            </div>
        </div>

        {/* Active Patients */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Patients</span>
                <span className="material-symbols-outlined text-blue-500">group</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">24</span>
                </div>
                <p className="text-sm font-bold text-blue-500 mt-3 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> +3 this month
                </p>
            </div>
        </div>

        {/* Earnings */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Weekly Earnings</span>
                <span className="material-symbols-outlined text-amber-500">payments</span>
            </div>
            <div>
                <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                    <span className="text-4xl font-black">$1,250</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-4">
                    <div className="bg-amber-500 h-full w-[80%] rounded-full"></div>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Next Appointment */}
        <div className="lg:col-span-2 flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Next Appointment</h3>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 group hover:border-primary/50 transition-colors">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="size-16 rounded-full overflow-hidden bg-slate-200 border border-slate-200 dark:border-slate-700 flex-shrink-0 flex items-center justify-center text-xl font-bold text-slate-500">
                        JD
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                        <h4 className="font-black text-lg text-slate-900 dark:text-white">John Doe</h4>
                        <p className="text-sm font-medium text-slate-500">Goal: Weight Loss • Follow-up</p>
                    </div>
                    <div className="text-center sm:text-right bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-700">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Today</p>
                        <p className="font-bold text-slate-900 dark:text-white">11:00 AM</p>
                    </div>
                    <div className="w-full sm:w-auto flex gap-2">
                        <Button variant="primary" className="w-full py-3 px-4">Join Call</Button>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-4">Later Today</h3>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="font-bold text-slate-900 dark:text-white w-16">01:00 PM</div>
                        <div className="h-10 w-1 bg-primary rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Amina Smith</h4>
                            <p className="text-xs text-slate-500">Initial Consultation</p>
                        </div>
                    </div>
                    <Button variant="ghost" className="text-sm">View Profile</Button>
                </div>
                <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="font-bold text-slate-900 dark:text-white w-16">03:30 PM</div>
                        <div className="h-10 w-1 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Michael Brown</h4>
                            <p className="text-xs text-slate-500">Diet Plan Review</p>
                        </div>
                    </div>
                    <Button variant="ghost" className="text-sm">View Profile</Button>
                </div>
            </div>
        </div>

        {/* Patient Activity */}
        <div className="flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activity</h3>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 rounded-lg mt-1">
                        <span className="material-symbols-outlined text-[20px]">monitor_weight</span>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">Sarah W. hit a milestone!</h4>
                        <p className="text-xs text-slate-500 mt-1">Reached 10lbs weight loss goal.</p>
                        <p className="text-xs font-bold text-slate-400 mt-2">2 hours ago</p>
                    </div>
                </div>

                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="p-2 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 rounded-lg mt-1">
                        <span className="material-symbols-outlined text-[20px]">restaurant</span>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">David L. logged a meal</h4>
                        <p className="text-xs text-slate-500 mt-1">Exceeded daily sodium limit by 20%.</p>
                        <p className="text-xs font-bold text-slate-400 mt-2">5 hours ago</p>
                    </div>
                </div>

                <Button variant="ghost" className="w-full py-4 rounded-none border-t border-slate-100 dark:border-slate-800 text-sm" onClick={() => setActiveTab('patients')}>View All Activity</Button>

            </div>
        </div>

      </div>
    </>
  );

  const renderSchedule = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Manage Schedule</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">View your upcoming consultations and set availability.</p>
        </div>
        <Button variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)]">
          <span className="material-symbols-outlined text-[20px] mr-2">add</span> Add Exception
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Select a Date</h3>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg p-1">
                <button onClick={handlePrevMonth} className="p-1.5 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 hover:text-primary">chevron_left</span>
                </button>
                <span className="font-bold text-sm w-32 text-center text-slate-900 dark:text-white">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </span>
                <button onClick={handleNextMonth} className="p-1.5 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 hover:text-primary">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                <div key={d} className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {renderCalendarDays()}
            </div>
          </div>
        </div>

        {/* Schedule Right Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 h-full flex flex-col">
            <h3 className="text-xl font-extrabold mb-2 text-slate-900 dark:text-white">Agenda</h3>
            <p className="text-sm text-slate-500 mb-6 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">event</span>
              {currentDate.toDateString()}
            </p>

            <div className="space-y-3 flex-1">
              {/* Fake Appointment 1 */}
              <div className="w-full flex flex-col p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">schedule</span>
                    <span className="font-bold text-slate-900 dark:text-white text-sm">11:00 AM - 11:45 AM</span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20">Upcoming</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-sm border border-slate-300 dark:border-slate-600">JD</div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-primary transition-colors">John Doe</h4>
                    <p className="text-xs text-slate-500">Weight Loss • Follow-up</p>
                  </div>
                </div>
              </div>

              {/* Fake Appointment 2 */}
              <div className="w-full flex flex-col p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">schedule</span>
                    <span className="font-bold text-slate-900 dark:text-white text-sm">01:00 PM - 01:45 PM</span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full border border-slate-300 dark:border-slate-600">Scheduled</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-sm border border-slate-300 dark:border-slate-600">AS</div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-primary transition-colors">Amina Smith</h4>
                    <p className="text-xs text-slate-500">Initial Consultation</p>
                  </div>
                </div>
              </div>

              {/* Available Block */}
              <div className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-transparent hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </div>
                  <span className="font-bold text-slate-500 group-hover:text-primary transition-colors text-sm">03:30 PM - Open Slot</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">My Patients</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Manage and review your active patients.</p>
        </div>
        <div className="relative">
          <input type="text" placeholder="Search patients..." className="block w-full md:w-64 rounded-xl border-0 py-2.5 pl-10 pr-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-500">
              <th className="p-4 font-semibold">Patient Name</th>
              <th className="p-4 font-semibold hidden md:table-cell">Goal</th>
              <th className="p-4 font-semibold hidden sm:table-cell">Status</th>
              <th className="p-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-sm border-2 border-primary/20">AS</div>
                  <span className="font-bold text-slate-900 dark:text-white">Amina Smith</span>
                </div>
              </td>
              <td className="p-4 hidden md:table-cell text-slate-600 dark:text-slate-400 text-sm">Weight Loss (-10 lbs)</td>
              <td className="p-4 hidden sm:table-cell">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-[14px]">trending_down</span> On Track
                </span>
              </td>
              <td className="p-4">
                <Button variant="outline" className="py-1.5 px-4 text-xs hover:bg-slate-50 dark:hover:bg-slate-800">Review Profile</Button>
              </td>
            </tr>
            <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-sm border-2 border-primary/20">JD</div>
                  <span className="font-bold text-slate-900 dark:text-white">John Doe</span>
                </div>
              </td>
              <td className="p-4 hidden md:table-cell text-slate-600 dark:text-slate-400 text-sm">Muscle Gain</td>
              <td className="p-4 hidden sm:table-cell">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Needs Attention
                </span>
              </td>
              <td className="p-4">
                <Button variant="outline" className="py-1.5 px-4 text-xs hover:bg-slate-50 dark:hover:bg-slate-800">Review Profile</Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">Manage your professional profile and preferences.</p>
        </div>
        <Button variant="primary" className="py-3 shadow-[0_4px_14px_rgba(25,230,94,0.39)]">
          Save Changes
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 max-w-3xl">
        <h2 className="text-xl font-bold mb-6 tracking-tight">Professional Profile</h2>
        
        <div className="flex items-center gap-6 mb-8">
          <div className="h-24 w-24 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-primary/20">
            <img className="h-full w-full object-cover" alt="Dr Sarah Jenkins" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"/>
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
              <input type="text" defaultValue="Sarah" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Last Name</label>
              <input type="text" defaultValue="Jenkins" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-semibold mb-2">Medical Specialty</label>
                <input type="text" defaultValue="Clinical Nutritionist" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2">License Number</label>
                <input type="text" defaultValue="MD-987654" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Email Address</label>
            <input type="email" defaultValue="dr.jenkins@nutriwell.com" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
          </div>
          
          <hr className="border-slate-200 dark:border-slate-800 my-8" />
          
          <h2 className="text-xl font-bold mb-6 tracking-tight">Consultation Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-semibold mb-2">Consultation Rate ($)</label>
                <input type="number" defaultValue="75.00" className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2">Session Duration</label>
                <div className="relative">
                    <select className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white appearance-none cursor-pointer">
                        <option>30 Minutes</option>
                        <option selected>45 Minutes</option>
                        <option>60 Minutes</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-400 pointer-events-none">expand_more</span>
                </div>
            </div>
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
              <img className="h-full w-full object-cover" alt="Dr Sarah Jenkins" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"/>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar items={sidebarItems} />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-10">
            <div className="max-w-5xl mx-auto">
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'patients' && renderPatients()}
              {activeTab === 'schedule' && renderSchedule()}
              {activeTab === 'settings' && renderSettings()}
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
