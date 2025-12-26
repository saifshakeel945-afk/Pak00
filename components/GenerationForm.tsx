
import React from 'react';
import { ArtisticStyle, AspectRatio, GenerationParams } from '../types';
import { ARTISTIC_STYLES, ASPECT_RATIOS } from '../constants';

interface GenerationFormProps {
  params: GenerationParams;
  setParams: React.Dispatch<React.SetStateAction<GenerationParams>>;
  onGenerate: () => void;
  disabled: boolean;
}

const GenerationForm: React.FC<GenerationFormProps> = ({ params, setParams, onGenerate, disabled }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
          Video Description
        </label>
        <textarea
          value={params.description}
          onChange={(e) => setParams(prev => ({ ...prev, description: e.target.value }))}
          placeholder="A lone wanderer discovering a glowing monolith in a neon desert..."
          className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
          disabled={disabled}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
            Artistic Style
          </label>
          <select
            value={params.style}
            onChange={(e) => setParams(prev => ({ ...prev, style: e.target.value as ArtisticStyle }))}
            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            disabled={disabled}
          >
            {ARTISTIC_STYLES.map(style => (
              <option key={style} value={style} className="bg-gray-900">{style}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
            Aspect Ratio
          </label>
          <select
            value={params.aspectRatio}
            onChange={(e) => setParams(prev => ({ ...prev, aspectRatio: e.target.value as AspectRatio }))}
            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            disabled={disabled}
          >
            {ASPECT_RATIOS.map(ratio => (
              <option key={ratio.value} value={ratio.value} className="bg-gray-900">{ratio.label}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={disabled || !params.description.trim()}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 ${
          disabled || !params.description.trim()
            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] active:scale-[0.98]'
        }`}
      >
        <i className="fa-solid fa-wand-magic-sparkles"></i>
        <span>Generate Cinematic Video</span>
      </button>
    </div>
  );
};

export default GenerationForm;
