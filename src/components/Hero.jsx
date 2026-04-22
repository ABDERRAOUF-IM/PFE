import React from 'react';
import Button from './Button';

const Hero = ({ 
  badge = "Clinical Grade Nutrition", 
  title = "Personalized Nutrition, Tailored to Your Life.", 
  description = "Connect with expert nutritionists for custom dietary plans, AI meal tracking, and professional consultations.",
  primaryCta = "Get Started Today",
  secondaryCta = "See How it Works",
  imageUrl = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop"
}) => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8 animate-fade-in-up">
            <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              {badge}
            </div>
            <h1 className="text-5xl font-black leading-[1.15] tracking-tight text-slate-900 dark:text-white lg:text-[4rem]">
              {title.split('Tailored').map((part, i) => i === 1 ? (
                <React.Fragment key={i}><span className="text-primary relative inline-block">Tailored</span>{part}</React.Fragment>
              ) : part)}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-lg">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="px-8 py-4" href="/signup">
                {primaryCta}
              </Button>
              <Button variant="secondary" className="px-8 py-4">
                {secondaryCta}
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              className="h-[600px] w-full object-cover rounded-[2.5rem] shadow-2xl" 
              src={imageUrl} 
              alt="Hero Illustration" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
