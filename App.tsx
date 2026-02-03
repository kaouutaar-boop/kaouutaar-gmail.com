import React, { useState, useRef } from 'react';
import { Layout } from './components/Layout';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { analyzeScreenshot } from './services/geminiService';
import { Upload, X, Loader2, Image as ImageIcon, Sparkles, ScanEye, CheckSquare } from 'lucide-react';
import { AnalysisState, Language } from './types';
import { ANALYSIS_MODULES, TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('fr');
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
    imagePreview: null,
  });
  const [context, setContext] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [selectedModules, setSelectedModules] = useState<string[]>(
    ANALYSIS_MODULES.filter(m => m.default).map(m => m.id)
  );
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get current translations based on language
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, imagePreview: reader.result as string, error: null, result: null }));
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const clearImage = () => {
    setFile(null);
    setState(prev => ({ ...prev, imagePreview: null, result: null, error: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const toggleModule = (id: string) => {
    setSelectedModules(prev => {
      if (prev.includes(id)) {
        return prev.filter(m => m !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleAnalyze = async () => {
    if (!file || !state.imagePreview) return;

    if (selectedModules.length === 0) {
      setState(prev => ({ ...prev, error: t.errorSelect }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const resultMarkdown = await analyzeScreenshot(
        state.imagePreview, 
        file.type,
        context,
        selectedModules,
        language
      );
      
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        result: { markdown: resultMarkdown } 
      }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: err.message || "Une erreur inconnue est survenue." 
      }));
    }
  };

  return (
    <Layout language={language} setLanguage={setLanguage}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Upload size={20} className="text-indigo-600" />
              {t.step1}
            </h2>
            
            {!state.imagePreview ? (
              <div 
                className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 hover:border-indigo-400 transition-colors group"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ImageIcon size={32} />
                </div>
                <p className="text-slate-700 font-medium">{t.uploadPlaceholder}</p>
                <p className="text-xs text-slate-400 mt-2">{t.uploadSubtext}</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 group">
                <img 
                  src={state.imagePreview} 
                  alt="Preview" 
                  className="w-full h-auto object-cover max-h-[400px]"
                />
                <button 
                  onClick={clearImage}
                  className={`absolute top-2 ${isRtl ? 'left-2' : 'right-2'} p-1.5 bg-black/50 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-colors`}
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <CheckSquare size={20} className="text-indigo-600" />
                {t.step2}
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {ANALYSIS_MODULES.map((module) => (
                  <label 
                    key={module.id} 
                    className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedModules.includes(module.id) 
                        ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input 
                      type="checkbox"
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                      checked={selectedModules.includes(module.id)}
                      onChange={() => toggleModule(module.id)}
                    />
                    <span className={`mx-3 text-sm font-medium ${selectedModules.includes(module.id) ? 'text-indigo-900' : 'text-slate-700'}`}>
                      {t.modules[module.id]}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="context" className="block text-sm font-medium text-slate-700 mb-2">
                {t.step3}
              </label>
              <textarea
                id="context"
                rows={3}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm p-3 border resize-none"
                placeholder={t.contextPlaceholder}
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!state.imagePreview || state.isLoading || selectedModules.length === 0}
              className={`w-full mt-6 py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-md ${
                !state.imagePreview || state.isLoading || selectedModules.length === 0
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
              }`}
            >
              {state.isLoading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  {t.analyzing}
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  {t.analyzeBtn}
                </>
              )}
            </button>
            
            {state.error && (
               <div className="mt-4 p-4 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                 {state.error}
               </div>
            )}
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7">
           {state.result ? (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <ScanEye size={18} className="text-indigo-600"/>
                    {t.reportTitle}
                  </h3>
                  <span className="text-xs font-mono text-slate-400 uppercase">{t.generatedBy}</span>
                </div>
                <div className={`p-8 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <MarkdownRenderer content={state.result.markdown} />
                </div>
             </div>
           ) : (
             <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200 p-8">
                {state.isLoading ? (
                  <div className="text-center space-y-4">
                    <Loader2 size={48} className="animate-spin text-indigo-400 mx-auto" />
                    <p className="text-lg font-medium text-slate-600">{t.analyzing}</p>
                    <p className="text-sm max-w-xs mx-auto">Gemini...</p>
                  </div>
                ) : (
                  <>
                    <ScanEye size={64} className="mb-4 opacity-20" />
                    <p className="text-lg font-medium">{t.waitingTitle}</p>
                    <p className="text-sm text-center">{t.waitingDesc}</p>
                  </>
                )}
             </div>
           )}
        </div>
      </div>
    </Layout>
  );
};

export default App;