import React from 'react';
import { Course, CourseLevel, CourseType } from '../types';
import { Clock, Tag, User, Lock, ArrowRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  isEnrolled: boolean;
}

export default function CourseCard({ course, isEnrolled }: CourseCardProps) {
  const isLocked = !isEnrolled && course.type === CourseType.PAID;

  return (
    <Link to={`/course/${course.id}`} className="block h-full">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full cursor-pointer group">
        <div className="relative h-48 bg-slate-200">
          <img 
            src={course.thumbnail} 
            alt={course.title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Overlay when hovering */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          
          <div className="absolute top-3 right-3 flex space-x-2">
             {course.type === CourseType.FREE ? (
               <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                 Gratuit
               </span>
             ) : (
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                7 500 F
              </span>
             )}
          </div>
          <div className="absolute bottom-3 left-3">
               <span className={`text-xs font-bold px-2 py-1 rounded-full shadow-sm ${
                  course.level === CourseLevel.BEGINNER ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
               }`}>
                 {course.level}
               </span>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors" title={course.title}>
            {course.title}
          </h3>
          <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-1">
            {course.description}
          </p>

          <div className="flex items-center text-xs text-slate-400 mb-4 space-x-4">
            <div className="flex items-center">
              <Clock size={14} className="mr-1" />
              {course.duration}
            </div>
            <div className="flex items-center">
              <User size={14} className="mr-1" />
              {course.instructor}
            </div>
          </div>

          <div className="mt-auto">
            {isLocked ? (
              <div className="w-full py-2.5 px-4 rounded-lg bg-slate-100 text-slate-600 font-medium text-sm flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                <Lock size={16} className="mr-2" />
                Voir le programme
              </div>
            ) : (
              <div className="w-full py-2.5 px-4 rounded-lg bg-brand-50 text-brand-700 font-medium text-sm flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                {isEnrolled ? 'Continuer' : 'Commencer'}
                <ArrowRight size={16} className="ml-2" />
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}