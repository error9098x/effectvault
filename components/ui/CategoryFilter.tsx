import React from 'react';
import { Category } from '../../types';
import { Grid, Type, Layers, MousePointer, Box, Square, Loader } from 'lucide-react';

interface CategoryFilterProps {
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

const categories: { id: Category; label: string; icon: React.FC<any> }[] = [
  { id: 'all', label: 'All', icon: Grid },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'background', label: 'Background', icon: Layers },
  { id: 'hover', label: 'Hover', icon: MousePointer },
  { id: 'card', label: 'Cards', icon: Box },
  { id: 'button', label: 'Buttons', icon: Square },
  { id: 'loader', label: 'Loaders', icon: Loader },
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeCategory, onSelect }) => {
  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 px-6 scrollbar-hide">
      <div className="flex gap-3 min-w-max mx-auto justify-start md:justify-center">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300
                ${isActive 
                  ? 'bg-gradient-primary text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] scale-105' 
                  : 'bg-background-secondary border border-white/5 text-text-secondary hover:bg-white/5 hover:text-white hover:border-white/10'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;