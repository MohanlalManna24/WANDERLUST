import React from 'react';
import { Link } from 'react-router-dom';
import { Destination } from '../../types';
import { useSavedStore } from '../../store/useSavedStore';
import { useBookingStore } from '../../store/useBookingStore';
import { useToastStore } from '../../store/useToastStore';
import { 
  Star, 
  MapPin, 
  Clock, 
  Users, 
  Heart, 
  ArrowRight, 
  Sparkles,
  Check
} from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
  compact?: boolean;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, compact = false }) => {
  const { isSaved, toggleSave } = useSavedStore();
  const { openBookingModal } = useBookingStore();
  const { addToast } = useToastStore();

  const saved = isSaved(destination.id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave(destination.id);
    if (!saved) {
      addToast('success', 'Saved to Wishlist', `${destination.title} is now in your saved trips.`);
    } else {
      addToast('info', 'Removed from Wishlist', `${destination.title} removed.`);
    }
  };

  const handleQuickBook = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openBookingModal(destination);
  };

  return (
    <div 
      id={`destination-card-${destination.id}`}
      className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container with Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={destination.featuredImage}
          alt={destination.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-semibold rounded-lg border border-slate-200/80 shadow-xs">
              {destination.category}
            </span>
            {destination.discountPercentage && (
              <span className="px-2 py-0.5 bg-rose-600 text-white text-[11px] font-bold rounded-md shadow-xs">
                Save {destination.discountPercentage}%
              </span>
            )}
          </div>

          {/* Wishlist Heart */}
          <button
            onClick={handleToggleSave}
            className={`pointer-events-auto p-2 rounded-full backdrop-blur-md transition-all ${
              saved 
                ? 'bg-rose-500 text-white shadow-sm scale-110' 
                : 'bg-white/80 text-slate-600 hover:text-rose-500 hover:bg-white shadow-xs'
            }`}
            title={saved ? 'Remove from saved' : 'Save to wishlist'}
            aria-label="Toggle wishlist"
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Image Overlay: Duration & Group size */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-medium">
          <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-slate-200" />
            <span>{destination.durationDays} Days / {destination.durationDays - 1} N</span>
          </div>
          <div className="flex items-center gap-1 bg-white text-slate-900 font-bold px-2 py-1 rounded-lg shadow-xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{destination.rating}</span>
            <span className="text-[10px] font-normal text-slate-500">({destination.reviewsCount})</span>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{destination.city}, {destination.country}</span>
          </div>

          {/* Title */}
          <Link to={`/destinations/${destination.id}`} className="block mt-1 group-hover:text-slate-600 transition-colors">
            <h3 className="font-serif font-bold text-lg text-slate-900 leading-snug">
              {destination.title}
            </h3>
          </Link>

          {/* Tagline */}
          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
            {destination.tagline}
          </p>

          {/* Key highlights (if not compact) */}
          {!compact && destination.highlights && destination.highlights.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100 space-y-1">
              {destination.highlights.slice(0, 2).map((hl, i) => (
                <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                  <Check className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="truncate">{hl}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pricing and Action Buttons */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-slate-900">
                ${destination.pricePerPerson.toLocaleString()}
              </span>
              {destination.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ${destination.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Per Person · All-Inclusive</p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/destinations/${destination.id}`}
              className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              title="View Details"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={handleQuickBook}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
