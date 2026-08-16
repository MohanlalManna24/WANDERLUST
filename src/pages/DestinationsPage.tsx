import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { POPULAR_DESTINATIONS, TRAVEL_CATEGORIES } from '../data/mockData';
import { DestinationCard } from '../components/common/DestinationCard';
import { Destination, TravelCategory } from '../types';
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Grid, 
  ListFilter, 
  RotateCcw, 
  Compass, 
  MapPin, 
  Calendar,
  DollarSign
} from 'lucide-react';

export const DestinationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters from URL or local state
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = (searchParams.get('category') as TravelCategory) || 'All';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<TravelCategory>(initialCategory);
  const [maxPrice, setMaxPrice] = useState<number>(4000);
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating-desc'>('featured');
  const [isCompactView, setIsCompactView] = useState(false);

  // Sync state if URL search query changes
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlCategory = searchParams.get('category') as TravelCategory;
    if (urlSearch !== null) setSearchQuery(urlSearch);
    if (urlCategory !== null && TRAVEL_CATEGORIES.includes(urlCategory as any)) {
      setSelectedCategory(urlCategory);
    }
  }, [searchParams]);

  // Filter and sort computation
  const filteredDestinations = useMemo(() => {
    return POPULAR_DESTINATIONS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCountry = item.country.toLowerCase().includes(q);
        const matchesCity = item.city.toLowerCase().includes(q);
        const matchesTagline = item.tagline.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCountry && !matchesCity && !matchesTagline) {
          return false;
        }
      }

      // Price filter
      if (item.pricePerPerson > maxPrice) {
        return false;
      }

      // Duration filter
      if (selectedDuration === 'short' && item.durationDays > 5) return false;
      if (selectedDuration === 'medium' && (item.durationDays < 6 || item.durationDays > 7)) return false;
      if (selectedDuration === 'long' && item.durationDays < 8) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerPerson - b.pricePerPerson;
      if (sortBy === 'price-desc') return b.pricePerPerson - a.pricePerPerson;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, maxPrice, selectedDuration, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(4000);
    setSelectedDuration('all');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
          <Compass className="w-3.5 h-3.5 text-slate-700" />
          <span>Curated Travel Catalog</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900">
          Explore World Destinations
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Handcrafted all-inclusive expeditions, alpine escapes, and cultural journeys verified by our regional travel concierges.
        </p>
      </div>

      {/* Filter and Search Bar Controller */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs space-y-6">
        
        {/* Top Row: Search & Sort & View Toggle */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by country, city, or experience..."
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-900 px-2 py-1 bg-slate-200 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="md:col-span-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-slate-900 cursor-pointer font-medium"
            >
              <option value="featured">Sort: Curated & Featured First</option>
              <option value="price-asc">Price: Lowest to Highest</option>
              <option value="price-desc">Price: Highest to Lowest</option>
              <option value="rating-desc">Guest Rating: Highest First</option>
            </select>
          </div>

          {/* Reset Filters & View Toggle */}
          <div className="md:col-span-2 flex items-center justify-end gap-2">
            <button
              onClick={handleResetFilters}
              className="px-3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              onClick={() => setIsCompactView(!isCompactView)}
              className={`p-3 rounded-2xl border transition-colors ${
                isCompactView 
                  ? 'bg-slate-900 text-white border-slate-900' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title={isCompactView ? 'Grid View' : 'Compact View'}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Categories:</span>
          {TRAVEL_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Secondary Filter Sliders (Price & Duration) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-slate-100 text-xs">
          
          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-slate-700 font-semibold">
              <span>Max Budget:</span>
              <span className="text-slate-900 font-bold">${maxPrice.toLocaleString()} / person</span>
            </div>
            <input
              type="range"
              min={1000}
              max={4000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>$1,000</span>
              <span>$4,000+</span>
            </div>
          </div>

          {/* Duration Radio */}
          <div className="space-y-2">
            <span className="text-slate-700 font-semibold block">Trip Duration:</span>
            <div className="grid grid-cols-4 gap-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'short', label: '1-5d' },
                { id: 'medium', label: '6-7d' },
                { id: 'long', label: '8d+' },
              ].map((dur) => (
                <button
                  key={dur.id}
                  onClick={() => setSelectedDuration(dur.id)}
                  className={`py-1 rounded-lg text-[11px] font-semibold border ${
                    selectedDuration === dur.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>

          {/* Inclusion Highlights info */}
          <div className="space-y-1">
            <span className="text-slate-700 font-semibold block">Standard Inclusions:</span>
            <p className="text-[11px] text-slate-500 leading-snug">
              Every package includes 5-star lodging, private transfers, expert guides, and daily gourmet breakfast.
            </p>
          </div>

          {/* Results Counter */}
          <div className="flex items-center sm:justify-end">
            <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span className="text-slate-900 font-bold text-base">{filteredDestinations.length}</span>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">Available Trips</p>
            </div>
          </div>

        </div>

      </div>

      {/* Destinations Grid or Empty State */}
      {filteredDestinations.length > 0 ? (
        <div className={`grid gap-8 ${
          isCompactView 
            ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {filteredDestinations.map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination} 
              compact={isCompactView} 
            />
          ))}
        </div>
      ) : (
        <div className="p-16 bg-white border border-slate-200 rounded-3xl text-center space-y-4 max-w-xl mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-slate-900">No Matching Expeditions Found</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            We couldn't find any packages matching your current search parameters. Try expanding your price range or resetting filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-6 py-2.5 bg-slate-900 text-white font-semibold text-xs rounded-xl hover:bg-slate-800 transition-colors shadow-xs"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Custom Tour Inquiry Banner */}
      <div className="p-8 bg-white border border-slate-200/80 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-serif font-bold text-xl text-slate-900">Looking for a Tailor-Made Itinerary?</h3>
          <p className="text-xs text-slate-500 max-w-lg">
            Our Senior Travel Specialists can customize private jet flights, superyacht charters, private villas, and bespoke multi-country routes.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-all shrink-0 shadow-xs"
        >
          Request Custom Expedition
        </Link>
      </div>

    </div>
  );
};
