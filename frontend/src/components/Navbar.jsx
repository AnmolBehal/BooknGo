import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Film, Globe, Hotel, ClipboardList, LayoutDashboard, Users, Ticket, Plane, Settings, ShoppingBag, User, LogOut, Sun, Moon, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { ItineraryContext } from '../context/ItineraryContext';
import { useTheme } from '../context/ThemeContext';
import authService from '../services/authService';

const Navbar = () => {
  const { auth, setAuth } = useContext(AuthContext);
  const { itinerary } = useContext(ItineraryContext);
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const handleLogout = () => {
    authService.logout();
    setAuth(null);
    setShowProfileMenu(false);
    navigate('/login');
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { path: '/shows', label: 'Shows', icon: <Film className="w-5 h-5" /> },
    { path: '/travel', label: 'Travel', icon: <Globe className="w-5 h-5" /> },
    { path: '/hotels', label: 'Hotels', icon: <Hotel className="w-5 h-5" /> },
  ];

  const adminLinks = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/bookings', label: 'Bookings', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/users', label: 'Users', icon: <Users className="w-5 h-5" /> },
    { path: '/admin/services', label: 'Services', icon: <Ticket className="w-5 h-5" /> },
  ];

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10 shadow-lg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-purple-500/20">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-slate-900 via-blue-600 to-purple-600 dark:from-white dark:via-blue-100 dark:to-slate-300 bg-clip-text text-transparent tracking-tight">
              BOOKNGO
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-y-0 space-x-2">
            {isAdminRoute ? (
              <>
                {adminLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="admin-nav-indicator"
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          style={{ zIndex: 0 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">{link.icon} {link.label}</span>
                    </Link>
                  );
                })}
                <Link
                  to="/"
                  className="px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <Home className="w-4 h-4 inline mr-1" /> Back to App
                </Link>
              </>
            ) : (
              <>
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="user-nav-indicator"
                          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          style={{ zIndex: 0 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">{link.icon} {link.label}</span>
                    </Link>
                  );
                })}
              </>
            )}
          </div>

          {/* User & Actions Section */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Theme Toggle */}
            <div className="relative">
              <button 
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors focus:outline-none"
              >
                {theme === 'light' ? <Sun className="w-5 h-5 sm:w-6 sm:h-6" /> : theme === 'dark' ? <Moon className="w-5 h-5 sm:w-6 sm:h-6" /> : <Monitor className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
              <AnimatePresence>
                {showThemeMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-40 bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-xl shadow-2xl py-2 overflow-hidden z-50"
                  >
                    <button onClick={() => { setTheme('light'); setShowThemeMenu(false); }} className={`w-full flex items-center gap-3 px-4 py-2 text-sm ${theme === 'light' ? 'text-blue-600 dark:text-blue-400 bg-gray-50 dark:bg-white/5' : 'text-slate-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                      <Sun className="w-4 h-4" /> Light
                    </button>
                    <button onClick={() => { setTheme('dark'); setShowThemeMenu(false); }} className={`w-full flex items-center gap-3 px-4 py-2 text-sm ${theme === 'dark' ? 'text-blue-600 dark:text-blue-400 bg-gray-50 dark:bg-white/5' : 'text-slate-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                      <Moon className="w-4 h-4" /> Dark
                    </button>
                    <button onClick={() => { setTheme('system'); setShowThemeMenu(false); }} className={`w-full flex items-center gap-3 px-4 py-2 text-sm ${theme === 'system' ? 'text-blue-600 dark:text-blue-400 bg-gray-50 dark:bg-white/5' : 'text-slate-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                      <Monitor className="w-4 h-4" /> System
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {auth ? (
              <>
                {/* Itinerary Basket */}
                {!isAdminRoute && (
                  <Link to="/itinerary" className="relative p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
                    <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                    {itinerary.length > 0 && (
                      <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                        {itinerary.length}
                      </span>
                    )}
                  </Link>
                )}

                {/* Profile Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    {auth.user?.profilePicture ? (
                      <img src={auth.user.profilePicture} alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-blue-500/50" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
                        {auth.user?.firstName?.[0]?.toUpperCase()}
                      </div>
                    )}
                  </button>

                  <AnimatePresence>
                    {showProfileMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-56 bg-slate-800 border border-white/10 rounded-xl shadow-2xl py-2 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-white/10">
                          <p className="text-sm text-white font-semibold">{auth.user?.firstName} {auth.user?.lastName}</p>
                          <p className="text-xs text-slate-400 truncate">{auth.user?.email}</p>
                        </div>

                        <div className="py-2">
                          <Link to="/profile" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
                            <User className="w-4 h-4" /> My Profile
                          </Link>
                          <Link to="/bookings" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
                            <ClipboardList className="w-4 h-4" /> My Bookings
                          </Link>
                          <Link to="/itinerary" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
                            <ShoppingBag className="w-4 h-4" /> Itinerary Basket
                          </Link>
                          {auth.user?.role === 'admin' && (
                            <Link to="/admin" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-purple-400 hover:bg-white/5 hover:text-purple-300 transition-colors">
                              <Settings className="w-4 h-4" /> Admin Dashboard
                            </Link>
                          )}
                        </div>

                        <div className="border-t border-white/10 pt-2">
                          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 transition-colors text-left">
                            <LogOut className="w-4 h-4" /> Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Fixed Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-white/10 pb-safe">
        <div className="flex justify-around items-center h-16">
          {isAdminRoute ? (
            <>
              {adminLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link key={link.path} to={link.path} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}>
                    {link.icon}
                    <span className="text-[10px] font-medium">{link.label}</span>
                  </Link>
                );
              })}
            </>
          ) : (
            <>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link key={link.path} to={link.path} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}>
                    {link.icon}
                    <span className="text-[10px] font-medium">{link.label}</span>
                  </Link>
                );
              })}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;