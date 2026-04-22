import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Nutrition', 'Recipes', 'Wellness', 'Science'];

  const posts = [
    {
      title: 'The Science Behind Intuitive Eating',
      category: 'Science',
      date: 'Oct 12, 2023',
      readTime: '6 min read',
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Discover how tuning into your body\'s natural hunger signals can transform your relationship with food and improve metabolic health.',
      author: { name: 'Dr. Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop' }
    },
    {
      title: '5 High-Protein Plant-Based Breakfasts',
      category: 'Recipes',
      date: 'Oct 08, 2023',
      readTime: '4 min read',
      img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Start your day right with these delicious, quick, and nutrient-dense vegan breakfast options that pack over 20g of protein.',
      author: { name: 'David Rivera, RD', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    },
    {
      title: 'Understanding Macros: A Beginner\'s Guide',
      category: 'Nutrition',
      date: 'Oct 03, 2023',
      readTime: '8 min read',
      img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Everything you need to know about proteins, carbohydrates, and fats, and how to balance them for your specific fitness goals.',
      author: { name: 'Michael Chen, RD', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop' }
    },
    {
      title: 'Sleep and Metabolism: The Hidden Connection',
      category: 'Wellness',
      date: 'Sep 28, 2023',
      readTime: '5 min read',
      img: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=800&auto=format&fit=crop',
      excerpt: 'How your sleep hygiene directly impacts your insulin sensitivity, hunger hormones, and ability to lose weight.',
      author: { name: 'Dr. Emily Carter', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop' }
    },
    {
      title: 'Debunking Common Diet Myths',
      category: 'Science',
      date: 'Sep 22, 2023',
      readTime: '7 min read',
      img: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=800&auto=format&fit=crop',
      excerpt: 'From "carbs make you fat" to "eating at night is bad," we break down the latest research on pervasive nutrition myths.',
      author: { name: 'Dr. Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop' }
    },
    {
      title: 'Meal Prep Like a Pro: Sunday Strategies',
      category: 'Nutrition',
      date: 'Sep 15, 2023',
      readTime: '4 min read',
      img: 'https://images.unsplash.com/photo-1498837167922-41c53b4f0b51?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Save time, money, and stay on track with these highly effective weekend meal prepping techniques.',
      author: { name: 'David Rivera, RD', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    }
  ];

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  return (
    <Layout>
      <main className="py-16 lg:py-24">
        
        {/* Blog Header & Featured Post */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl mb-6">
              NutriWell <span className="text-primary relative inline-block">Journal</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              The latest insights on nutrition, health science, and sustainable wellness from our board-certified experts.
            </p>
          </div>

          {/* Featured Post */}
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group cursor-pointer animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="aspect-[16/9] lg:aspect-[21/9] w-full">
              <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Featured post" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary text-background-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Featured</span>
                <span className="text-slate-300 font-medium text-sm">Oct 15, 2023 • 10 min read</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-black text-white mb-4 max-w-4xl leading-tight group-hover:text-primary transition-colors">
                The future of personalized nutrition: How AI is changing the way we eat.
              </h2>
              <div className="flex items-center gap-3 mt-4">
                <div className="size-10 rounded-full overflow-hidden border-2 border-white/20">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Author" />
                </div>
                <span className="text-white font-bold">Dr. Sarah Jenkins</span>
              </div>
            </div>
          </div>
        </section>

        {/* Feed Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Latest Articles</h2>
            
            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeCategory === category 
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <article key={i} className="flex flex-col group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${(i % 3) * 100}ms` }}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
                  <img src={post.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-slate-200/50 dark:border-slate-700/50">
                    <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">{post.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-3">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full overflow-hidden bg-slate-200">
                      <img src={post.author.avatar} className="w-full h-full object-cover" alt={post.author.name} />
                    </div>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{post.author.name}</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors transform group-hover:translate-x-1">arrow_forward</span>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-16 text-center">
            <Button variant="outline" className="py-3 px-8">Load More Articles</Button>
          </div>
        </section>

        {/* Newsletter */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-background-dark rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-xl animate-fade-in-up">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 size-96 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h2 className="text-3xl font-black sm:text-4xl mb-4">Never miss an update.</h2>
                <p className="text-primary-900 font-medium text-lg mb-8 max-w-md opacity-90">
                  Get the latest evidence-based nutrition tips, healthy recipes, and expert advice delivered straight to your inbox.
                </p>
              </div>
              <div className="bg-white/10 p-2 rounded-2xl backdrop-blur-sm border border-white/20">
                <form className="flex flex-col sm:flex-row gap-2">
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    required
                    className="flex-1 bg-white rounded-xl border-0 py-4 px-5 text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-slate-900 outline-none"
                  />
                  <button type="submit" className="bg-slate-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
                    Subscribe
                  </button>
                </form>
                <p className="text-xs text-background-dark/70 font-medium mt-3 px-3">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}
