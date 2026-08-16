import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { destinationsApi } from '../api/destinationsApi';
import { Destination, Review } from '../types';
import { POPULAR_DESTINATIONS } from '../data/mockData';
import { DestinationCard } from '../components/common/DestinationCard';
import { useSavedStore } from '../store/useSavedStore';
import { useBookingStore } from '../store/useBookingStore';
import { useToastStore } from '../store/useToastStore';
import { useAuthStore } from '../store/useAuthStore';
import { 
  MapPin, 
  Clock, 
  Users, 
  Calendar, 
  Globe2, 
  Star, 
  Heart, 
  Share2, 
  Check, 
  X as XIcon, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  ShieldCheck, 
  ArrowLeft,
  MessageSquarePlus,
  Send
} from 'lucide-react';

export const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  
  // Review form modal
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewTripType, setReviewTripType] = useState<'Couple' | 'Solo' | 'Family' | 'Friends'>('Couple');

  const { isSaved, toggleSave } = useSavedStore();
  const { openBookingModal } = useBookingStore();
  const { addToast } = useToastStore();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        if (id) {
          const res = await destinationsApi.getById(id);
          if (res.success && res.data) {
            setDestination(res.data);
            setActiveImageIndex(0);
          }
        }
      } catch {
        // Fallback
        const found = POPULAR_DESTINATIONS.find((d) => d.id === id);
        if (found) setDestination(found);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 text-sm">Loading expedition itinerary...</p>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-slate-900">Expedition Not Found</h2>
        <p className="text-slate-500 text-sm">The journey you requested is currently unavailable or has expired.</p>
        <Link
          to="/destinations"
          className="inline-block px-6 py-3 bg-slate-900 text-white font-semibold text-xs rounded-xl hover:bg-slate-800 transition-colors shadow-xs"
        >
          Return to Destinations
        </Link>
      </div>
    );
  }

  const saved = isSaved(destination.id);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('success', 'Link Copied', 'Expedition URL copied to clipboard.');
    }
  };

  const handleToggleSave = () => {
    toggleSave(destination.id);
    if (!saved) {
      addToast('success', 'Saved to Wishlist', `${destination.title} saved.`);
    } else {
      addToast('info', 'Removed from Wishlist', `${destination.title} removed.`);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      addToast('error', 'Missing Comment', 'Please write a brief description of your experience.');
      return;
    }

    const newReview: Review = {
      id: `rev_${Date.now()}`,
      userName: user?.name || 'Verified Traveler',
      userAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      userLocation: user?.country || 'United States',
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: reviewComment,
      tripType: reviewTripType,
    };

    try {
      await destinationsApi.submitReview(destination.id, newReview);
      setDestination({
        ...destination,
        reviews: [newReview, ...destination.reviews],
        reviewsCount: destination.reviewsCount + 1,
      });
      setIsReviewModalOpen(false);
      setReviewComment('');
      addToast('success', 'Review Submitted', 'Thank you! Your verified feedback is live.');
    } catch {
      addToast('error', 'Submission Failed', 'Could not save review.');
    }
  };

  // Similar packages recommendations
  const similarDestinations = POPULAR_DESTINATIONS
    .filter((d) => d.id !== destination.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Top Breadcrumbs & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/destinations" className="hover:text-slate-900 transition-colors">Destinations</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate max-w-xs">{destination.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSave}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-all ${
              saved
                ? 'bg-rose-50 text-rose-600 border-rose-200'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-xs'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current text-rose-500' : ''}`} />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={handleShare}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold border border-slate-200 flex items-center gap-2 transition-colors shadow-xs"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Header Titles */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 bg-white border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg uppercase shadow-xs">
            {destination.category}
          </span>
          <div className="flex items-center gap-1 text-xs text-slate-900 font-bold">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{destination.rating}</span>
            <span className="text-slate-500 font-normal">({destination.reviewsCount} verified traveler reviews)</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{destination.city}, {destination.country}</span>
          </div>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
          {destination.title}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {destination.tagline}
        </p>
      </div>

      {/* Image Gallery Showcase */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 rounded-3xl overflow-hidden aspect-[16/9] max-h-[520px] bg-slate-100 border border-slate-200/80">
          {/* Main Large Active Image */}
          <div className="lg:col-span-2 relative bg-slate-200 overflow-hidden h-full">
            <img
              src={destination.images[activeImageIndex] || destination.featuredImage}
              alt={destination.title}
              className="w-full h-full object-cover animate-in fade-in duration-300"
            />
          </div>

          {/* Thumbnails Stack */}
          <div className="hidden lg:grid grid-rows-3 gap-3">
            {destination.images.slice(0, 3).map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImageIndex(i)}
                className={`relative overflow-hidden cursor-pointer rounded-xl bg-slate-100 border-2 transition-all ${
                  activeImageIndex === i ? 'border-slate-900 scale-[0.98]' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white border border-slate-200/90 rounded-3xl text-xs shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 block uppercase text-[10px] font-bold">Duration</span>
            <strong className="text-slate-900 text-sm">{destination.durationDays} Days / {destination.durationDays - 1} N</strong>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 block uppercase text-[10px] font-bold">Group Size</span>
            <strong className="text-slate-900 text-sm">Max {destination.maxGroupSize} Guests</strong>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 block uppercase text-[10px] font-bold">Best Season</span>
            <strong className="text-slate-900 text-sm">{destination.bestSeason}</strong>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 block uppercase text-[10px] font-bold">Languages</span>
            <strong className="text-slate-900 text-sm">{destination.languages.join(', ')}</strong>
          </div>
        </div>
      </div>

      {/* Main Layout: Itinerary & Inclusions on Left, Sticky Booking Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: Details, Highlights, Itinerary, Inclusions, Reviews */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-slate-900">The Journey Overview</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {destination.description}
            </p>
          </div>

          {/* Highlights List */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-slate-900">Expedition Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destination.highlights.map((hl, i) => (
                <div key={i} className="p-4 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-3 shadow-xs">
                  <div className="w-6 h-6 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-700 font-medium leading-relaxed">{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Day-by-Day Itinerary */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-slate-900">Day-by-Day Itinerary</h2>
              <span className="text-xs text-slate-500 font-semibold">{destination.itinerary.length} Days Planned</span>
            </div>

            <div className="space-y-3">
              {destination.itinerary.map((day) => {
                const isExpanded = expandedDay === day.day;
                return (
                  <div
                    key={day.day}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition-colors"
                  >
                    <button
                      onClick={() => setExpandedDay(isExpanded ? null : day.day)}
                      className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-lg">
                          Day {day.day}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-slate-900">{day.title}</h4>
                      </div>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3 text-xs">
                        <p className="text-slate-600 leading-relaxed">{day.description}</p>
                        
                        <div className="flex flex-wrap items-center gap-2 pt-2">
                          <span className="text-[11px] text-slate-400 font-semibold">Included Meals:</span>
                          {day.mealsIncluded.map((m, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[11px] font-medium">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions vs Exclusions */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-slate-900">What is Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Inclusions */}
              <div className="p-6 bg-emerald-50/50 border border-emerald-200/80 rounded-3xl space-y-3 shadow-xs">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-2">
                  <Check className="w-4 h-4 stroke-[3] text-emerald-600" />
                  <span>Complimentary Perks</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {destination.inclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-3 shadow-xs">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <XIcon className="w-4 h-4 text-rose-500 stroke-[3]" />
                  <span>Not Included</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-500">
                  {destination.exclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XIcon className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Reviews Section */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-slate-900">Guest Reviews & Ratings</h2>
                <p className="text-xs text-slate-500 mt-0.5">100% verified voyagers who completed this expedition.</p>
              </div>

              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Write Review</span>
              </button>
            </div>

            <div className="space-y-4">
              {destination.reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-white border border-slate-200/90 rounded-2xl space-y-3 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img src={rev.userAvatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200" />
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{rev.userName}</h4>
                        <span className="text-[11px] text-slate-500">{rev.userLocation} · {rev.tripType} Journey</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="text-[10px] text-slate-400">
                    Traveled in {rev.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Sticky Booking & Pricing Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-6">
            
            {/* Price Header */}
            <div>
              <span className="text-xs text-slate-500 block uppercase font-semibold">Special Package Rate</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-bold text-slate-900 font-serif">
                  ${destination.pricePerPerson.toLocaleString()}
                </span>
                {destination.originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    ${destination.originalPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-xs text-slate-500">/ person</span>
              </div>
              <p className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Only {destination.availableSlots} luxury slots left for this season
              </p>
            </div>

            {/* Quick Summary Pill */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Duration</span>
                <strong>{destination.durationDays} Days / {destination.durationDays - 1} Nights</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Free Cancellation</span>
                <strong className="text-emerald-700">Up to 30 days prior</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Earn Reward Points</span>
                <strong className="text-slate-900">+{destination.pricePerPerson * 2} pts</strong>
              </div>
            </div>

            {/* Main Book Button */}
            <button
              onClick={() => openBookingModal(destination)}
              id="detail-page-instant-book-btn"
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-2xl shadow-xs active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span>Reserve My Journey</span>
            </button>

            {/* Trust Points */}
            <div className="pt-2 space-y-2 text-xs text-slate-500 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                <span>Instant Confirmation & Official E-Ticket</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                <span>No Hidden Resort Surcharges</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                <span>24/7 Dedicated Concierge Support</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* SIMILAR RECOMMENDED EXPEDITIONS */}
      <div className="space-y-6 pt-12 border-t border-slate-200">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
          Other Journeys You May Love
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {similarDestinations.map((sim) => (
            <DestinationCard key={sim.id} destination={sim} />
          ))}
        </div>
      </div>

      {/* REVIEW SUBMISSION MODAL */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-serif font-bold text-lg text-slate-900">Write a Verified Review</h3>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-700 font-semibold block">Your Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1"
                    >
                      <Star className={`w-6 h-6 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-semibold block">Travel Party Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['Couple', 'Solo', 'Family', 'Friends'] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setReviewTripType(type)}
                      className={`py-2 rounded-xl border text-center font-medium ${
                        reviewTripType === type
                          ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-semibold block">Your Review & Highlights</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Describe the accommodations, transfers, guides, and memorable moments..."
                  rows={4}
                  required
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-3 focus:outline-none focus:border-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>Submit Verified Feedback</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
