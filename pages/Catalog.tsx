import React from 'react';
import { COURSES } from '../constants';
import CourseCard from '../components/CourseCard';
import { Search, Filter } from 'lucide-react';
import { useUser } from '../components/Layout';

export default function Catalog() {
  const { user } = useUser();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Catalogue des Formations</h2>
           <p className="text-slate-500">Développez vos compétences IA étape par étape.</p>
        </div>
        
        <div className="flex gap-2">
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
             <input 
               type="text" 
               placeholder="Rechercher un cours..." 
               className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 w-full md:w-64"
             />
           </div>
           <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600">
             <Filter size={18} />
             <span className="hidden sm:inline">Filtres</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COURSES.map(course => (
          <CourseCard 
            key={course.id} 
            course={course} 
            isEnrolled={user.enrolledCourses.includes(course.id)} 
          />
        ))}
      </div>
    </div>
  );
}