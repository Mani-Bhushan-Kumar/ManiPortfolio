import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, LogOut, LayoutDashboard, Terminal } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { theme, toggleTheme } = useTheme();
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isMainPage = location.pathname === '/';

  // Monitor scrolling to add shadow/glass intense border
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (isMainPage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-white/20 dark:border-white/5 shadow-md' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="flex items-center justify-between px-6 mx-auto max-w-7xl">
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => isMainPage && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-2 text-xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text dark:from-primary-400 dark:to-indigo-300"
        >
          <Terminal className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <span>ManiPortfolio</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="items-center hidden space-x-8 md:flex">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium transition-colors duration-200 text-slate-700 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Controls (Theme Switcher, Admin Buttons) */}
        <div className="items-center hidden space-x-4 md:flex">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors duration-200 shadow-sm"
            aria-label="Toggle dark/light mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Admin Logged-In Operations */}
          {admin ? (
            <div className="flex items-center space-x-3">
              <Link
                to="/admin/dashboard"
                className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-primary-600 hover:bg-primary-700 text-white shadow-md shadow-primary-500/20 transition-all duration-200"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center px-3 py-2 space-x-1 text-xs font-semibold text-red-600 transition-colors duration-200 bg-red-100 rounded-lg dark:bg-red-950/40 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/40"
                title="Log Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              to="/admin/login"
              className="px-4 py-2 text-xs font-semibold transition-colors duration-200 border rounded-lg border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Admin Portal
            </Link>
          )}
        </div>

        {/* Mobile Menu & Theme Button Container */}
        <div className="flex items-center space-x-3 md:hidden">
          {/* Theme Toggle for Mobile */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Framer Motion Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full px-6 py-4 overflow-hidden border-b shadow-xl md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col py-2 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="py-2 text-base font-semibold text-left border-b text-slate-800 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 border-slate-100 dark:border-slate-800/40"
                >
                  {item.label}
                </button>
              ))}

              {admin ? (
                <div className="flex flex-col pt-3 space-y-3">
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-md"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Go to Dashboard</span>
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/admin/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Admin Portal
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
