import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2, RotateCcw, Code2, ExternalLink } from 'lucide-react';
import { Effect } from '../../types';
import CodeBlock from './CodeBlock';

interface EffectModalProps {
  effect: Effect | null;
  onClose: () => void;
}

const EffectModal: React.FC<EffectModalProps> = ({ effect, onClose }) => {
  const [key, setKey] = useState(0); // To force re-render/restart animation
  const [isFullScreen, setIsFullScreen] = useState(false);

  if (!effect) return null;

  const PreviewComponent = effect.component;

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  const openInNewTab = () => {
    const url = `${window.location.pathname}?preview=${effect.id}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {effect && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Full Screen Preview Overlay */}
          <AnimatePresence>
            {isFullScreen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[60] bg-background-primary flex flex-col"
                >
                    <div className="absolute top-0 left-0 right-0 p-6 flex justify-end z-20 pointer-events-none">
                        <button
                            onClick={toggleFullScreen}
                            className="pointer-events-auto p-3 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-md transition-colors border border-white/10 group shadow-lg"
                        >
                            <Minimize2 className="w-6 h-6 group-hover:scale-90 transition-transform" />
                        </button>
                    </div>
                    <div key={`fullscreen-${key}`} className="w-full h-full">
                        <PreviewComponent />
                    </div>
                </motion.div>
            )}
          </AnimatePresence>

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full md:w-[600px] lg:w-[800px] bg-background-primary border-l border-white/10 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-background-primary/95 backdrop-blur z-10">
                <div>
                    <h2 className="text-2xl font-bold text-white">{effect.title}</h2>
                    <p className="text-text-secondary text-sm mt-1">{effect.description}</p>
                </div>
                <button 
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-white/10 text-text-secondary hover:text-white transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Live Preview Section */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-tertiary">Live Preview</h3>
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => setKey(k => k + 1)}
                                className="flex items-center gap-1.5 text-xs text-accent-cyan hover:text-accent-cyan/80 transition-colors"
                            >
                                <RotateCcw className="w-3 h-3" /> Restart
                            </button>
                        </div>
                    </div>
                    
                    {/* Inline Preview Container */}
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-background-secondary shadow-inner group">
                         <div className="absolute top-3 right-3 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                             <button
                                onClick={openInNewTab}
                                className="p-2 bg-black/50 hover:bg-black/70 text-white rounded-lg backdrop-blur-md transition-colors border border-white/10 shadow-md"
                                title="Open in New Tab"
                            >
                                <ExternalLink className="w-4 h-4" />
                            </button>
                        </div>
                        <div key={key} className="absolute inset-0">
                            <PreviewComponent />
                        </div>
                    </div>
                </div>

                {/* Code Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                        <Code2 className="w-4 h-4 text-accent-purple" />
                        <h3 className="text-sm font-semibold text-white">React Component</h3>
                    </div>

                    <div className="min-h-[200px]">
                         <CodeBlock code={effect.code} language="javascript" />
                    </div>
                </div>
                
                {/* Meta Info */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {effect.tags.map(tag => (
                        <span key={tag} className="text-xs px-2 py-1 bg-white/5 rounded text-text-tertiary">
                            #{tag}
                        </span>
                    ))}
                    <div className="ml-auto text-xs text-text-tertiary">
                        Added on {new Date(effect.dateAdded).toLocaleDateString()}
                    </div>
                </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EffectModal;