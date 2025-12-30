import React, { useState, useEffect } from 'react';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/ui/HeroSection';
import CategoryFilter from './components/ui/CategoryFilter';
import EffectCard from './components/ui/EffectCard';
import EffectModal from './components/ui/EffectModal';
import { EFFECTS } from './lib/data';
import { Effect, Category } from './types';
import { motion } from 'framer-motion';

function App() {
  // ---------------- PREVIEW MODE HANDLER ----------------
  // If ?preview=ID is present, render ONLY that component
  const searchParams = new URLSearchParams(window.location.search);
  const previewId = searchParams.get('preview');

  if (previewId) {
    const effect = EFFECTS.find(e => e.id === previewId);
    
    if (!effect) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center font-sans">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">404</h1>
            <p className="text-gray-400">Effect "{previewId}" not found.</p>
            <a href="/" className="mt-4 inline-block text-accent-cyan hover:underline">Return Home</a>
          </div>
        </div>
      );
    }

    const PreviewComponent = effect.component;
    return (
      <div className="w-screen h-screen overflow-hidden bg-black">
        <PreviewComponent />
      </div>
    );
  }
  // ------------------------------------------------------

  const [selectedEffect, setSelectedEffect] = useState<Effect | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredEffects, setFilteredEffects] = useState<Effect[]>(EFFECTS);

  // Filter Logic
  useEffect(() => {
    let result = EFFECTS;

    // Category Filter
    if (activeCategory !== 'all') {
      result = result.filter(effect => effect.categories.includes(activeCategory));
    }

    // Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(effect => 
        effect.title.toLowerCase().includes(q) || 
        effect.description.toLowerCase().includes(q) ||
        effect.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    setFilteredEffects(result);
  }, [activeCategory, searchQuery]);

  // Handle Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEffect(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background-primary text-text-primary selection:bg-accent-purple/30 font-sans">
      <Navbar 
        onSearch={setSearchQuery} 
        onToggleFilter={() => {
            const el = document.getElementById('filters');
            el?.scrollIntoView({ behavior: 'smooth' });
        }} 
      />
      
      <main className="pb-20">
        <HeroSection />
        
        <div id="filters" className="sticky top-[72px] z-40 bg-background-primary/80 backdrop-blur-xl border-b border-white/5">
          <CategoryFilter 
            activeCategory={activeCategory} 
            onSelect={setActiveCategory} 
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                    {activeCategory === 'all' ? 'All Effects' : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Effects`}
                    <span className="ml-3 text-sm font-normal text-text-tertiary">
                        {filteredEffects.length} results
                    </span>
                </h2>
            </div>

            {filteredEffects.length > 0 ? (
                <motion.div 
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                    {filteredEffects.map((effect) => (
                        <EffectCard 
                            key={effect.id} 
                            effect={effect} 
                            onClick={setSelectedEffect} 
                        />
                    ))}
                </motion.div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <span className="text-2xl">🔍</span>
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No effects found</h3>
                    <p className="text-text-secondary">Try adjusting your search or category filter.</p>
                </div>
            )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-text-tertiary text-sm">
                © 2024 EffectVault. Built for designers & developers.
            </div>
            <div className="flex gap-6 text-sm text-text-secondary">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
                <a href="#" className="hover:text-white transition-colors">Dribbble</a>
            </div>
        </div>
      </footer>

      {/* Detail Modal/Panel */}
      <EffectModal 
        effect={selectedEffect} 
        onClose={() => setSelectedEffect(null)} 
      />
    </div>
  );
}

export default App;