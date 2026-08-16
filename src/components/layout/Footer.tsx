import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  Globe2,
  CheckCircle2
} from 'lucide-react';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaYoutube, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcAmex, 
  FaCcPaypal, 
  FaApplePay 
} from 'react-icons/fa';
import { useToastStore } from '../../store/useToastStore';

const InstagramIcon = FaInstagram as React.ElementType;
const FacebookIcon = FaFacebookF as React.ElementType;
const TwitterIcon = FaTwitter as React.ElementType;
const YoutubeIcon = FaYoutube as React.ElementType;
const VisaIcon = FaCcVisa as React.ElementType;
const MastercardIcon = FaCcMastercard as React.ElementType;
const AmexIcon = FaCcAmex as React.ElementType;
const PaypalIcon = FaCcPaypal as React.ElementType;
const ApplePayIcon = FaApplePay as React.ElementType;


export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { addToast } = useToastStore();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('error', 'Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setIsSubscribed(true);
    addToast('success', 'Subscribed!', 'You are now subscribed to our private travel journal and secret flash deals.');
    setNewsletterEmail('');
  };

  return (
    <footer id="main-site-footer" className="bg-white text-slate-600 pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Trust & Quality Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pb-12 border-b border-slate-200">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">100% Bonded Travel</h4>
              <p className="text-xs text-slate-500 mt-0.5">IATA & ATOL protected</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Best Price Guarantee</h4>
              <p className="text-xs text-slate-500 mt-0.5">Direct luxury hotel rates</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">24/7 VIP Concierge</h4>
              <p className="text-xs text-slate-500 mt-0.5">Real human trip support</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Eco-Conscious</h4>
              <p className="text-xs text-slate-500 mt-0.5">Certified eco-initiatives</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Compass className="w-4 h-4 stroke-[2.2]" />
              </div>
              <span className="tracking-tight text-lg font-bold text-slate-900">
                WANDERLUST
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
              Curating rare, transformative journeys to the world’s most breathtaking destinations. Handcrafted luxury itineraries with private guides, boutique stays, and seamless peace of mind.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                <TwitterIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Explore Journeys
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/destinations?category=Beach+%26+Island" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Beach & Island Escapes
                </Link>
              </li>
              <li>
                <Link to="/destinations?category=Mountain+%26+Trekking" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Alpine Treks & Chalets
                </Link>
              </li>
              <li>
                <Link to="/destinations?category=Cultural+%26+Heritage" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Cultural & Heritage Trails
                </Link>
              </li>
              <li>
                <Link to="/destinations?category=Wildlife+%26+Safari" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Serengeti & Big 5 Safaris
                </Link>
              </li>
              <li>
                <Link to="/destinations?category=Arctic+%26+Aurora" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Northern Lights Expeditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Company & Help
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/about" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Our Story & Mission
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Traveler Dashboard
                </Link>
              </li>
              <li>
                <Link to="/contact#faqs" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/about#sustainability" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Eco & Carbon Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              VIP Travel Dispatch
            </h4>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Receive secret flash upgrades, new destination launches, and bespoke itinerary guides.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {isSubscribed && (
                <p className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Security */}
        <div className="pt-8 mt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Wanderlust Expeditions Ltd. All rights reserved. Registered Travel Partner.</p>
          
          {/* Payment Icons */}
          <div className="flex items-center gap-3 text-slate-400 text-lg">
            <span className="text-[11px] text-slate-400 mr-1">Secured by:</span>
            <VisaIcon className="hover:text-slate-600 transition-colors" title="Visa" />
            <MastercardIcon className="hover:text-slate-600 transition-colors" title="Mastercard" />
            <AmexIcon className="hover:text-slate-600 transition-colors" title="American Express" />
            <PaypalIcon className="hover:text-slate-600 transition-colors" title="PayPal" />
            <ApplePayIcon className="hover:text-slate-600 text-xl transition-colors" title="Apple Pay" />
          </div>
        </div>
      </div>
    </footer>
  );
};
