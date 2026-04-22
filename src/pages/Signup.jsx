import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState('patient');

  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <Layout showNavbar={false}>
      <div className="min-h-screen flex">
        <section className="flex flex-1 flex-col justify-center px-6 py-10 lg:px-24 xl:px-32 relative z-10 overflow-y-auto">
          <div className="sm:mx-auto sm:w-full sm:max-w-md pt-8">
            <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => window.location.href = '/'}>
              <div className="p-2.5 bg-primary/20 rounded-xl text-primary">
                <span className="material-symbols-outlined text-3xl">nutrition</span>
              </div>
              <h2 className="text-2xl font-bold">NutriWell</h2>
            </div>
            <h1 className="text-4xl font-extrabold">Join us today</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Start your personalized journey to better health.</p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md pb-8">
            <form onSubmit={handleSignup} className="space-y-5">
              
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold mb-2">I am joining as a...</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="relative cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="patient" 
                      checked={role === 'patient'} 
                      onChange={() => setRole('patient')} 
                      className="peer sr-only" 
                    />
                    <div className={`rounded-xl border-2 p-3 text-center transition-all ${role === 'patient' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 dark:bg-surface-dark hover:border-primary/50'}`}>
                      <span className={`material-symbols-outlined block text-2xl mb-1 ${role === 'patient' ? 'text-primary' : 'text-slate-400'}`}>monitor_weight</span>
                      <span className="block text-sm font-bold">Patient</span>
                    </div>
                  </label>
                  <label className="relative cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="doctor" 
                      checked={role === 'doctor'} 
                      onChange={() => setRole('doctor')} 
                      className="peer sr-only" 
                    />
                    <div className={`rounded-xl border-2 p-3 text-center transition-all ${role === 'doctor' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 dark:bg-surface-dark hover:border-primary/50'}`}>
                      <span className={`material-symbols-outlined block text-2xl mb-1 ${role === 'doctor' ? 'text-primary' : 'text-slate-400'}`}>medical_services</span>
                      <span className="block text-sm font-bold">Doctor</span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold">Full Name</label>
                <input required type="text" placeholder="John Doe" className="mt-2 block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
              </div>

              {role === 'doctor' && (
                <>
                  <div className="animate-fade-in-up">
                    <label className="block text-sm font-semibold">Medical Specialty</label>
                    <input required type="text" placeholder="e.g. Clinical Nutritionist" className="mt-2 block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    <label className="block text-sm font-semibold">Medical License Number</label>
                    <input required type="text" placeholder="e.g. MD-123456" className="mt-2 block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <label className="block text-sm font-semibold">Clinic / Hospital Name</label>
                    <input required type="text" placeholder="e.g. NutriWell Health Center" className="mt-2 block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-semibold">Email address</label>
                <input required type="email" placeholder="name@company.com" className="mt-2 block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold">Password</label>
                <div className="mt-2 relative">
                  <input required type={showPassword ? "text" : "password"} placeholder="Create a strong password" className="block w-full rounded-xl border-0 py-3.5 pl-4 pr-12 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-3.5 text-slate-400 hover:text-primary">
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full py-3.5">
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>
            
            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account? <a href="/login" className="font-bold text-primary hover:text-primary-hover">Log in instead</a>
            </p>
          </div>
        </section>

        <aside className="relative hidden w-0 flex-1 lg:block overflow-hidden bg-slate-900">
           <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop')" }}></div>
        </aside>
      </div>
    </Layout>
  );
}
