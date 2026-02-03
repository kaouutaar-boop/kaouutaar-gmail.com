import React from 'react';
import { TRANSLATIONS } from '../constants';
import { ScanEye, GraduationCap, Languages } from 'lucide-react';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, language, setLanguage }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  return (
    <div className={`flex flex-col min-h-screen font-sans bg-slate-50 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg text-white">
                <ScanEye size={24} />
              </div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {t.headerTitle}
              </h1>
            </div>
            
            {/* Language Selector */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg self-start md:self-auto">
              <button 
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${language === 'fr' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-500'}`}
              >
                FR
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${language === 'en' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-500'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('ar')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${language === 'ar' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-500'}`}
              >
                عربي
              </button>
            </div>
          </div>
          
          <p className={`text-sm text-slate-600 leading-relaxed max-w-3xl border-indigo-500 italic ${isRtl ? 'border-r-4 pr-4' : 'border-l-4 pl-4'}`}>
            {t.headerDesc}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-5xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-auto border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-3 text-center">
            <GraduationCap size={20} className="text-indigo-400" />
            <p className="text-sm font-medium">
                {t.footer}
            </p>
        </div>
      </footer>
    </div>
  );
};