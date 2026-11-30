import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowLeft, Home, Phone } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F8FAFC] px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs space-y-5">
        <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-[#0A192F] mx-auto">
          <Scale className="w-7 h-7" />
        </div>

        <div>
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest">
            Error 404
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-900 mt-1">
            Page Not Found
          </h1>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            The legal page or directory link you were looking for does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A192F] hover:bg-[#102A4C] text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-amber-400" />
            <span>Return to Home</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-slate-500" />
            <span>Contact Office</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
