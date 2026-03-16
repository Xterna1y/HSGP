import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Target, BookOpen, Trophy, Heart, Users, LogOut, Menu, X, PencilOff } from 'lucide-react';
import { useStore } from '../store/useStore';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string; icon: any; label: string; active: boolean }) => (
  <Link to={to}>
    <motion.div
      whileHover={{ x: 5 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
        active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </motion.div>
  </Link>
);

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const { user } = useStore();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const menuItems =
    user?.role === 'student'
      ? [
          { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/goals', icon: Target, label: 'Academic Goals' },
          { to: '/journal', icon: BookOpen, label: 'Reflection Journal' },
          { to: '/challenges', icon: Trophy, label: 'Leadership Challenges' },
          { to: '/wellbeing', icon: Heart, label: 'Wellbeing Tracker' },
          { to: '/profile', icon: Users, label: 'Profile' },
        ]
      : [
          { to: '/advisor', icon: Users, label: 'Advisor View' },
          { to: '/admin', icon: LayoutDashboard, label: 'Admin Dashboard' },
          { to: '/users', icon: Users, label: 'User Management' },
          { to: '/profile', icon: Users, label: 'Profile' },
        ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-100 p-6 sticky top-0 h-screen">
        <div className="flex items-center space-x-3 mb-10 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">H</div>
          <h1 className="text-xl font-bold text-gray-800">HSGP</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <SidebarItem key={item.to} {...item} active={location.pathname === item.to} />
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <div className="flex items-center space-x-3 px-2 mb-6">
            <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full bg-gray-100" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.role}</p>
            </div>
          </div>
          <SidebarItem to="/login" icon={LogOut} label="Logout" active={false} />
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">H</div>
          <h1 className="text-lg font-bold text-gray-800">HSGP</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-64 bg-white z-50 p-6 lg:hidden"
            >
              <div className="flex items-center space-x-3 mb-10 px-2">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">H</div>
                <h1 className="text-xl font-bold text-gray-800">HSGP</h1>
              </div>
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <SidebarItem key={item.to} {...item} active={location.pathname === item.to} />
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 overflow-x-hidden">
            <Outlet />
      </main>
    </div>
  );
};
