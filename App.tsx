
import React, { useState, useEffect } from 'react';
import { ArtisticStyle, AspectRatio, GenerationParams, VideoGenerationState } from './types';
import { generateVideoContent } from './services/geminiService';
import Header from './components/Header';
import GenerationForm from './components/GenerationForm';
import LoadingProgress from './components/LoadingProgress';

const App: React.FC = () => {
  const [isKeySelected, setIsKeySelected] = useState<boolean>(false);
  const [params, setParams] = useState<GenerationParams>({
    description: '',
    style: 'Cinematic Photorealistic',
    aspectRatio: '16:9'
  });
  const [state, setState] = useState<VideoGenerationState>({
    videoUrl: null,
    isLoading: false,
    error: null,
    statusMessage: ''
  });

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setIsKeySelected(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setIsKeySelected(true); // Proceed assuming selection success as per guidelines
    }
  };

  const handleGenerate = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null, videoUrl: null, statusMessage: 'Connecting...' }));
    
    try {
      const url = await generateVideoContent(params, (status) => {
        setState(prev => ({ ...prev, statusMessage: status }));
      });
      setState(prev => ({ ...prev, videoUrl: url, isLoading: false }));
    } catch (err: any) {
      let errorMessage = "An unexpected error occurred during generation.";
      if (err.message?.includes("Requested entity was not found")) {
        errorMessage = "API project not found or billing not enabled. Please re-select a valid API key.";
        setIsKeySelected(false);
      }
      setState(prev => ({ ...prev, error: errorMessage, isLoading: false }));
    }
  };

  if (!isKeySelected) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full space-y-8 glass-panel p-10 rounded-3xl border-blue-500/20 shadow-2xl">
          <div className="w-20 h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto">
            <i className="fa-solid fa-key text-4xl text-blue-400"></i>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">Access Required</h1>
            <p className="text-gray-400 leading-relaxed">
              DreamStream AI requires a valid Google Gemini API key from a paid GCP project to power the Veo 3 video generation model.
            </p>
          </div>
          <div className="pt-4">
            <button
              onClick={handleSelectKey}
              className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20"
            >
              Select Paid API Key
            </button>
            <p className="mt-4 text-xs text-gray-500">
              Need help? Review the{' '}
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                className="text-blue-400 hover:underline"
              >
                billing documentation
              </a>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 pb-20">
      <Header />

      <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form */}
        <div className="lg:col-span-5 space-y-6">
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
              <span className="w-2 h-6 bg-blue-500 rounded-full inline-block"></span>
              <span>Creation Studio</span>
            </h2>
            <GenerationForm
              params={params}
              setParams={setParams}
              onGenerate={handleGenerate}
              disabled={state.isLoading}
            />
          </section>

          {state.error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-start space-x-3">
              <i className="fa-solid fa-circle-exclamation mt-1"></i>
              <span>{state.error}</span>
            </div>
          )}
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-7">
          <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
            <span className="w-2 h-6 bg-purple-500 rounded-full inline-block"></span>
            <span>Screen Room</span>
          </h2>
          
          <div className="min-h-[500px] flex flex-col items-center justify-center">
            {state.isLoading ? (
              <LoadingProgress status={state.statusMessage} />
            ) : state.videoUrl ? (
              <div className="w-full space-y-6 animate-in fade-in duration-700">
                <div className={`relative w-full rounded-2xl overflow-hidden glass-panel ${params.aspectRatio === '9:16' ? 'max-w-sm mx-auto' : ''}`}>
                  <video
                    src={state.videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full h-auto block"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-white flex items-center space-x-2 border border-white/10">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>1080p Render</span>
                  </div>
                </div>
                
                <div className="glass-panel p-6 rounded-2xl">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">Generation Details</h3>
                    <a 
                      href={state.videoUrl} 
                      download="dreamstream-gen.mp4"
                      className="text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-2 text-sm"
                    >
                      <i className="fa-solid fa-download"></i>
                      <span>Save Video</span>
                    </a>
                  </div>
                  <div className="space-y-2 text-sm text-gray-400 leading-relaxed italic">
                    &quot;{params.description}&quot;
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] uppercase font-bold text-gray-400">{params.style}</span>
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] uppercase font-bold text-gray-400">{params.aspectRatio} Ratio</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center justify-center p-12 text-center glass-panel rounded-3xl border-dashed border-2 border-white/10 opacity-60">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <i className="fa-solid fa-clapperboard text-4xl text-gray-500"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-300">No content generated yet</h3>
                <p className="text-gray-500 max-w-sm">
                  Your cinematic vision will appear here after you click the generate button.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 mt-20 text-center border-t border-white/5 pt-10">
        <p className="text-gray-600 text-sm">
          Powered by Google Veo 3.1 &bull; Cinematic Video Intelligence
        </p>
      </footer>
    </div>
  );
};

export default App;
