import React from 'react';
import { motion } from 'framer-motion';
import { Effect } from '../../types';
import { Heart } from 'lucide-react';

interface EffectCardProps {
  effect: Effect;
  onClick: (effect: Effect) => void;
}

const EffectCard: React.FC<EffectCardProps> = ({ effect, onClick }) => {
  const PreviewComponent = effect.component;

  return (
    <motion.div
      layoutId={`card-${effect.id}`}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      onClick={() => onClick(effect)}
      className="group relative flex flex-col bg-background-secondary border border-white/5 rounded-2xl overflow-hidden cursor-pointer hover:border-accent-purple/50 transition-colors duration-300 shadow-xl"
    >
      {/* Preview Area */}
      <div className="relative h-48 w-full overflow-hidden bg-background-tertiary">
        {/* Scale container to show 'mini' version of effect */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[150%] h-[150%] scale-75 origin-center flex items-center justify-center">
                <PreviewComponent />
            </div>
        </div>
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
            <span className="text-white font-medium bg-white/20 px-4 py-2 rounded-full border border-white/30 backdrop-blur-md">
                View Details
            </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-2">
            <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1 group-hover:text-accent-purple transition-colors">
                    {effect.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                    {effect.categories.slice(0, 2).map(cat => (
                        <span key={cat} className="text-[10px] uppercase tracking-wider text-text-tertiary border border-white/10 px-2 py-0.5 rounded-md">
                            {cat}
                        </span>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-1 text-text-tertiary text-xs">
                <Heart className="w-3 h-3 group-hover:text-accent-pink group-hover:fill-accent-pink transition-colors" />
                {effect.likes}
            </div>
        </div>
        <p className="text-text-secondary text-sm line-clamp-2 mt-2">
            {effect.description}
        </p>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-px bg-gradient-to-r from-accent-purple to-accent-cyan opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500 pointer-events-none -z-10 blur-xl" />
    </motion.div>
  );
};

export default EffectCard;