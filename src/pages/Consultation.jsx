import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Consultation() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const timeSlots = ["09:00 AM - 09:45 AM", "10:30 AM - 11:15 AM", "01:00 PM - 01:45 PM"];

  // Generate calendar days
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const handleBook = () => {
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setIsBooked(true);
    }, 2000);
  };

  const renderCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const today = new Date();
    today.setHours(0,0,0,0);

    let days = [];
    // Empty slots for alignment
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`}></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      const isPast = dateObj < today;
      const isSelected = selectedDate && dateObj.toDateString() === selectedDate.toDateString();

      days.push(
        <button 
          key={i} 
          disabled={isPast}
          onClick={() => setSelectedDate(dateObj)}
          className={`aspect-square flex items-center justify-center rounded-xl transition-all font-medium 
            ${isPast ? 'text-slate-400 cursor-not-allowed bg-slate-50 dark:bg-slate-800/50 opacity-50' : 
            isSelected ? 'bg-primary text-background-dark font-bold shadow-[0_4px_14px_rgba(25,230,94,0.39)] transform scale-105' : 
            'hover:bg-primary/10 hover:text-primary text-slate-700 dark:text-slate-300'}`}
        >
          {i}
        </button>
      );
    }
    return days;
  };

  return (
    <Layout showNavbar={false}>
      <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-white/80 dark:bg-slate-900/80 sticky top-0 z-40">
        <h2 className="text-xl font-black text-primary cursor-pointer" onClick={() => window.location.href = '/'}>NutriWell</h2>
      </header>

      <main className="flex justify-center py-8 px-4 md:px-10">
        <div className="max-w-[1024px] w-full flex flex-col gap-8">
          
          {/* Doctor Info Card */}
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-6 items-center">
              <div className="size-24 rounded-full overflow-hidden border-4 border-primary/20">
                <img className="w-full h-full object-cover" alt="Dr Sarah Jenkins" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"/>
              </div>
              <div>
                <h1 className="text-2xl font-black mb-1">Dr. Sarah Jenkins</h1>
                <p className="text-primary font-semibold text-sm">Clinical Nutritionist</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-bold border border-primary/20">
              via Zoom Meeting
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-extrabold">Select a Date</h3>
                  <div className="flex items-center gap-2 bg-slate-50 dark:bg-background-dark rounded-lg p-1">
                    <button onClick={handlePrevMonth} className="p-1.5 hover:text-primary"><span className="material-symbols-outlined">chevron_left</span></button>
                    <span className="font-bold text-sm w-32 text-center">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                    <button onClick={handleNextMonth} className="p-1.5 hover:text-primary"><span className="material-symbols-outlined">chevron_right</span></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="text-center text-xs font-bold text-slate-400">{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {renderCalendarDays()}
                </div>
              </div>
            </div>

            {/* Time Slots & Booking */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 h-full flex flex-col">
                <h3 className="text-xl font-extrabold mb-2">Available Slots</h3>
                <p className="text-sm text-slate-500 mb-6 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">event</span>
                  {selectedDate ? `${selectedDate.toDateString()}` : "Please select a date"}
                </p>

                <div className="space-y-3 flex-1">
                  {timeSlots.map(time => (
                    <button 
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${selectedTime === time ? 'border-primary bg-primary/5 shadow-sm' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-background-dark hover:border-primary'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined ${selectedTime === time ? 'text-primary' : 'text-slate-400'}`}>schedule</span>
                        <span className={`font-semibold ${selectedTime === time ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-700 dark:text-slate-200'}`}>{time}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <Button 
                    disabled={!selectedDate || !selectedTime || isBooking} 
                    onClick={handleBook}
                    className={`w-full py-4 ${isBooked ? 'bg-slate-900 text-white shadow-none hover:bg-slate-900' : ''}`}
                    variant={(!selectedDate || !selectedTime) ? 'outline' : 'primary'}
                  >
                    {isBooking ? 'Processing...' : isBooked ? 'Booking Confirmed!' : 'Book Consultation'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}