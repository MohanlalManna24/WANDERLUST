import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  POPULAR_DESTINATIONS, 
  TRAVEL_CATEGORIES, 
  COMPANY_STATS 
} from '../data/mockData';
import { DestinationCard } from '../components/common/DestinationCard';
import { useBookingStore } from '../store/useBookingStore';
import { 
  Search, 
  Calendar, 
  Users, 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Clock, 
  HeartHandshake, 
  Compass, 
  Star, 
  Quote, 
  CheckCircle2,
  ChevronRight,
  Flame
} from 'lucide-react';
import { motion } from 'motion/react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { openBookingModal } = useBookingStore();

  // Search Bar state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [guestsCount, setGuestsCount] = useState('2 Guests');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory);
    navigate(`/destinations?${params.toString()}`);
  };

  const featuredDestinations = POPULAR_DESTINATIONS.filter((d) => d.featured);
  const seasonalDeals = POPULAR_DESTINATIONS.filter((d) => d.discountPercentage && d.discountPercentage > 0);

  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle Background */}
        <div className="absolute inset-0 bg-slate-100/70">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85"
            alt="Luxury Travel Destination"
            className="w-full h-full object-cover object-center opacity-10 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-5xl mx-auto text-center space-y-7 z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-700" />
            <span>Curated Journeys For Discerning Travelers</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]"
          >
            Discover the World in <br />
            <span className="italic font-normal text-slate-700">
              Uncompromising Elegance
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal"
          >
            From private overwater villas in the Maldives to Glacier Express suites in the Swiss Alps, book handcrafted all-inclusive expeditions with 24/7 dedicated concierge service.
          </motion.p>

          {/* Interactive Multi-Search Engine Bar */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-4xl mx-auto pt-2"
          >
            <form
              onSubmit={handleSearchSubmit}
              id="hero-travel-search-form"
              className="bg-white/95 backdrop-blur-md border border-slate-200 p-3 sm:p-4 rounded-3xl shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left"
            >
              {/* Destination Input */}
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                <div className="min-w-0 flex-1">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">Destination</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Where to? (e.g. Greece)"
                    className="w-full bg-transparent text-slate-900 text-xs font-semibold placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Category Selector */}
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center gap-3">
                <Compass className="w-5 h-5 text-slate-500 shrink-0" />
                <div className="min-w-0 flex-1">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">Experience</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-transparent text-slate-900 text-xs font-semibold focus:outline-none cursor-pointer"
                  >
                    {TRAVEL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-white text-slate-900">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Departure Date */}
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center gap-3">
                <Calendar className="w-5 h-5 text-slate-500 shrink-0" />
                <div className="min-w-0 flex-1">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">Departure</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-transparent text-slate-900 text-xs font-semibold focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="hero-search-submit-btn"
                className="w-full h-full min-h-[52px] bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-2xl shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95 group"
              >
                <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Search Journeys</span>
              </button>
            </form>
          </motion.div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="text-xs text-slate-500 mr-1">Trending:</span>
            {['Santorini', 'Swiss Alps', 'Kyoto', 'Maldives', 'Serengeti'].map((place) => (
              <button
                key={place}
                onClick={() => {
                  setSearchQuery(place);
                  navigate(`/destinations?search=${place}`);
                }}
                className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-full text-xs transition-all shadow-xs"
              >
                {place}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 2. COMPANY STATS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 bg-white border border-slate-200/80 rounded-3xl shadow-xs">
          {COMPANY_STATS.map((stat, i) => (
            <div key={i} className="text-center space-y-1">
              <span className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">
                {stat.value}
              </span>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED CURATED DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-slate-700" />
              <span>Handcrafted Expeditions</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
              Popular Luxury Escapes
            </h2>
          </div>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors group"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* 4. LIMITED TIME SEASONAL FLASH DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-slate-900 text-white rounded-3xl shadow-sm relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold">
                <Flame className="w-4 h-4 text-rose-400" />
                <span>Limited Autumn & Winter Season Offers</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Save Up to $600 with Complimentary Suite Upgrades
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Reserve your departure today to unlock inclusive Michelin-star dining credits, private airport transfers, and free cancellation up to 30 days prior.
              </p>
              <div className="flex items-center gap-6 pt-2 text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-slate-200" />
                  <span>No Booking Fees</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-slate-200" />
                  <span>Flexible Rescheduling</span>
                </div>
              </div>
            </div>

            {/* Quick Deal Card */}
            <div className="w-full lg:w-96 bg-white text-slate-900 p-6 rounded-2xl border border-slate-200 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Spotlight Deal</span>
                <span className="text-xs px-2 py-0.5 bg-rose-600 text-white font-bold rounded-md">Save 15%</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-slate-900">Santorini Sunset Caldera</h4>
                <p className="text-xs text-slate-500">6 Days · 5-Star Boutique Cave Suites</p>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">$1,850</span>
                <span className="text-sm text-slate-400 line-through">$2,200</span>
                <span className="text-xs text-slate-500">/ person</span>
              </div>
              <button
                onClick={() => openBookingModal(POPULAR_DESTINATIONS[0])}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs active:scale-95 transition-all"
              >
                Claim This Special Deal
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE WANDERLUST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            The Wanderlust Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Why Discerning Travelers Choose Us
          </h2>
          <p className="text-sm text-slate-600">
            We don’t just book hotel rooms. We orchestrate rare, unforgettable memories with white-glove precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white border border-slate-200/80 rounded-3xl space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-slate-900">Direct-Contract Luxury</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We eliminate aggregator markups. Our direct partnerships with over 500 boutique luxury properties guarantee the best verified pricing and complimentary upgrades.
            </p>
          </div>

          <div className="p-8 bg-white border border-slate-200/80 rounded-3xl space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-slate-900">24/7 Dedicated Concierge</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              From personal airport greeters to private boat skippers and last-minute Michelin restaurant table reservations, your personal concierge is a WhatsApp message away.
            </p>
          </div>

          <div className="p-8 bg-white border border-slate-200/80 rounded-3xl space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-slate-900">100% Financial Protection</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every dollar you spend is bonded and protected under international travel regulatory frameworks. Enjoy complete peace of mind from reservation to homecoming.
            </p>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED TRAVELER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Real Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Stories from Our Travelers
          </h2>
          <p className="text-sm text-slate-600">
            Over 450,000 voyagers have trusted us with their honeymoons, anniversaries, and bucket-list journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Lady Genevieve Sterling',
              role: 'Platinum Member',
              trip: 'Santorini Sunset Caldera',
              text: 'The private catamaran cruise at sunset and the cliffside cave suite were breathtaking. Wanderlust took care of every single bag and transfer without a hiccup.',
              avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
              rating: 5,
            },
            {
              name: 'Dr. Hiroshi Tanaka',
              role: 'Gold Member',
              trip: 'Swiss Alpine Glacier Express',
              text: 'Glacier Express Excellence Class was pure wonder. Gazing at the Matterhorn from the Gornergrat summit with fondue was the highlight of our 25th anniversary.',
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
              rating: 5,
            },
            {
              name: 'Marcus & Clara Vance',
              role: 'Travel Enthusiasts',
              trip: 'Maldives Overwater Sanctuary',
              text: 'Diving with manta rays in Baa Atoll and having breakfast floating in our pool overlooking the ocean was surreal. Best booking service we have ever used.',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
              rating: 5,
            },
          ].map((review, i) => (
            <div key={i} className="p-8 bg-white border border-slate-200/80 rounded-3xl flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{review.name}</h4>
                  <p className="text-xs text-slate-500">{review.trip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BOTTOM CTA CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 sm:p-14 rounded-3xl bg-slate-900 text-white text-center space-y-6 shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Ready to Embark on Your Next Great Adventure?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-normal">
              Speak with our Senior Travel Curators or book your dream destination in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/destinations"
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm rounded-xl shadow-xs transition-all active:scale-95"
              >
                Browse All Destinations
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl border border-slate-700 transition-all"
              >
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
