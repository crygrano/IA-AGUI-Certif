import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Wrench, FileCheck, Menu, X, LogOut, Bell, Users, Settings } from 'lucide-react';
import { User, UserRole } from '../types';

const SidebarItem = ({ to, icon: Icon, label, onClick }: { to: string; icon: any; label: string, onClick?: () => void }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
        isActive
          ? 'bg-brand-600 text-white shadow-md'
          : 'text-slate-600 hover:bg-brand-50 hover:text-brand-600'
      }`
    }
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </NavLink>
);

interface LayoutProps {
  user: User;
  onLogout: () => void;
}

export default function Layout({ user, onLogout }: LayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'admin': return <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded uppercase font-bold ml-2">Admin</span>;
      case 'instructor': return <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded uppercase font-bold ml-2">Prof</span>;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out lg:transform-none flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              AG
            </div>
            <span className="text-xl font-bold text-slate-800">IA AGUI</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-500">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-4">
            Menu {user.role === 'student' ? 'Apprenant' : user.role === 'instructor' ? 'Formateur' : 'Admin'}
          </div>
          
          {/* COMMON / STUDENT LINKS */}
          {user.role === 'student' && (
            <>
              <SidebarItem to="/student" icon={LayoutDashboard} label="Tableau de bord" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/catalogue" icon={BookOpen} label="Catalogue Cours" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/tools" icon={Wrench} label="Boîte à Outils IA" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/project" icon={FileCheck} label="Projet & Certif." onClick={() => setSidebarOpen(false)} />
            </>
          )}

          {/* INSTRUCTOR LINKS */}
          {user.role === 'instructor' && (
            <>
              <SidebarItem to="/instructor" icon={LayoutDashboard} label="Tableau de bord" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/catalogue" icon={BookOpen} label="Catalogue Global" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/tools" icon={Wrench} label="Outils IA" onClick={() => setSidebarOpen(false)} />
            </>
          )}

          {/* ADMIN LINKS */}
          {user.role === 'admin' && (
            <>
              <SidebarItem to="/admin" icon={LayoutDashboard} label="Administration" onClick={() => setSidebarOpen(false)} />
              <SidebarItem to="/catalogue" icon={BookOpen} label="Voir Catalogue" onClick={() => setSidebarOpen(false)} />
            </>
          )}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center space-x-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
              {user.avatar || user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center">
                <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
                {getRoleBadge(user.role)}
              </div>
              <p className="text-xs text-slate-500 truncate">{user.company}</p>
            </div>
            <button onClick={onLogout} title="Se déconnecter">
              <LogOut size={18} className="text-slate-400 cursor-pointer hover:text-red-500" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 lg:hidden flex items-center justify-between p-4">
          <button onClick={toggleSidebar} className="text-slate-600">
            <Menu size={24} />
          </button>
          <span className="font-bold text-slate-800">IA AGUI</span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Desktop Header (Breadcrumbs/Search/Notifications) */}
        <header className="hidden lg:flex bg-white border-b border-slate-200 h-16 items-center justify-between px-8">
          <h1 className="text-lg font-semibold text-slate-700 capitalize">
            {location.pathname === '/' ? 'Tableau de bord' : location.pathname.split('/')[1]}
          </h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-brand-600 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}

export function useUser() {
  return useOutletContext<{ user: User }>();
}
