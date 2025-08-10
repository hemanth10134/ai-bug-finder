import React from 'react';

export const AIIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className || "h-16 w-16 text-sky-400"}>
        <defs>
            <radialGradient id="aetherGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
            </radialGradient>
        </defs>
        <path d="M12 2a10 10 0 1 0 10 10" opacity="0.1"/>
        <circle cx="12" cy="12" r="10" stroke="url(#aetherGlow)" strokeWidth="2.5" />
        <path d="M12 3v1M12 20v1M21 12h-1M4 12H3M18.36 5.64l-.7.7M6.34 17.66l-.7.7" opacity="0.3"/>
        <path d="M9.5 14.5A2.5 2.5 0 0 1 7 12a2.5 2.5 0 0 1 2.5-2.5" />
        <path d="M14.5 9.5a2.5 2.5 0 0 1 2.5 2.5 2.5 2.5 0 0 1-2.5 2.5" />
        <path d="M12 7a2.5 2.5 0 0 1 2.5 2.5" />
        <path d="M12 17a2.5 2.5 0 0 1-2.5-2.5" />
        <path d="M9.5 9.5a2.5 2.5 0 0 1 0 5" />
        <path d="M14.5 9.5a2.5 2.5 0 0 0 0 5" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center animate-fade-in">
      <div className="flex items-center justify-center gap-4 mb-3">
        <AIIcon />
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-purple-400">
          Aether
        </h1>
      </div>
      <p className="text-slate-400 mt-2 text-lg">
        Unleashing AI to perfect your web experience.
      </p>
    </header>
  );
};