import React, { useState, useEffect } from 'react';
import { Search, Command, Filter, Github, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onSearch: (query: string) => void;
  onToggleFilter: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onToggleFilter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${
        scrolled ? 'bg-background-primary/80 backdrop-blur-xl py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="relative">
            <Hexagon className="w-8 h-8 text-accent-purple group-hover:text-accent-cyan transition-colors duration-300" />
            <div className="absolute inset-0 bg-accent-purple/40 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            EffectVault
          </span>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-4">
          <div 
            className={`relative flex items-center bg-background-secondary border border-white/10 rounded-full px-4 py-2 transition-all duration-300 ${
              searchFocused ? 'w-64 border-accent-purple/50 ring-2 ring-accent-purple/20' : 'w-48'
            }`}
          >
            <Search className="w-4 h-4 text-text-tertiary mr-2" />
            <input 
              type="text" 
              placeholder="Search effects..." 
              className="bg-transparent border-none outline-none text-sm text-text-primary w-full placeholder:text-text-tertiary"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => onSearch(e.target.value)}
            />
            <div className="hidden md:flex items-center gap-1 ml-2">
              <span className="text-[10px] text-text-tertiary border border-white/10 rounded px-1.5 py-0.5 font-mono">⌘K</span>
            </div>
          </div>

          <button 
            onClick={onToggleFilter}
            className="p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-full transition-colors md:hidden"
          >
            <Filter className="w-5 h-5" />
          </button>

          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-full transition-colors hidden md:block"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;