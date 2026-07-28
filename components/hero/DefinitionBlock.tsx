"use client";

import { Volume2 } from "lucide-react";
import { useCallback } from "react";

export function DefinitionBlock() {
  const playPronunciation = useCallback(() => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance("kortfolio");
      utterance.lang = "en-GB";
      utterance.rate = 0.7;
      utterance.pitch = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return (
    <div className="font-mono text-sm md:text-base space-y-2 select-none">
      <div className="flex items-center gap-3 group">
        <button
          onClick={playPronunciation}
          className="p-2 rounded-full border border-neutral-700 hover:border-kort-red hover:text-kort-red transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-kort-red/50"
          aria-label="Play pronunciation of Kortfolio"
        >
          <Volume2 size={16} strokeWidth={1.5} />
        </button>
        <span className="font-bold text-kort-white tracking-wide">
          kortfolio
        </span>
      </div>

      <div className="pl-[3.25rem] text-neutral-500 text-sm tracking-wider">
        /kɔːtˈfəʊliəʊ/
      </div>

      <div className="pl-[3.25rem] text-neutral-400 max-w-sm leading-relaxed text-sm">
        <span className="text-neutral-500 italic">n.</span>{" "}
        <span className="font-bold text-kort-blue">{"Kwazi Ngidi's"}</span>{" "}
        portfolio wich is a digital experience merging professional engineering
        craft with unbridled kreative vision. Not a resume, but an immersive
        narrative.
      </div>
    </div>
  );
}
