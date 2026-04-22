import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <Layout showNavbar={false}>
      <div className="min-h-screen flex">
        <section className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-24 xl:px-32 relative z-10">
          <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => window.location.href = '/'}>
              <div className="p-2.5 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">nutrition</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight">NutriWell</h2>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Please enter your details to sign in to your account.</p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold leading-6">Email address</label>
                <div className="mt-2 relative">
                  <input required type="email" placeholder="name@company.com" className="block w-full rounded-xl border-0 py-3.5 pl-4 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  <span className="material-symbols-outlined absolute right-4 top-3.5 text-slate-900">mail</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold leading-6">Password</label>
                  <a href="#" className="text-sm font-semibold text-primary hover:text-primary-hover">Forgot password?</a>
                </div>
                <div className="mt-2 relative">
                  <input required type={showPassword ? "text" : "password"} placeholder="••••••••" className="block w-full rounded-xl border-0 py-3.5 pl-4 pr-12 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-3.5 text-slate-400 hover:text-primary">
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full py-3.5">
                {isLoading ? 'Signing in...' : 'Sign In Securely'}
              </Button>
            </form>

            <p className="mt-10 text-center text-sm text-slate-500">
              Not a member? <a href="/signup" className="font-bold text-primary hover:text-primary-hover">Create an account for free</a>
            </p>
          </div>
        </section>

        <aside className="relative hidden w-0 flex-1 lg:block overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop')" }}></div>
          <div className="absolute bottom-16 left-16 right-16 text-white">
            <blockquote className="text-3xl font-medium leading-snug">
              "NutriWell has completely transformed how I track my nutrition. The journey to wellness is finally simple."
            </blockquote>
          </div>
        </aside>
      </div>
    </Layout>
  );
}