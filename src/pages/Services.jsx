import React from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Services() {
  return (
    <Layout>
      <main className="py-16 lg:py-24">
        
        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6">
                <span className="material-symbols-outlined text-[18px]">info</span> About Us
              </div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-6">
                Transforming health through personalized nutrition.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                At NutriWell, we believe that there is no one-size-fits-all approach to health. Our mission is to empower individuals to take control of their wellbeing through data-driven insights and expert guidance.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                By combining advanced AI tracking technology with the deep expertise of clinical nutritionists, we create sustainable, personalized pathways to better health.
              </p>
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="text-4xl font-black text-slate-900 dark:text-white mb-1">10k+</span>
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Users</span>
                </div>
                <div className="w-px bg-slate-200 dark:bg-slate-800 mx-4"></div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black text-slate-900 dark:text-white mb-1">50+</span>
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Experts</span>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="aspect-square md:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Healthy Lifestyle" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                  <p className="text-white font-bold text-xl">Real food. Real results.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-slate-50 dark:bg-slate-900/50 py-24 mb-32 border-y border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
              <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-4">
                Everything you need to succeed.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                A comprehensive suite of tools and services designed to make healthy living effortless.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: 'restaurant_menu', title: 'Dietary Planning', desc: 'Bespoke meal plans crafted by professionals to match your metabolic needs and taste preferences.' },
                { icon: 'photo_camera', title: 'AI Food Logging', desc: 'Instantly log meals and track macros by simply snapping a photo of your plate.' },
                { icon: 'video_camera_front', title: 'Telehealth Sessions', desc: 'Secure, high-quality video consultations with your dedicated nutritionist from anywhere.' },
                { icon: 'monitoring', title: 'Progress Analytics', desc: 'Detailed charts and insights to track your weight, body fat, and metabolic health over time.' },
                { icon: 'shopping_cart', title: 'Smart Grocery Lists', desc: 'Automatically generated shopping lists based on your weekly meal plans.' },
                { icon: 'forum', title: 'Direct Messaging', desc: '24/7 access to chat with your healthcare provider for quick questions and support.' },
              ].map((service, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${(i % 3 + 1) * 100}ms` }}>
                  <div className="size-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experts Section */}
        <section id="experts" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 animate-fade-in-up">
            <div className="max-w-2xl">
              <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6">
                <span className="material-symbols-outlined text-[18px]">verified</span> Board Certified
              </div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-4">
                Meet our top specialists.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Work with world-class clinical nutritionists, dietitians, and medical professionals.
              </p>
            </div>
            <Button variant="outline" className="py-3 px-6 hidden md:flex" href="/consultation">
              Book Consultation
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Dr. Sarah Jenkins', role: 'Clinical Nutritionist', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop' },
              { name: 'Michael Chen, RD', role: 'Sports Dietitian', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop' },
              { name: 'Dr. Emily Carter', role: 'Endocrinologist', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop' },
              { name: 'David Rivera, RD', role: 'Holistic Nutritionist', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop' },
            ].map((expert, i) => (
              <div key={i} className="group animate-fade-in-up" style={{ animationDelay: `${(i + 1) * 100}ms` }}>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 relative">
                  <img src={expert.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={expert.name} />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{expert.name}</h3>
                <p className="text-sm font-medium text-primary mb-3">{expert.role}</p>
                <div className="flex items-center gap-1 text-slate-400">
                  <span className="material-symbols-outlined text-[16px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">5.0</span>
                  <span className="text-xs">(120+ reviews)</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-8 py-4 md:hidden" href="/consultation">
            Book Consultation
          </Button>
        </section>

      </main>
    </Layout>
  );
}