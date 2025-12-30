import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Plus, Sparkles } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-[80vh] max-h-[800px] min-h-[500px] flex items-center justify-center overflow-hidden bg-[#050505]">
      
      {/* 1. Animated Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0),#050505)] z-10 pointer-events-none" />
        <motion.div 
            className="absolute inset-0"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
            }}
            animate={{
                backgroundPosition: ['0px 0px', '50px 50px']
            }}
            transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
            }}
        />
      </div>

      {/* 2. Vibrant Moving Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
            animate={{ 
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-purple/30 rounded-full blur-[100px] mix-blend-screen" 
        />
        <motion.div 
            animate={{ 
                x: [0, -100, 0],
                y: [0, 50, 0],
                scale: [1.2, 1, 1.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-accent-cyan/20 rounded-full blur-[120px] mix-blend-screen" 
        />
        <motion.div 
            animate={{ 
                x: [-50, 50, -50],
                y: [-20, 20, -20],
                opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-accent-pink/20 rounded-full blur-[90px] mix-blend-screen" 
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-8">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium tracking-wider text-accent-cyan uppercase bg-accent-cyan/10 rounded-full border border-accent-cyan/20 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse shadow-[0_0_10px_#06b6d4]"/>
                Library v1.0
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
                    Effect
                </span>
                <span className="bg-clip-text text-transparent bg-gradient-primary ml-2 md:ml-4 relative inline-block">
                    Vault
                    <motion.div 
                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute -top-4 -right-8 md:-top-6 md:-right-10 text-accent-purple opacity-80"
                    >
                        <Sparkles className="w-8 h-8 md:w-12 md:h-12" />
                    </motion.div>
                </span>
            </h1>
        </motion.div>

        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
            A curated collection of <span className="text-white font-medium shadow-[0_2px_0_rgba(255,255,255,0.2)]">copy-paste</span> UI effects, CSS animations, and interaction patterns for your next project.
        </motion.p>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
            <button className="group px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Browse Effects 
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <button className="px-8 py-3.5 bg-white/5 text-white border border-white/10 font-semibold rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-2 backdrop-blur-md group">
                Contribute 
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            </button>
        </motion.div>
      </div>
      
      {/* Scroll Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background-primary via-background-primary/60 to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default HeroSection;