import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Square, Radio } from 'lucide-react';

export default function AudioBroadcastPlayer({ text, language = "ta-IN", title = "Emergency Broadcast Voice" }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert("Speech synthesis is not supported in this browser.");
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-cyan-500/30">
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isPlaying ? 'bg-rose-500/20 text-rose-400 animate-pulse' : 'bg-cyan-500/20 text-cyan-400'}`}>
          <Radio className="w-4 h-4" />
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-200">{title}</div>
          <div className="text-[10px] text-slate-400">{language === 'ta-IN' ? 'Tamil Regional Synthesizer' : 'English Warning Stream'}</div>
        </div>
      </div>
      <button
        onClick={speak}
        className={`px-3 py-1.5 rounded text-xs font-medium flex items-center space-x-1.5 transition-all ${
          isPlaying 
            ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/50' 
            : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/40'
        }`}
      >
        {isPlaying ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop Audio</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            <span>Play Audio Alert</span>
          </>
        )}
      </button>
    </div>
  );
}
