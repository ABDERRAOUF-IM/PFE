import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Community() {
  const [activeTab, setActiveTab] = useState('forums');

  const discussions = [
    { title: "Best plant-based protein sources for muscle gain?", author: "FitnessFreak99", replies: 24, views: 342, tag: "Nutrition" },
    { title: "How to break a weight loss plateau after 3 months", author: "Sarah_Journey", replies: 41, views: 890, tag: "Weight Loss" },
    { title: "My review of the Pro Tracker AI accuracy", author: "TechEats", replies: 12, views: 156, tag: "App Feedback" },
    { title: "Keto diet vs. Intermittent Fasting: Personal experiences?", author: "KetoKing", replies: 89, views: 1205, tag: "Diets" },
  ];

  const courses = [
    { title: "Nutrition Fundamentals 101", instructor: "Dr. Sarah Jenkins", duration: "2h 15m", level: "Beginner", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400&auto=format&fit=crop" },
    { title: "Advanced Macro Tracking", instructor: "Michael Chen, RD", duration: "1h 45m", level: "Advanced", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=400&auto=format&fit=crop" },
    { title: "Eating for Hormonal Balance", instructor: "Dr. Emily Carter", duration: "3h 20m", level: "Intermediate", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop" },
    { title: "Healthy Cooking Masterclass", instructor: "David Rivera, RD", duration: "4h 00m", level: "All Levels", img: "https://images.unsplash.com/photo-1498837167922-41c53b4f0b51?q=80&w=400&auto=format&fit=crop" },
  ];

  return (
    <Layout>
      <main className="py-16 lg:py-24">
        
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16 text-center animate-fade-in-up">
          <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-6">
            <span className="material-symbols-outlined text-[18px]">forum</span> NutriWell Hub
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl mb-6">
            Learn. Share. <span className="text-primary relative inline-block">Grow.</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Join thousands of health enthusiasts. Take expert-led courses, join community discussions, and find the support you need to reach your goals.
          </p>
        </section>

        {/* Tab Navigation */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-px">
            <button 
              onClick={() => setActiveTab('forums')}
              className={`px-8 py-4 font-bold text-lg border-b-4 transition-colors ${activeTab === 'forums' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
            >
              Community Forums
            </button>
            <button 
              onClick={() => setActiveTab('education')}
              className={`px-8 py-4 font-bold text-lg border-b-4 transition-colors ${activeTab === 'education' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
            >
              Education & Courses
            </button>
          </div>
        </section>

        {/* Content Area */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
          
          {/* Forums Tab */}
          {activeTab === 'forums' && (
            <div className="animate-fade-in-up grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recent Discussions</h2>
                  <Button variant="primary" className="py-2 px-4 shadow-[0_4px_14px_rgba(25,230,94,0.39)] text-sm">
                    New Post
                  </Button>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {discussions.map((topic, i) => (
                    <div key={i} className="p-6 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group last:border-0">
                      <div className="flex items-start gap-4">
                        <div className="hidden sm:flex size-12 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors flex-shrink-0">
                          <span className="material-symbols-outlined">forum</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase tracking-wider">{topic.tag}</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{topic.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">person</span> {topic.author}</span>
                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat</span> {topic.replies} replies</span>
                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">visibility</span> {topic.views} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-4">
                  <Button variant="outline" className="py-3 px-8">Load More Topics</Button>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold mb-4 tracking-tight flex items-center gap-2 text-slate-900 dark:text-white">
                    <span className="material-symbols-outlined text-primary">local_fire_department</span>
                    Trending Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Weight Loss', 'Macros', 'Vegan', 'Supplements', 'Recipes', 'Intermittent Fasting', 'Mental Health'].map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary cursor-pointer transition-colors">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-primary p-8 rounded-2xl shadow-lg relative overflow-hidden text-background-dark">
                  <div className="absolute -right-4 -top-4 size-24 bg-white/20 rounded-full blur-xl pointer-events-none"></div>
                  <h3 className="text-xl font-black mb-2">Join a Challenge!</h3>
                  <p className="text-primary-900 font-medium mb-6 text-sm">Participate in the 30-Day Sugar Free challenge starting next week.</p>
                  <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-md">
                    Sign Up Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Education Tab */}
          {activeTab === 'education' && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Masterclasses</h2>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">Deep dive into health topics with our certified experts.</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 relative">
                  <input type="text" placeholder="Search courses..." className="w-64 rounded-xl border-0 py-2.5 pl-10 pr-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none text-slate-900 dark:text-white" />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {courses.map((course, i) => (
                  <div key={i} className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors flex flex-col cursor-pointer" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="aspect-[4/3] w-full relative overflow-hidden">
                      <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                      <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">schedule</span> {course.duration}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{course.level}</span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                      <p className="text-sm font-medium text-slate-500 flex items-center gap-1 mt-auto pt-4">
                        <span className="material-symbols-outlined text-[16px]">school</span> {course.instructor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200 dark:border-slate-800 text-center">
                <span className="material-symbols-outlined text-5xl text-slate-400 mb-4 block">workspace_premium</span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Earn Certificates</h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-8">
                  Complete learning paths, pass the quizzes, and earn official NutriWell certificates to showcase your knowledge.
                </p>
                <Button variant="outline" className="py-3 px-8">View Learning Paths</Button>
              </div>
            </div>
          )}
        </section>

      </main>
    </Layout>
  );
}