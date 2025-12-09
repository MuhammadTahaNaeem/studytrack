import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, LayoutDashboard, BarChart3, BookMarked, Clock, Menu, X } from 'lucide-react';
import { APP_NAME } from '../../constants/config';

const Header = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/timer', icon: Clock, label: 'Timer' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/subjects', icon: BookMarked, label: 'Subjects' },
  ];

  return (
    <header className="sticky top-4 z-40 px-4">
      <div className="w-full max-w-6xl mx-auto backdrop-blur-xl bg-white/10 border border-white/15 rounded-full shadow-2xl shadow-blue-900/30 px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:w-auto flex items-center justify-between gap-3">
          <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <BookOpen size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{APP_NAME}</h1>
              <p className="text-xs text-white/60">Focus. Track. Achieve.</p>
            </div>
          </Link>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Toggle navigation"
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className={`hidden md:flex items-center gap-2`}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <Link
          to="/"
          className="text-white/70 hover:text-white transition font-medium hidden md:inline"
        >
          Home
        </Link>

      </div>

      {/* Mobile Slide-in Nav */}
      <div
        className={`fixed inset-0 z-30 md:hidden transition-opacity duration-300 ${mobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileNavOpen(false)}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div
          className={`absolute top-0 right-0 h-full w-64 bg-slate-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl transition-transform duration-300 ${
            mobileNavOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 text-white">
            <div className="flex items-center gap-2">
              <BookOpen size={20} className="text-blue-400" />
              <span className="font-semibold">{APP_NAME}</span>
            </div>
            <button
              type="button"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Close navigation"
              onClick={() => setMobileNavOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex flex-col gap-2 px-5 py-4 text-white/80 text-base">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 py-2 px-2 rounded-lg transition ${
                      isActive ? 'bg-blue-500/20 text-white' : 'hover:bg-white/10'
                    }`
                  }
                  onClick={() => setMobileNavOpen(false)}
                >
                  <Icon size={18} />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
            <Link
              to="/"
              className="py-2 px-2 rounded-lg hover:bg-white/10 transition text-white"
              onClick={() => setMobileNavOpen(false)}
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
