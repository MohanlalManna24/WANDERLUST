import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">
            404 Error · Page Off the Map
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Uncharted Territory
          </h1>
          <p className="text-xs text-stone-400 leading-relaxed">
            The page or expedition coordinate you are looking for has been moved, archived, or does not exist.
          </p>
        </div>

        <div className="flex justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/destinations"
            className="px-6 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs rounded-xl transition-all"
          >
            Explore Catalog
          </Link>
        </div>
      </div>
    </div>
  );
};
