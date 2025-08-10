import React, { useState, useCallback } from 'react';
import { Header, AIIcon } from './components/Header';
import { UrlInputForm } from './components/UrlInputForm';
import { BugReport } from './components/BugReport';
import { LoadingSpinner } from './components/LoadingSpinner';
import { analyzeWebsiteForBugs } from './services/geminiService';
import type { BugReportData } from './types';

const App: React.FC = () => {
  const [bugReport, setBugReport] = useState<BugReportData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string>('');

  const handleAnalysis = useCallback(async (url: string) => {
    if (!url) {
      setError('Please enter a valid URL.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setBugReport(null);
    setCurrentUrl(url);

    try {
      const report = await analyzeWebsiteForBugs(url);
      setBugReport(report);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : 'An unknown error occurred. Please check the console and ensure your API key is configured.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const getInitialMessage = () => {
      return (
          <div className="text-center max-w-2xl mx-auto mt-16 p-8 glass-card rounded-2xl animate-fade-in-up">
              <div className="flex justify-center items-center mb-6">
                <AIIcon className="h-28 w-28 text-sky-400" />
              </div>
              <h2 className="text-3xl font-bold text-slate-100">Welcome to Aether</h2>
              <p className="max-w-xl mx-auto mt-3 text-lg text-slate-400">
                  Provide a URL and I will perform a deep analysis of your website, identifying potential issues and providing actionable intelligence to perfect your web experience.
              </p>
          </div>
      );
  }

  return (
    <div className="min-h-screen font-sans">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        <main className="mt-10 md:mt-12">
          <UrlInputForm onSubmit={handleAnalysis} isLoading={isLoading} />
          {error && (
            <div className="mt-6 p-4 glass-card border border-red-500/50 text-red-300 rounded-lg text-center animate-fade-in">
              <p><strong>Analysis Failed:</strong> {error}</p>
            </div>
          )}
          <div className="mt-12">
            {isLoading && <LoadingSpinner />}
            {!isLoading && !error && bugReport && <BugReport report={bugReport} url={currentUrl} />}
            {!isLoading && !error && !bugReport && getInitialMessage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;