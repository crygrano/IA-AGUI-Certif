import React, { useState } from 'react';
import { AI_TOOLS, CATEGORY_ICONS } from '../constants';
import { ExternalLink, Star } from 'lucide-react';

export default function ToolsLibrary() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(AI_TOOLS.map(t => t.category)))];

  const filteredTools = activeCategory === 'All' 
    ? AI_TOOLS 
    : AI_TOOLS.filter(t => t.category === activeCategory);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">La Boîte à Outils du Marketeur</h2>
        <p className="text-slate-500 mt-1">Sélection rigoureuse des meilleurs outils pour chaque tâche.</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat 
                ? 'bg-brand-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'All' ? 'Tous' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map(tool => {
          const Icon = CATEGORY_ICONS[tool.category] || Star;
          return (
            <div key={tool.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-brand-50 text-brand-600 rounded-lg">
                  <Icon size={24} />
                </div>
                <div className="flex items-center bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-xs font-bold">
                  <Star size={12} className="mr-1 fill-yellow-500 text-yellow-500" />
                  {tool.rating}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-1">{tool.name}</h3>
              <p className="text-xs text-slate-400 uppercase font-semibold mb-3">{tool.category}</p>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {tool.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {tool.tags.map(tag => (
                  <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-sm font-medium text-slate-900">{tool.priceModel}</span>
                <a href="#" className="flex items-center text-sm text-brand-600 hover:text-brand-800 font-medium">
                  Visiter <ExternalLink size={14} className="ml-1" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}