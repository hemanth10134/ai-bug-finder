import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Initializing Aether core...",
  "Analyzing DOM architecture...",
  "Simulating user interaction flows...",
  "Cross-referencing security protocols...",
  "Evaluating performance metrics...",
  "Compiling cognitive analysis...",
  "Reticulating splines...",
  "Generating actionable intelligence..."
];

const NeuralSpinner = () => (
    <svg className="h-24 w-24 text-sky-400" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <style>
        {`
            .neuron-path {
                animation: pulse 2s ease-in-out infinite;
            }
            @keyframes pulse {
                0%, 100% { stroke-opacity: 0.3; }
                50% { stroke-opacity: 1; }
            }
            .neuron-path:nth-child(2) { animation-delay: 0.2s; }
            .neuron-path:nth-child(3) { animation-delay: 0.4s; }
            .neuron-path:nth-child(4) { animation-delay: 0.6s; }
            .neuron-path:nth-child(5) { animation-delay: 0.8s; }
            .neuron-path:nth-child(6) { animation-delay: 1.0s; }
            .signal {
                fill: #67e8f9;
                animation: travel 2s ease-in-out infinite;
                r: 2;
            }
            @keyframes travel {
                from { motion-offset: 0%; }
                to { motion-offset: 100%; }
            }
            .signal:nth-child(8) { animation-delay: 0.2s; }
            .signal:nth-child(9) { animation-delay: 0.4s; }
            .signal:nth-child(10) { animation-delay: 0.6s; }
            .signal:nth-child(11) { animation-delay: 0.8s; }
            .signal:nth-child(12) { animation-delay: 1.0s; }
        `}
        </style>
        <g fill="none" stroke="currentColor" strokeWidth="2">
            <path className="neuron-path" d="M50 10 V 30 L 30 50 L 50 70 V 90"/>
            <path className="neuron-path" d="M50 10 L 70 30 L 70 70 L 50 90"/>
            <path className="neuron-path" d="M10 50 H 30"/>
            <path className="neuron-path" d="M90 50 H 70"/>
            <path className="neuron-path" d="M30 50 L 10 30"/>
            <path className="neuron-path" d="M30 50 L 10 70"/>
            
            <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M50 10 V 30 L 30 50 L 50 70 V 90"/>
            </circle>
            <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M50 10 L 70 30 L 70 70 L 50 90"/>
            </circle>
             <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M10 50 H 30"/>
            </circle>
             <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M90 50 H 70"/>
            </circle>
             <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M30 50 L 10 30"/>
            </circle>
             <circle className="signal">
                <animateMotion dur="2s" repeatCount="indefinite" path="M30 50 L 10 70"/>
            </circle>
        </g>
    </svg>
);


export const LoadingSpinner: React.FC = () => {
  const [message, setMessage] = useState(loadingMessages[0]);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = loadingMessages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        setKey(prevKey => prevKey + 1); // Reset animation
        return loadingMessages[nextIndex];
      });
    }, 2800);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 animate-fade-in" role="status" aria-label="Loading analysis">
        <NeuralSpinner />
      <p key={key} className="mt-6 text-lg text-slate-300 animate-fade-in">{message}</p>
      <p className="text-sm text-slate-500 mt-1">This may take a moment.</p>
    </div>
  );
};