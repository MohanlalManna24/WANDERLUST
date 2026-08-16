import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useBookingStore } from '../store/useBookingStore';
import { useSavedStore } from '../store/useSavedStore';
import { useToastStore } from '../store/useToastStore';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { Booking, Destination } from '../types';
import { DestinationCard } from '../components/common/DestinationCard';
import { TicketModal } from '../components/common/TicketModal';
import { 
  User as UserIcon, 
  CalendarCheck, 
  Heart, 
  Sparkles, 
  Crown, 
  MapPin, 
  Clock, 
  CreditCard, 
  Download, 
  QrCode, 
  Settings, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Edit3, 
  Plane, 
  LogOut, 
  ExternalLink,
  ShieldCheck,
  Award,
  ChevronRight,
  TrendingUp,
  Compass
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { user, updateProfile, logout, demoLogin } = useAuthStore();
  const { bookings, cancelBooking, modifyBooking, openBookingModal } = useBookingStore();
  const { savedIds, toggleSave } = useSavedStore();
  const { addToast } = useToastStore();

  // Active Tab: 'overview' | 'bookings' | 'wishlist' | 'profile'
  const activeTab = searchParams.get('tab') || 'overview';

  // Booking filtering
  const [bookingFilter, setBookingFilter] = useState<'all' | 'confirmed' | 'completed' | 'cancelled'>('all');
  
  // Selected ticket for modal
  const [selectedTicketBooking, setSelectedTicketBooking] = useState<Booking | null>(null);

  // Edit profile state
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileCountry, setProfileCountry] = useState(user?.country || '');
  const [profilePassport, setProfilePassport] = useState(user?.passportNumber || '');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Sync profile fields
  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfilePhone(user.phone || '');
      setProfileCountry(user.country || '');
      setProfilePassport(user.passportNumber || '');
    }
  }, [user]);

  if (!user) return null;

  // Filtered bookings
  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === 'all') return true;
    return b.status === bookingFilter;
  });

  // Next upcoming booking
  const upcomingBooking = bookings.find((b) => b.status === 'confirmed');

  // Saved destinations list
  const savedDestinations = POPULAR_DESTINATIONS.filter((d) => savedIds.includes(d.id));

  const handleTabChange = (tab: string) => {
    setSearchParams({ tab });
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await updateProfile({
      name: profileName,
      phone: profilePhone,
      country: profileCountry,
      passportNumber: profilePassport,
    });

    if (success) {
      setIsEditingProfile(false);
      addToast('success', 'Profile Updated', 'Your traveler profile has been saved.');
    } else {
      addToast('error', 'Error Saving', 'Could not update profile details.');
    }
  };

  const handleCancelTrip = async (booking: Booking) => {
    if (window.confirm(`Are you sure you want to cancel ${booking.destinationTitle}? Full refund or travel credit will be issued to ${booking.paymentMethod}.`)) {
      const ok = await cancelBooking(booking.id);
      if (ok) {
        addToast('info', 'Booking Cancelled', `Reservation ${booking.bookingReference} has been cancelled.`);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* 1. TOP TRAVELER PROFILE BANNER */}
      <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200/90 rounded-3xl shadow-xs relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          
          {/* User Info Avatar & Title */}
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-xs"
              />
              <span className="absolute -bottom-1 -right-1 p-1 bg-slate-900 text-white rounded-lg shadow-xs">
                <Crown className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {user.name}
                </h1>
                <span className="px-2.5 py-0.5 bg-white text-slate-800 border border-slate-200 rounded-full text-xs font-semibold flex items-center gap-1 shadow-xs">
                  <Sparkles className="w-3 h-3 text-slate-600" />
                  {user.tier} Member
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {user.email} · Member since {user.memberSince} · {user.country || 'Global Explorer'}
              </p>
            </div>
          </div>

          {/* Quick Actions on Header */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 bg-white border border-slate-200 rounded-2xl flex items-center gap-3 shadow-xs">
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Reward Points</span>
                <strong className="text-slate-900 text-sm font-serif">{user.rewardPoints.toLocaleString()} pts</strong>
              </div>
            </div>

            <Link
              to="/destinations"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-2xl shadow-xs flex items-center gap-1.5 transition-all"
            >
              <Compass className="w-4 h-4" />
              <span>Book New Trip</span>
            </Link>
          </div>

        </div>

      </div>

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-1 shadow-xs">
          <span className="text-slate-400 text-xs font-medium uppercase">Total Expeditions</span>
          <p className="font-serif text-2xl font-bold text-slate-900">{bookings.length}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-1 shadow-xs">
          <span className="text-slate-400 text-xs font-medium uppercase">Active Bookings</span>
          <p className="font-serif text-2xl font-bold text-emerald-600">
            {bookings.filter(b => b.status === 'confirmed').length}
          </p>
        </div>

        <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-1 shadow-xs">
          <span className="text-slate-400 text-xs font-medium uppercase">Saved in Wishlist</span>
          <p className="font-serif text-2xl font-bold text-rose-500">{savedIds.length}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-1 shadow-xs">
          <span className="text-slate-400 text-xs font-medium uppercase">Member Tier</span>
          <p className="font-serif text-2xl font-bold text-slate-900">{user.tier}</p>
        </div>
      </div>

      {/* 3. TAB NAVIGATION */}
      <div className="flex border-b border-slate-200 space-x-2 sm:space-x-4 overflow-x-auto pb-1 text-sm font-semibold">
        {[
          { id: 'overview', label: 'Overview & Active Trip', icon: Compass },
          { id: 'bookings', label: `My Bookings (${bookings.length})`, icon: CalendarCheck },
          { id: 'wishlist', label: `Saved Wishlist (${savedIds.length})`, icon: Heart },
          { id: 'profile', label: 'Profile & Preferences', icon: UserIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 py-3 px-4 rounded-xl transition-all whitespace-nowrap ${
                isActive
                  ? 'text-slate-900 bg-slate-100 border-b-2 border-slate-900 font-semibold'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. TAB CONTENTS */}
      
      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Active Upcoming Trip Banner */}
          {upcomingBooking ? (
            <div className="p-6 sm:p-8 bg-white border border-slate-200/90 rounded-3xl shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-lg uppercase">
                    Upcoming Confirmed Expedition
                  </span>
                  <span className="text-xs font-mono text-slate-400">REF: {upcomingBooking.bookingReference}</span>
                </div>

                <button
                  onClick={() => setSelectedTicketBooking(upcomingBooking)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors self-start"
                >
                  <QrCode className="w-4 h-4" />
                  <span>View Official E-Ticket</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={upcomingBooking.destinationImage}
                    alt={upcomingBooking.destinationTitle}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-2 space-y-4">
                  <h3 className="font-serif font-bold text-2xl text-slate-900">
                    {upcomingBooking.destinationTitle}
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase">Departure Date</span>
                      <strong className="text-slate-900 font-mono">{upcomingBooking.departureDate}</strong>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase">Return Date</span>
                      <strong className="text-slate-900 font-mono">{upcomingBooking.returnDate}</strong>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase">Travelers</span>
                      <strong className="text-slate-900">
                        {upcomingBooking.adults} Adults{upcomingBooking.children > 0 ? `, ${upcomingBooking.children} Ch` : ''}
                      </strong>
                    </div>
                  </div>

                  {upcomingBooking.selectedAddons.length > 0 && (
                    <div className="text-xs text-slate-600 flex items-center gap-2">
                      <span className="text-slate-400">Included Enhancements:</span>
                      <span className="text-slate-900 font-medium">{upcomingBooking.selectedAddons.map(a => a.name).join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 bg-white border border-slate-200/90 rounded-3xl text-center space-y-3 shadow-xs">
              <Compass className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="font-serif font-bold text-lg text-slate-900">No Upcoming Expeditions</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                You do not have any active journeys booked yet. Browse our curated catalog to plan your next escape.
              </p>
              <Link
                to="/destinations"
                className="inline-block px-5 py-2.5 bg-slate-900 text-white font-semibold text-xs rounded-xl hover:bg-slate-800 transition-colors shadow-xs"
              >
                Explore Destinations
              </Link>
            </div>
          )}

          {/* Quick Bookings Snapshot */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl text-slate-900">Recent Activity & Travel History</h3>
              <button
                onClick={() => handleTabChange('bookings')}
                className="text-xs text-slate-700 font-semibold hover:underline"
              >
                View all bookings →
              </button>
            </div>

            <div className="space-y-3">
              {bookings.slice(0, 3).map((b) => (
                <div
                  key={b.id}
                  className="p-4 bg-white border border-slate-200/90 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <img src={b.destinationImage} alt={b.destinationTitle} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {b.status.toUpperCase()}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{b.bookingReference}</span>
                      </div>
                      <h4 className="font-serif font-bold text-sm text-slate-900 mt-0.5">{b.destinationTitle}</h4>
                      <p className="text-xs text-slate-500">{b.departureDate} to {b.returnDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className="text-sm font-bold text-slate-900 mr-2">${b.totalPrice.toLocaleString()}</span>
                    <button
                      onClick={() => setSelectedTicketBooking(b)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Ticket</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MY BOOKINGS & TICKETS */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white border border-slate-200/90 rounded-2xl shadow-xs">
            <div className="flex flex-wrap gap-2 text-xs">
              {(['all', 'confirmed', 'completed', 'cancelled'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setBookingFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-xl font-semibold capitalize transition-all ${
                    bookingFilter === filter
                      ? 'bg-slate-900 text-white shadow-xs font-semibold'
                      : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {filter} ({bookings.filter(b => filter === 'all' ? true : b.status === filter).length})
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500">
              Showing {filteredBookings.length} reservations
            </span>
          </div>

          {/* Bookings List */}
          {filteredBookings.length > 0 ? (
            <div className="space-y-4">
              {filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-6 bg-white border border-slate-200/90 rounded-3xl shadow-xs space-y-6 hover:border-slate-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : b.status === 'completed'
                            ? 'bg-sky-50 text-sky-700 border border-sky-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}>
                          {b.status}
                        </span>
                        <span className="text-xs font-mono text-slate-400">REF: {b.bookingReference}</span>
                        <span className="text-xs text-slate-400">· Booked on {new Date(b.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="font-serif font-bold text-xl text-slate-900 mt-1">
                        {b.destinationTitle}
                      </h3>
                      <p className="text-xs text-slate-500">{b.destinationCountry}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-2xl font-bold text-slate-900 font-serif">
                        ${b.totalPrice.toLocaleString()}
                      </span>
                      <p className="text-[10px] text-slate-400 uppercase">Paid via {b.paymentMethod}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <img
                      src={b.destinationImage}
                      alt={b.destinationTitle}
                      className="w-full md:w-44 h-28 rounded-2xl object-cover"
                    />

                    <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-400 text-[10px] uppercase block">Dates</span>
                        <strong className="text-slate-900 font-mono">{b.departureDate} → {b.returnDate}</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-400 text-[10px] uppercase block">Lead Traveler</span>
                        <strong className="text-slate-900 truncate block">{b.leadTraveler.fullName}</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-400 text-[10px] uppercase block">Party</span>
                        <strong className="text-slate-900">{b.adults} Adults{b.children > 0 ? `, ${b.children} Ch` : ''}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Free Rescheduling & ATOL Bond Protected</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedTicketBooking(b)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>View Boarding Pass / Ticket</span>
                      </button>

                      {b.status === 'confirmed' && (
                        <button
                          onClick={() => handleCancelTrip(b)}
                          className="px-3 py-2 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-medium rounded-xl border border-slate-200 transition-colors"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 bg-white border border-slate-200/90 rounded-3xl text-center space-y-3 shadow-xs">
              <CalendarCheck className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="font-serif font-bold text-lg text-slate-900">No {bookingFilter} Bookings</h3>
              <p className="text-xs text-slate-500">
                You do not have any reservations matching this status filter.
              </p>
            </div>
          )}

        </div>
      )}

      {/* TAB 3: SAVED WISHLIST */}
      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-2xl text-slate-900">Saved Wishlist</h3>
              <p className="text-xs text-slate-500">Keep track of bucket-list destinations to book later.</p>
            </div>

            {savedDestinations.length > 0 && (
              <span className="px-3 py-1 bg-rose-50 text-rose-600 text-xs font-semibold rounded-lg border border-rose-200">
                {savedDestinations.length} Saved Trips
              </span>
            )}
          </div>

          {savedDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          ) : (
            <div className="p-16 bg-white border border-slate-200/90 rounded-3xl text-center space-y-4 max-w-lg mx-auto shadow-xs">
              <Heart className="w-12 h-12 text-rose-400 mx-auto" />
              <h3 className="font-serif font-bold text-xl text-slate-900">Your Wishlist is Empty</h3>
              <p className="text-xs text-slate-500">
                Click the heart icon on any luxury expedition to pin it here for quick comparison and booking.
              </p>
              <Link
                to="/destinations"
                className="inline-block px-6 py-2.5 bg-slate-900 text-white font-semibold text-xs rounded-xl hover:bg-slate-800 shadow-xs"
              >
                Discover Expeditions
              </Link>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PROFILE & PREFERENCES */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl bg-white border border-slate-200/90 rounded-3xl p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-serif font-bold text-xl text-slate-900">Traveler Credentials & Preferences</h3>
              <p className="text-xs text-slate-500 mt-0.5">Manage your passport details and VIP tier.</p>
            </div>

            <button
              type="button"
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingProfile ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Full Legal Name</label>
                <input
                  type="text"
                  value={profileName}
                  disabled={!isEditingProfile}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-900 disabled:opacity-75"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Email Address (Read-only)</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-xl px-3 py-2.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Contact Phone</label>
                <input
                  type="tel"
                  value={profilePhone}
                  disabled={!isEditingProfile}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-900 disabled:opacity-75"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Passport Document Number</label>
                <input
                  type="text"
                  value={profilePassport}
                  disabled={!isEditingProfile}
                  onChange={(e) => setProfilePassport(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-900 disabled:opacity-75 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Country of Residence</label>
                <input
                  type="text"
                  value={profileCountry}
                  disabled={!isEditingProfile}
                  onChange={(e) => setProfileCountry(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-900 disabled:opacity-75"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-semibold">Membership Tier</label>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold flex items-center justify-between">
                  <span>{user.tier} Tier</span>
                  <span className="text-[11px] text-slate-500 font-normal">{user.rewardPoints.toLocaleString()} Points</span>
                </div>
              </div>
            </div>

            {isEditingProfile && (
              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
              >
                Save Updated Profile
              </button>
            )}
          </form>

          {/* Quick Demo Switch Tier Buttons */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <span className="text-xs text-slate-500 block font-medium">Demo Simulator: Switch Member Tier</span>
            <div className="flex gap-2">
              <button
                onClick={() => { demoLogin('user'); addToast('info', 'Switched to Gold Tier'); }}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors"
              >
                Gold Tier (Alexander Wright)
              </button>
              <button
                onClick={() => { demoLogin('vip'); addToast('info', 'Switched to Platinum VIP'); }}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                Platinum Tier (Genevieve Sterling)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TICKET / BOARDING PASS MODAL */}
      <TicketModal
        booking={selectedTicketBooking}
        onClose={() => setSelectedTicketBooking(null)}
      />

    </div>
  );
};
