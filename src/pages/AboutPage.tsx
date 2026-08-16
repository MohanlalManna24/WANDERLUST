import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_STATS, TEAM_MEMBERS } from '../data/mockData';
import { 
  Compass, 
  Award, 
  ShieldCheck, 
  Globe2, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  Leaf,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO HEADER */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200/80 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
            <Compass className="w-3.5 h-3.5 text-slate-700" />
            <span>Our Journey & Purpose</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
            Crafting Transformative Expeditions Since 2018
          </h1>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Wanderlust was born out of a simple belief: true luxury is not just gold faucets—it is rare access, authentic human connection, and effortless peace of mind.
          </p>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white border border-slate-200/90 rounded-3xl shadow-xs">
          {COMPANY_STATS.map((stat, i) => (
            <div key={i} className="text-center space-y-1">
              <span className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                {stat.value}
              </span>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR STORY & PHILOSOPHY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Our Genesis</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-snug">
                Moving Beyond Generic Mass Tourism
              </h2>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed">
              Founded by former expedition guides and luxury hoteliers, Wanderlust set out to dismantle the crowded, opaque world of online travel aggregators. We spend months exploring every trail, testing every cliffside bed, and vetting regional culinary masters before any itinerary enters our catalog.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              When you travel with us, you are not a booking reference. You have a dedicated regional concierge on call 24/7, direct private transfers waiting at every runway, and access to private temples and estates closed to the public.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Direct Boutique Contracts</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>100% Carbon Offset Included</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>Zero Hidden Fees Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                <span>ATOL & IATA Bonded Protection</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-sm border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80"
                alt="Wanderlust Expedition Trail"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg max-w-xs hidden sm:block">
              <p className="text-xs text-slate-400 font-bold uppercase">Our Promise</p>
              <p className="text-xs text-slate-800 font-medium mt-1">"We only sell journeys we have personally walked, loved, and perfected."</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Guiding Principles</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            The Pillars of Our Craft
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-white border border-slate-200/90 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Unrivaled Quality</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every hotel suite, private yacht, and tasting menu is audited against rigorous luxury standards.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200/90 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-slate-900" id="sustainability">Sustainable Eco-Travel</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We reinvest 5% of all expedition profits into local wildlife conservation and habitat protection.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200/90 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Absolute Safety</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Comprehensive global insurance, 24/7 medical evacuation coverage, and vetted local security details.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200/90 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Human Heart</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No robotic automated chatbots when you need help—real passionate travel concierges assist you instantly.
            </p>
          </div>
        </div>
      </section>

      {/* 5. MEET OUR EXPEDITION LEADERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Our Curators</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Meet the Expedition Specialists
          </h2>
          <p className="text-xs text-slate-500">
            Seasoned explorers and former expedition leaders behind every handcrafted route.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, i) => (
            <div key={i} className="bg-white border border-slate-200/90 rounded-3xl p-5 text-center space-y-4 shadow-xs hover:border-slate-300 transition-colors">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-slate-100">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-base text-slate-900">{member.name}</h4>
                <p className="text-xs font-semibold text-slate-500">{member.role}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 bg-white border border-slate-200/90 rounded-3xl text-center space-y-6 shadow-xs">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Experience the Wanderlust Difference
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Book your next luxury voyage with complete confidence or speak to our travel curators today.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/destinations"
              className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-all"
            >
              Browse Expeditions
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition-all"
            >
              Contact Specialists
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
