import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useSavedStore } from '../../store/useSavedStore';
import { useBookingStore } from '../../store/useBookingStore';
import { useToastStore } from '../../store/useToastStore';
import { 
  Compass, 
  Heart, 
  User as UserIcon, 
  Menu, 
  X, 
  LogOut, 
  LayoutDashboard, 
  CalendarCheck, 
  Sparkles, 
  ChevronDown,
  ShieldCheck,
  Crown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  
  const { user, isAuthenticated, logout, demoLogin } = useAuthStore();
  const { savedIds } = useSavedStore();
  const { bookings } = useBookingStore();
  const { addToast } = useToastStore();
  
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Active bookings count
  const activeBookingsCount = bookings.filter(b => b.status === 'confirmed').length;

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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    addToast('info', 'Logged Out', 'You have been safely signed out.');
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Tour Packages', path: '/destinations?filter=packages' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      id="main-navbar-header"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3' 
          : 'bg-white border-b border-slate-200/80 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link 
            to="/" 
            id="brand-logo-link"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform text-white">
              <Compass className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="tracking-tight text-lg font-bold text-slate-900 leading-tight">
                WANDERLUST
              </span>
              <span className="text-[10px] tracking-wider uppercase text-slate-500 font-semibold">
                Luxury Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-slate-900 bg-slate-100 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons & User Auth State */}
          <div className="flex items-center gap-3">
            
            {/* Wishlist Button */}
            <Link
              to="/dashboard?tab=wishlist"
              id="nav-wishlist-button"
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {savedIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-slate-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {savedIds.length}
                </span>
              )}
            </Link>

            {/* If Logged In: User Profile Dropdown */}
            {isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  id="user-profile-menu-button"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all text-left group"
                  aria-expanded={isUserDropdownOpen}
                >
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-300"
                    />
                    <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white"></span>
                  </div>
                  <div className="hidden lg:flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-900 truncate max-w-[110px]">
                      {user.name}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                      <Crown className="w-2.5 h-2.5 text-amber-500" /> {user.tier} Member
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div 
                    id="user-profile-dropdown"
                    className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  >
                    {/* User Header in Dropdown */}
                    <div className="px-4 py-3 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500">Reward Balance:</span>
                        <span className="font-bold text-slate-900 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-500" /> {user.rewardPoints.toLocaleString()} pts
                        </span>
                      </div>
                    </div>

                    {/* Navigation Items */}
                    <div className="px-2 py-1.5 space-y-0.5">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-slate-500" />
                        <span>Traveler Dashboard</span>
                      </Link>

                      <Link
                        to="/dashboard?tab=bookings"
                        className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CalendarCheck className="w-4 h-4 text-slate-500" />
                          <span>My Bookings & Tickets</span>
                        </div>
                        {activeBookingsCount > 0 && (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2 py-0.5 rounded-full font-medium">
                            {activeBookingsCount} active
                          </span>
                        )}
                      </Link>

                      <Link
                        to="/dashboard?tab=wishlist"
                        className="flex items-center justify-between px-3 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-slate-500" />
                          <span>Saved Wishlist</span>
                        </div>
                        {savedIds.length > 0 && (
                          <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs px-2 py-0.5 rounded-full font-medium">
                            {savedIds.length}
                          </span>
                        )}
                      </Link>

                      <Link
                        to="/dashboard?tab=profile"
                        className="flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        <UserIcon className="w-4 h-4 text-slate-500" />
                        <span>Profile & Preferences</span>
                      </Link>
                    </div>

                    {/* Quick Demo Switcher */}
                    <div className="px-3 py-2 bg-slate-50 mx-2 rounded-xl my-1 border border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
                      <span>Demo role:</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { demoLogin('user'); addToast('info', 'Switched to Gold Member'); }}
                          className={`px-2 py-0.5 rounded font-medium ${user.tier === 'Gold' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'}`}
                        >
                          Gold
                        </button>
                        <button
                          onClick={() => { demoLogin('vip'); addToast('info', 'Switched to VIP Platinum'); }}
                          className={`px-2 py-0.5 rounded font-medium ${user.tier === 'Platinum' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'}`}
                        >
                          VIP Plat
                        </button>
                      </div>
                    </div>

                    {/* Logout Button */}
                    <div className="px-2 pt-1 border-t border-slate-100">
                      <button
                        onClick={handleLogout}
                        id="navbar-logout-button"
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* If Logged Out: Sign In & Explore CTAs */
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  id="nav-login-button"
                  className="px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/destinations"
                  id="nav-book-now-button"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition-all active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore Tours</span>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div 
            id="mobile-nav-drawer"
            className="md:hidden mt-3 pt-3 border-t border-slate-200 pb-4 space-y-2 animate-in slide-in-from-top-3 duration-200"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-xl text-base font-medium transition-all ${
                    isActive
                      ? 'text-slate-900 bg-slate-100 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {isAuthenticated && user && (
              <div className="pt-2 border-t border-slate-200 space-y-1">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-slate-100 rounded-xl"
                >
                  <LayoutDashboard className="w-5 h-5 text-slate-500" />
                  <span>Traveler Dashboard</span>
                </Link>
                <Link
                  to="/dashboard?tab=bookings"
                  className="flex items-center justify-between px-4 py-2.5 text-slate-700 hover:bg-slate-100 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="w-5 h-5 text-slate-500" />
                    <span>My Bookings</span>
                  </div>
                  {activeBookingsCount > 0 && (
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                      {activeBookingsCount}
                    </span>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-rose-600 hover:bg-rose-50 rounded-xl text-left"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
