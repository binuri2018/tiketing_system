import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, TicketPlus, List, User } from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  const [role, setRole] = useState('student'); // Simulated auth: student, technician, admin

  const navItems = [
    { path: '/', label: 'My Tickets', icon: <List size={20} />, roles: ['student', 'admin', 'technician'] },
    { path: '/create', label: 'New Ticket', icon: <TicketPlus size={20} />, roles: ['student', 'admin'] },
    { path: '/technician', label: 'Tech Dashboard', icon: <User size={20} />, roles: ['technician', 'admin'] },
    { path: '/reports', label: 'Reports', icon: <LayoutDashboard size={20} />, roles: ['admin'] },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar sidebar */}
      <aside className="w-64 bg-white/50 backdrop-blur-xl border-r border-teal-100 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-teal-100">
          <h1 className="text-xl font-bold text-primary flex items-center gap-2">
            <LayoutDashboard size={24} />
            Smart Campus
          </h1>
        </div>
        
        <div className="p-4 border-b border-teal-100">
          <label className="text-xs text-gray-500 uppercase font-semibold mb-2 block">Simulate Role</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 text-sm rounded-md focus:ring-primary p-2 focus:outline-none"
          >
            <option value="student">Student/User</option>
            <option value="technician">Technician</option>
            <option value="admin">Administrator (Reports)</option>
          </select>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.filter(item => item.roles.includes(role)).map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-gray-600 hover:bg-teal-50 hover:text-primary'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-between px-8 z-10 border-b border-slate-100">
          <h2 className="text-xl font-semibold text-gray-800">
            {navItems.find(item => location.pathname === item.path)?.label || 'Incident Management'}
          </h2>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {role.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-600 capitalize">{role}</span>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-8 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-emerald-50 opacity-50 z-0"></div>
          <div className="relative z-10 h-full max-w-6xl mx-auto">
             <Outlet context={{ role }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
