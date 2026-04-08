import React from 'react';
import { Link } from 'react-router-dom';
import { Category, Section, SiteSettings } from '../types';

const CategoryItem: React.FC<{ category: Category }> = ({ category }) => (
  <Link to={`/category/${category.id}`} className="flex flex-col items-center gap-2 group">
    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center p-3 group-hover:shadow-md transition-all">
      <img src={category.icon} alt={category.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
    </div>
    <span className="text-xs font-bold text-slate-700 group-hover:text-indigo-600 transition-colors text-center">{category.name}</span>
  </Link>
);

export const Home = ({ sections, categories, settings }: { sections: Section[]; categories: Record<string, Category>; settings: SiteSettings }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-32">
      {sections.map((section, idx) => (
        <div key={idx} className="section-container">
          <div className="section-title">{section.title}</div>
          <div className="grid grid-cols-3 gap-y-8 gap-x-4">
            {section.categories.map(catId => (
              categories[catId] && <CategoryItem key={catId} category={categories[catId]} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
