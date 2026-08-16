import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingStore } from '../../store/useBookingStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useToastStore } from '../../store/useToastStore';
import { AVAILABLE_ADDONS } from '../../data/mockData';
import { BookingAddon } from '../../types';
import { 
  X, 
  Check, 
  Calendar, 
  Users, 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  Plane, 
  ChevronRight, 
  ChevronLeft,
  ArrowRight,
  QrCode,
  Download,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal, FaApplePay } from 'react-icons/fa';

const VisaIcon = FaCcVisa as React.ElementType;
const MastercardIcon = FaCcMastercard as React.ElementType;
const AmexIcon = FaCcAmex as React.ElementType;
const PaypalIcon = FaCcPaypal as React.ElementType;
const ApplePayIcon = FaApplePay as React.ElementType;


export const BookingModal: React.FC = () => {
  const { isBookingModalOpen, selectedDestination, closeBookingModal, createBooking, isLoading } = useBookingStore();
  const { user, isAuthenticated } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  
  // Form state
  const [departureDate, setDepartureDate] = useState('2026-10-15');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<BookingAddon[]>([AVAILABLE_ADDONS[0]]);
  
  const [leadName, setLeadName] = useState(user?.name || 'Alexander Wright');
  const [leadEmail, setLeadEmail] = useState(user?.email || 'alex.wright@wanderlust.com');
  const [leadPhone, setLeadPhone] = useState(user?.phone || '+1 (555) 389-4920');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'PayPal' | 'Apple Pay'>('Credit Card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8842');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('742');
  
  const [confirmedBookingRef, setConfirmedBookingRef] = useState<string | null>(null);

  if (!isBookingModalOpen || !selectedDestination) return null;

  // Calculate return date
  const departureObj = new Date(departureDate);
  const returnObj = new Date(departureObj);
  returnObj.setDate(departureObj.getDate() + selectedDestination.durationDays);
  const returnDateStr = returnObj.toISOString().split('T')[0];

  // Price calculations
  const basePriceTotal = (adults * selectedDestination.pricePerPerson) + (children * selectedDestination.pricePerPerson * 0.7);
  const addonsTotal = selectedAddons.reduce((acc, a) => acc + a.price, 0) * (adults + children);
  const finalTotalPrice = Math.round(basePriceTotal + addonsTotal);

  const toggleAddon = (addon: typeof AVAILABLE_ADDONS[0]) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleNextStep = () => {
    if (step === 3) {
      if (!leadName || !leadEmail) {
        addToast('error', 'Missing Information', 'Please provide lead traveler name and email.');
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, 5) as any);
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1) as any);
  };

  const handleConfirmAndPay = async () => {
    const bookingPayload = {
      userId: user?.id || 'usr_guest',
      destinationId: selectedDestination.id,
      destinationTitle: selectedDestination.title,
      destinationCountry: selectedDestination.country,
      destinationImage: selectedDestination.featuredImage,
      departureDate,
      returnDate: returnDateStr,
      adults,
      children,
      basePrice: basePriceTotal,
      totalPrice: finalTotalPrice,
      selectedAddons,
      specialRequests,
      status: 'confirmed' as const,
      paymentMethod,
      paymentStatus: 'Paid' as const,
      leadTraveler: {
        fullName: leadName,
        email: leadEmail,
        phone: leadPhone,
      },
    };

    const result = await createBooking(bookingPayload);

    if (result) {
      setConfirmedBookingRef(result.bookingReference);
      setStep(5);
      addToast('success', 'Booking Confirmed!', `Your reservation (${result.bookingReference}) is secured.`);
    } else {
      addToast('error', 'Booking Error', 'Could not complete reservation. Please try again.');
    }
  };

  const handleGoToDashboard = () => {
    closeBookingModal();
    setStep(1);
    navigate('/dashboard?tab=bookings');
  };

  return (
    <div 
      id="travel-booking-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto"
    >
      <div 
        id="travel-booking-modal-content"
        className="relative w-full max-w-2xl bg-white border border-slate-200/90 rounded-3xl shadow-2xl overflow-hidden my-8"
      >
        {/* Header with Background Thumbnail */}
        <div className="relative p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={selectedDestination.featuredImage} 
              alt={selectedDestination.title}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-200" 
            />
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Step {step} of {step === 5 ? '5 - Complete' : '4'}
              </span>
              <h3 className="font-serif font-bold text-lg text-slate-900 line-clamp-1">
                {selectedDestination.title}
              </h3>
              <p className="text-xs text-slate-500">
                {selectedDestination.durationDays} Days · {selectedDestination.city}, {selectedDestination.country}
              </p>
            </div>
          </div>

          <button
            onClick={closeBookingModal}
            className="p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1">
          <div 
            className="bg-slate-900 h-full transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {/* Modal Body / Steps */}
        <div className="p-6">
          
          {/* STEP 1: Dates & Guests */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Select Dates & Party Size</h4>
                <p className="text-xs text-slate-500">
                  Pick your preferred departure. All packages include flexible rescheduling up to 30 days prior.
                </p>
              </div>

              {/* Date Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-800" />
                    Departure Date
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-800" />
                    Return Date (Calculated)
                  </label>
                  <div className="px-3 py-2 bg-white border border-slate-200 text-slate-900 rounded-xl text-sm font-medium">
                    {returnDateStr} ({selectedDestination.durationDays} Days)
                  </div>
                </div>
              </div>

              {/* Guests Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-slate-900">Adults (18+)</span>
                    <p className="text-xs text-slate-500">${selectedDestination.pricePerPerson} per traveler</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-slate-900 w-4 text-center">{adults}</span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-slate-900">Children (2-17)</span>
                    <p className="text-xs text-slate-500">30% youth discount</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-slate-900 w-4 text-center">{children}</span>
                    <button
                      onClick={() => setChildren(children + 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Add-ons & Protection */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Curated Travel Enhancements</h4>
                <p className="text-xs text-slate-500">
                  Select optional VIP extras to personalize your expedition.
                </p>
              </div>

              <div className="space-y-3">
                {AVAILABLE_ADDONS.map((addon) => {
                  const isChecked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-4 ${
                        isChecked
                          ? 'bg-slate-50 border-slate-900 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center border transition-colors ${
                          isChecked ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{addon.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{addon.description}</p>
                        </div>
                      </div>

                      <span className="text-sm font-bold text-slate-900 shrink-0">
                        +${addon.price}/person
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Lead Traveler Details */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Lead Traveler Information</h4>
                <p className="text-xs text-slate-500">
                  Required for flight manifests, boutique room reservation vouchers, and emergency contact.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Full Name (as in Passport)</label>
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Email Address (for E-Tickets)</label>
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Mobile Phone</label>
                  <input
                    type="tel"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Traveler Reward Membership</label>
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl font-medium flex items-center justify-between">
                    <span>{user?.tier || 'Gold'} Tier</span>
                    <span className="text-xs text-slate-500">+1,850 pts earned</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Special Dietary or Room Requests</label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g., Honeymoon anniversary champagne, gluten-free meals, quiet upper-floor suite..."
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl p-3 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Payment Simulation */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Confirm Reservation & Payment</h4>
                <p className="text-xs text-slate-500">
                  Bank-grade 256-bit SSL encrypted checkout. No hidden resort fees.
                </p>
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Credit Card')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'Credit Card'
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs font-semibold">Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('PayPal')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'PayPal'
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <PaypalIcon className="w-5 h-5 text-sky-400" />
                  <span className="text-xs font-semibold">PayPal</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Apple Pay')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'Apple Pay'
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <ApplePayIcon className="w-6 h-6" />
                  <span className="text-xs font-semibold">Apple Pay</span>
                </button>
              </div>

              {/* Card Inputs */}
              {paymentMethod === 'Credit Card' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs text-slate-700">
                      <span>Card Number</span>
                      <div className="flex gap-1 text-base text-slate-400">
                        <VisaIcon />
                        <MastercardIcon />
                        <AmexIcon />
                      </div>
                    </div>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900 font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-xs text-slate-700">Expiry (MM/YY)</span>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-slate-700">CVV / CVC</span>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        maxLength={4}
                        className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-900 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Summary Pill */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Base Package ({adults} Adults{children > 0 ? `, ${children} Children` : ''})</span>
                  <span className="font-semibold text-slate-800">${basePriceTotal.toLocaleString()}</span>
                </div>
                {selectedAddons.length > 0 && (
                  <div className="flex justify-between text-slate-500">
                    <span>Add-ons & Travel Protection ({selectedAddons.length})</span>
                    <span className="font-semibold text-slate-800">+${addonsTotal.toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline text-sm">
                  <span className="font-bold text-slate-900">Total Amount Due</span>
                  <span className="text-xl font-bold text-slate-900">${finalTotalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Instant Booking Confirmation */}
          {step === 5 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                  Reservation Confirmed & Paid
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                  Pack Your Bags, Traveler!
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                  Booking Reference: <strong className="text-slate-900 font-mono">{confirmedBookingRef || 'WND-2026-9812'}</strong>. 
                  A confirmation packet with your digital boarding pass has been sent to <strong>{leadEmail}</strong>.
                </p>
              </div>

              {/* Visual E-ticket Mini Card */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-w-md mx-auto text-left space-y-3 shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <span className="text-xs font-semibold text-slate-900">{selectedDestination.title}</span>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-md border border-emerald-200">
                    CONFIRMED
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Departure</span>
                    <strong className="text-slate-900">{departureDate}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Party</span>
                    <strong className="text-slate-900">{adults} Adults{children > 0 ? `, ${children} Children` : ''}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <QrCode className="w-4 h-4 text-slate-900" />
                    <span>Scan at Check-in</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">${finalTotalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleGoToDashboard}
                  className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center justify-center gap-2 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>View in Traveler Dashboard</span>
                </button>
                
                <button
                  onClick={closeBookingModal}
                  className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls (Steps 1 to 4) */}
        {step < 5 && (
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors flex items-center gap-1 shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <div className="text-xs text-slate-500">
                Total: <strong className="text-slate-900 text-sm font-semibold">${finalTotalPrice.toLocaleString()}</strong>
              </div>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmAndPay}
                disabled={isLoading}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isLoading ? 'Processing Payment...' : `Authorize & Pay $${finalTotalPrice.toLocaleString()}`}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
