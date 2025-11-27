import React from 'react';
import { LayoutDashboard, FolderKanban, Wallet, Calendar, PieChart, GraduationCap, Megaphone, Settings, Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: PieChart },
    { id: 'courses', label: 'Courses', icon: GraduationCap },
    { id: 'community', label: 'Community', icon: Megaphone },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const sidebarClasses = `
    fixed top-0 left-0 z-40 h-screen p-6 bg-white shadow-xl transition-transform duration-300 ease-in-out
    w-64 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
  `;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Mobile Toggle Button (Visible only on mobile) */}
      <button 
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-md bg-teal-400 text-white md:hidden shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={sidebarClasses}>
        <div className="flex items-center mb-10 pl-2">
            {/* Logo Recreation */}
            <div className="flex flex-col">
                <div className="flex items-center">
                    <span className="text-4xl font-bold text-orange-400 tracking-tighter">si</span>
                    <span className="text-4xl font-bold text-teal-400 tracking-tighter">kap</span>
                </div>
                <span className="text-teal-400 font-bold text-sm tracking-widest uppercase pl-1 -mt-1">fundhub</span>
            </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView(item.id as ViewState);
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-white text-teal-600 shadow-md border-l-4 border-teal-400 font-bold' 
                    : 'text-gray-500 hover:bg-gray-50 font-medium'}
                `}
              >
                <Icon size={20} className={isActive ? 'text-teal-400' : 'text-gray-400'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
