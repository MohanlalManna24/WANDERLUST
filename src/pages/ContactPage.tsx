import React, { useState } from 'react';
import { contactApi } from '../api/contactApi';
import { FAQS } from '../data/mockData';
import { useToastStore } from '../store/useToastStore';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  Clock, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  CheckCircle2,
  Headphones
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast } = useToastStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Bespoke Trip Inquiry');
  const [inquiryType, setInquiryType] = useState<'general' | 'booking_help' | 'custom_tour' | 'partnership' | 'corporate'>('custom_tour');
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState<'email' | 'phone'>('email');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('error', 'Missing Information', 'Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await contactApi.sendMessage({
        name,
        email,
        phone,
        subject,
        inquiryType,
        message,
        preferredContact,
      });

      if (res.success) {
        setSubmittedSuccess(true);
        addToast('success', 'Message Dispatched!', res.message || 'We will get back to you shortly.');
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      addToast('error', 'Error Sending', 'Could not send message. Please try again or call our hotline.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* 1. HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
          <Headphones className="w-3.5 h-3.5 text-slate-700" />
          <span>24/7 Global VIP Concierge</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900">
          Let’s Plan Your Next Journey
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Whether you need assistance with an existing booking, private jet chartering, or bespoke group itineraries, our senior curators are at your service.
        </p>
      </div>

      {/* 2. MAIN CONTACT CHANNELS & FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left 5 Cols: Contact Information Cards */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-8 bg-white border border-slate-200/90 rounded-3xl space-y-6 shadow-xs">
            <h3 className="font-serif font-bold text-xl text-slate-900">Direct Concierge Desks</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">24/7 Worldwide Hotline</span>
                  <strong className="text-slate-900 text-sm block mt-0.5">+1 (800) 892-4920</strong>
                  <span className="text-emerald-600 text-[11px] font-medium">Average response: &lt; 30 seconds</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Dedicated Email</span>
                  <strong className="text-slate-900 text-sm block mt-0.5">concierge@wanderlust-luxury.com</strong>
                  <span className="text-slate-500 text-[11px]">Guaranteed response within 2 hours</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Global Headquarters</span>
                  <strong className="text-slate-900 text-sm block mt-0.5">Mayfair, London & 5th Ave, New York</strong>
                  <span className="text-slate-500 text-[11px]">By private appointment</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-1">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-slate-700" />
                Active Traveler In-Flight Support
              </span>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                If you are currently traveling and require emergency flight rerouting or hotel adjustments, mention your <strong>Booking Reference</strong> in your message for instant priority handling.
              </p>
            </div>
          </div>

        </div>

        {/* Right 7 Cols: Interactive Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 bg-white border border-slate-200/90 rounded-3xl shadow-xs space-y-6">
            
            <div>
              <h3 className="font-serif font-bold text-2xl text-slate-900">Send Us an Inquiry</h3>
              <p className="text-xs text-slate-500 mt-1">
                Fill out the details below and a Senior Expedition Curator will design your personalized travel proposal.
              </p>
            </div>

            {submittedSuccess ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-slate-900">Inquiry Dispatched Successfully</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you! Our Senior Concierge team has received your message and will contact you via your preferred channel within 2 hours.
                </p>
                <button
                  onClick={() => setSubmittedSuccess(false)}
                  className="mt-2 px-5 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-xs"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {/* Inquiry Type Chips */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-semibold block">Inquiry Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'custom_tour', label: 'Custom Tour' },
                      { id: 'booking_help', label: 'Booking Support' },
                      { id: 'general', label: 'General Inquiry' },
                      { id: 'corporate', label: 'Corporate & VIP' },
                      { id: 'partnership', label: 'Partnership' },
                    ].map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setInquiryType(t.id as any)}
                        className={`py-2 px-3 rounded-xl border text-center font-medium transition-colors ${
                          inquiryType === t.id
                            ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-semibold">Full Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alexander Wright"
                      required
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-slate-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 font-semibold">Email Address *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      required
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                {/* Phone & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-semibold">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-slate-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 font-semibold">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-slate-700 font-semibold">Your Travel Goals or Inquiry *</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us where you want to go, estimated dates, party size, and any special preferences..."
                    rows={4}
                    required
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl p-3 text-xs focus:outline-none focus:border-slate-900"
                  />
                </div>

                {/* Preferred Contact Method */}
                <div className="flex items-center gap-4 pt-1">
                  <span className="text-slate-500 font-medium">Preferred Contact Channel:</span>
                  <label className="flex items-center gap-1.5 text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="preferredContact"
                      checked={preferredContact === 'email'}
                      onChange={() => setPreferredContact('email')}
                      className="accent-slate-900"
                    />
                    <span>Email</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="preferredContact"
                      checked={preferredContact === 'phone'}
                      onChange={() => setPreferredContact('phone')}
                      className="accent-slate-900"
                    />
                    <span>Phone / WhatsApp</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Dispatching Message...' : 'Dispatch Message to Concierge'}</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

      {/* 3. INTERACTIVE FAQ ACCORDION SECTION */}
      <div id="faqs" className="space-y-6 pt-10 border-t border-slate-200">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Everything You Need to Know
          </h2>
          <p className="text-xs text-slate-500">
            Answers regarding bookings, cancellations, insurance, and custom routes.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = expandedFaq === i;
            return (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition-colors"
              >
                <button
                  onClick={() => setExpandedFaq(isOpen ? null : i)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="font-serif font-bold text-sm text-slate-900">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
