import React from 'react';
import { COURSES } from '../constants';
import { BookOpen, Users, Star, PlusCircle, BarChart2 } from 'lucide-react';

export default function InstructorDashboard() {
  const myCourses = COURSES; // In a real app, filter by instructor ID

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Espace Formateur</h2>
          <p className="text-slate-500">Gérez vos formations et suivez la progression des apprenants.</p>
        </div>
        <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-brand-700 transition-colors shadow-sm">
          <PlusCircle size={18} className="mr-2" />
          Nouveau Cours
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase mb-1">Étudiants Actifs</div>
          <div className="flex items-end justify-between">
            <div className="text-3xl font-bold text-slate-900">1,248</div>
            <div className="text-green-500 text-sm font-medium flex items-center">+12% <BarChart2 size={14} className="ml-1"/></div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase mb-1">Revenus (Mois)</div>
          <div className="flex items-end justify-between">
            <div className="text-3xl font-bold text-slate-900">850k F</div>
            <div className="text-green-500 text-sm font-medium flex items-center">+5%</div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase mb-1">Note Moyenne</div>
          <div className="flex items-end justify-between">
            <div className="text-3xl font-bold text-slate-900">4.8</div>
            <div className="text-yellow-500 text-sm font-medium flex items-center"><Star size={14} className="ml-1 fill-yellow-500"/></div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase mb-1">Cours Publiés</div>
          <div className="text-3xl font-bold text-slate-900">{myCourses.length}</div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Vos Cours</h3>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Titre du cours</th>
                <th className="px-6 py-4">Inscrits</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4">Prix</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myCourses.map(course => (
                <tr key={course.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center">
                    <img src={course.thumbnail} className="w-10 h-6 object-cover rounded mr-3" alt="" />
                    {course.title}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center">
                      <Users size={14} className="mr-1 text-slate-400" />
                      {Math.floor(Math.random() * 500) + 50}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">
                      Publié
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {course.price === 0 ? 'Gratuit' : `${course.price} F`}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-600 font-medium hover:underline">Gérer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}