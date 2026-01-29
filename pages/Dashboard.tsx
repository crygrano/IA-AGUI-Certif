import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { COURSES, WEEKLY_ACTIVITY_DATA } from '../constants';
import { CheckCircle, Award, Clock } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { useUser } from '../components/Layout';

export default function Dashboard() {
  const { user } = useUser();
  const enrolledCourses = COURSES.filter(c => user.enrolledCourses.includes(c.id));

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Bonjour, {user.name} 👋</h2>
          <p className="text-slate-500 mt-1">
            Prêt à booster votre productivité aujourd'hui ?
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-4">
          <div className="text-center px-4">
            <div className="text-2xl font-bold text-brand-600">3</div>
            <div className="text-xs text-slate-500 uppercase font-semibold">Heures apprises</div>
          </div>
          <div className="w-px h-10 bg-slate-200"></div>
          <div className="text-center px-4">
            <div className="text-2xl font-bold text-green-600">1</div>
            <div className="text-xs text-slate-500 uppercase font-semibold">Certificat</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Stats */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Activité Hebdomadaire</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_ACTIVITY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="heures" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-lg font-bold text-slate-900">Vos Cours en Cours</h3>
               <button className="text-sm text-brand-600 font-medium hover:underline">Voir tout</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.length > 0 ? (
                enrolledCourses.map(course => (
                  <CourseCard key={course.id} course={course} isEnrolled={true} />
                ))
              ) : (
                <div className="col-span-2 p-8 text-center bg-slate-50 rounded-lg border border-slate-200 text-slate-500 italic">
                  Vous n'êtes inscrit à aucun cours pour le moment.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Award className="mr-2 text-yellow-500" />
              Vos Badges
            </h3>
            <div className="flex flex-wrap gap-3">
               <div className="flex flex-col items-center p-3 bg-slate-50 rounded-lg border border-slate-100 w-24">
                 <div className="text-2xl mb-1">🚀</div>
                 <div className="text-xs text-center font-medium text-slate-600">Pionnier IA</div>
               </div>
               <div className="flex flex-col items-center p-3 bg-slate-50 rounded-lg border border-slate-100 w-24 opacity-50 grayscale">
                 <div className="text-2xl mb-1">✍️</div>
                 <div className="text-xs text-center font-medium text-slate-600">Copywriter</div>
               </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-brand-900 to-brand-700 p-6 rounded-xl shadow-lg text-white">
            <h3 className="font-bold text-lg mb-2">Certification Pro</h3>
            <p className="text-brand-100 text-sm mb-4">
              Complétez le projet final pour obtenir votre certification officielle "Marketeur Augmenté".
            </p>
            <div className="w-full bg-brand-800 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full w-1/4"></div>
            </div>
            <p className="text-xs text-brand-200 text-right">25% complété</p>
          </div>
        </div>
      </div>
    </div>
  );
}