import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { User, UserRole } from '../types';
import { Users, UserPlus, Trash2, Edit, Shield, Search } from 'lucide-react';

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'student' as UserRole, company: '' });

  const handleAddUser = () => {
    const u: User = {
      id: `u${users.length + 1}`,
      ...newUser,
      enrolledCourses: [],
      avatar: newUser.name.charAt(0)
    };
    setUsers([...users, u]);
    setShowAddModal(false);
    setNewUser({ name: '', email: '', role: 'student', company: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Administration Système</h2>
          <p className="text-slate-500">Gérez les comptes utilisateurs et les droits d'accès.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center hover:bg-slate-800 transition-colors"
        >
          <UserPlus size={18} className="mr-2" />
          Ajouter un utilisateur
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg mr-4">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Utilisateurs</p>
            <p className="text-2xl font-bold text-slate-900">{users.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg mr-4">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Formateurs</p>
            <p className="text-2xl font-bold text-slate-900">{users.filter(u => u.role === 'instructor').length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center">
           <div className="p-3 bg-green-100 text-green-600 rounded-lg mr-4">
            <Shield size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Admins</p>
            <p className="text-2xl font-bold text-slate-900">{users.filter(u => u.role === 'admin').length}</p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Liste des utilisateurs</h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Utilisateur</th>
                <th className="px-6 py-4">Rôle</th>
                <th className="px-6 py-4">Entreprise</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 mr-3">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                      user.role === 'admin' ? 'bg-red-100 text-red-700' :
                      user.role === 'instructor' ? 'bg-purple-100 text-purple-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role === 'student' ? 'Apprenant' : user.role === 'instructor' ? 'Formateur' : 'Admin'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{user.company}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-slate-400 hover:text-blue-600"><Edit size={16} /></button>
                    <button className="text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal Mockup */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-4">Ajouter un utilisateur</h3>
            <div className="space-y-4">
              <input 
                className="w-full p-2 border rounded" 
                placeholder="Nom complet"
                value={newUser.name}
                onChange={e => setNewUser({...newUser, name: e.target.value})}
              />
              <input 
                className="w-full p-2 border rounded" 
                placeholder="Email"
                value={newUser.email}
                onChange={e => setNewUser({...newUser, email: e.target.value})}
              />
              <input 
                className="w-full p-2 border rounded" 
                placeholder="Entreprise"
                value={newUser.company}
                onChange={e => setNewUser({...newUser, company: e.target.value})}
              />
              <select 
                className="w-full p-2 border rounded bg-white"
                value={newUser.role}
                onChange={e => setNewUser({...newUser, role: e.target.value as UserRole})}
              >
                <option value="student">Apprenant</option>
                <option value="instructor">Formateur</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">Annuler</button>
              <button onClick={handleAddUser} className="px-4 py-2 bg-brand-600 text-white rounded hover:bg-brand-700">Créer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}