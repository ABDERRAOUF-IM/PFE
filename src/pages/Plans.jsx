import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Plans() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <Layout>
      <main className="py-16 lg:py-24">
        {/* Services Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6">
              <span className="material-symbols-outlined text-[18px]">medical_services</span> Our Services
            </div>
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-4">
              Comprehensive nutrition care.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Expert guidance combined with AI-powered tools to help you achieve your health goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="size-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Custom Meal Plans</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Personalized dietary strategies tailored to your body type, goals, and lifestyle preferences.</p>
              <a href="#" className="font-bold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                Learn more <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="size-14 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">photo_camera</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">AI Food Tracking</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Snap a photo of your meal and let our AI instantly calculate calories and macronutrients.</p>
              <a href="#" className="font-bold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                Learn more <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="size-14 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">video_camera_front</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">1-on-1 Consultations</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Connect with certified clinical nutritionists via secure video calls for expert advice.</p>
              <a href="#" className="font-bold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                Learn more <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-4">
              Simple, transparent pricing.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Choose the plan that best fits your wellness journey. No hidden fees.
            </p>
            
            <div className="flex items-center justify-center gap-3">
              <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Monthly</span>
              <button 
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative inline-flex h-7 w-14 items-center rounded-full bg-slate-200 dark:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark"
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform ${billingCycle === 'annual' ? 'translate-x-8 bg-primary dark:bg-primary' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-bold flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                Annually <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Basic</h3>
                <p className="text-slate-500 text-sm">For individuals starting out.</p>
              </div>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-slate-900 dark:text-white">{billingCycle === 'monthly' ? '$0' : '$0'}</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm">Basic Calorie Tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm">Community Support</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400 dark:text-slate-600">
                  <span className="material-symbols-outlined text-[20px]">cancel</span>
                  <span className="text-sm">AI Food Recognition</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400 dark:text-slate-600">
                  <span className="material-symbols-outlined text-[20px]">cancel</span>
                  <span className="text-sm">1-on-1 Consultations</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full py-3.5" href="/signup">Get Started</Button>
            </div>

            {/* Pro Plan */}
            <div className="bg-slate-900 dark:bg-surface-dark p-8 rounded-3xl shadow-xl border-2 border-primary relative flex flex-col animate-fade-in-up transform md:-translate-y-4" style={{ animationDelay: '200ms' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background-dark text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-[0_4px_14px_rgba(25,230,94,0.39)]">
                Most Popular
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Pro Tracker</h3>
                <p className="text-slate-400 text-sm">For dedicated health goals.</p>
              </div>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">{billingCycle === 'monthly' ? '$19' : '$15'}</span>
                <span className="text-slate-400 font-medium">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3 text-slate-300">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-sm">Everything in Basic</span>
                </li>
                <li className="flex items-start gap-3 text-white font-medium">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-sm">AI Food Recognition</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-sm">Advanced Macro Analytics</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-sm">Priority Support</span>
                </li>
              </ul>
              <Button variant="primary" className="w-full py-3.5" href="/signup">Upgrade to Pro</Button>
            </div>

            {/* Premium Plan */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Premium</h3>
                <p className="text-slate-500 text-sm">Full access + expert guidance.</p>
              </div>
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-slate-900 dark:text-white">{billingCycle === 'monthly' ? '$99' : '$79'}</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm">Everything in Pro</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-900 dark:text-white font-bold text-sm">2 Consultations / month</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm">Custom Meal Plan PDFs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm">Direct messaging with Doctors</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full py-3.5" href="/signup">Get Premium</Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
