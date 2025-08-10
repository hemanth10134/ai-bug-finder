
import React, { useMemo } from 'react';
import { Severity } from '../types';
import type { BugReportData, Bug } from '../types';

const severityConfig: { [key in Severity]: { ring: string, text: string, bg: string, glow: string } } = {
  [Severity.Critical]: { ring: 'text-red-500', text: 'text-red-400', bg: 'bg-red-500/10', glow: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]' },
  [Severity.High]: { ring: 'text-orange-500', text: 'text-orange-400', bg: 'bg-orange-500/10', glow: 'hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]' },
  [Severity.Medium]: { ring: 'text-yellow-400', text: 'text-yellow-300', bg: 'bg-yellow-400/10', glow: 'hover:shadow-[0_0_20px_rgba(250,204,21,0.25)]' },
  [Severity.Low]: { ring: 'text-sky-400', text: 'text-sky-300', bg: 'bg-sky-400/10', glow: 'hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]' },
  [Severity.Informational]: { ring: 'text-slate-400', text: 'text-slate-300', bg: 'bg-slate-400/10', glow: 'hover:shadow-[0_0_20px_rgba(148,163,184,0.2)]' },
};

const RecommendationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-sky-300 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5l-5 8.5a1 1 0 001.734 1l5-8.5A1 1 0 0010 7z" clipRule="evenodd" />
    </svg>
);

const BugItem: React.FC<{ bug: Bug }> = ({ bug }) => (
  <div className={`glass-card rounded-xl overflow-hidden transition-all duration-300 ${severityConfig[bug.severity]?.glow}`}>
    <div className="p-5">
        <div className="flex justify-between items-start gap-4 mb-3">
            <h4 className="font-bold text-lg text-slate-100 flex-grow">{bug.title}</h4>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${severityConfig[bug.severity]?.bg} ${severityConfig[bug.severity]?.text}`}>
                {bug.severity}
            </span>
        </div>
        <p className="text-slate-400 text-sm mb-4 leading-relaxed">{bug.description}</p>
        <div className="mt-4 pt-4 border-t border-slate-700/50">
            <h5 className="flex items-center text-sm font-semibold text-sky-300 mb-2">
                <RecommendationIcon />
                Actionable Intelligence
            </h5>
            <p className="text-slate-300 text-sm pl-7">{bug.recommendation}</p>
        </div>
    </div>
  </div>
);

const CategorySection: React.FC<{ title: string; bugs: Bug[]; icon: React.ReactNode }> = ({ title, bugs, icon }) => {
    if (!bugs || bugs.length === 0) return null;

    return (
        <div className="mb-12">
            <div className="flex items-center mb-6">
                <div className="text-sky-400 mr-4 p-3 glass-card rounded-lg">{icon}</div>
                <h3 className="text-2xl font-bold text-slate-100">{title}</h3>
                <span className="ml-4 bg-slate-700 text-slate-300 text-sm font-bold px-3 py-1 rounded-full">{bugs.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bugs.map((bug, index) => (
                    <BugItem key={index} bug={bug} />
                ))}
            </div>
        </div>
    );
};

const DonutChart: React.FC<{ severity: Severity, count: number, total: number }> = ({ severity, count, total }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = total > 0 ? circumference - (count / total) * circumference : circumference;
    const config = severityConfig[severity];

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative h-20 w-20">
                <svg className="h-full w-full transform -rotate-90" viewBox="0 0 80 80">
                    <circle className="text-slate-700/50" strokeWidth="8" stroke="currentColor" fill="transparent" r={radius} cx="40" cy="40" />
                    <circle
                        className={config.ring}
                        strokeWidth="8"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="40"
                        cy="40"
                        style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
                    />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">{count}</span>
            </div>
            <span className={`font-semibold text-sm ${config.text}`}>{severity}</span>
        </div>
    );
}

const ReportSummary: React.FC<{ report: BugReportData }> = ({ report }) => {
    const summary = useMemo(() => {
        const allBugs = [
            ...(report.ui_ux_bugs || []), 
            ...(report.functional_bugs || []), 
            ...(report.performance_issues || []), 
            ...(report.security_vulnerabilities || []),
            ...(report.usability_bugs || []),
            ...(report.compatibility_bugs || []),
            ...(report.content_bugs || []),
        ];
        const counts = allBugs.reduce((acc, bug) => {
            acc[bug.severity] = (acc[bug.severity] || 0) + 1;
            return acc;
        }, {} as { [key in Severity]: number });
        return { total: allBugs.length, counts };
    }, [report]);

    if (summary.total === 0) {
        return (
            <div className="mb-8 p-8 glass-card rounded-2xl text-center animate-fade-in-up">
                 <div className="flex justify-center items-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                 </div>
                 <h2 className="text-2xl font-bold text-slate-100">Analysis Complete: Flawless!</h2>
                 <p className="text-green-300 mt-2 text-lg">Aether scanned every nook and cranny. Your site is in pristine condition.</p>
            </div>
        )
    }

    return (
        <div className="mb-12 p-6 glass-card rounded-2xl animate-fade-in-up">
            <h2 className="text-xl font-bold text-slate-100 mb-5 text-center">Analysis Summary</h2>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
                <div className="flex flex-col items-center gap-2 border-r border-slate-700 pr-8">
                     <div className="text-6xl font-extrabold text-white">{summary.total}</div>
                     <div className="text-sm text-slate-400 font-medium">Total Issues Found</div>
                </div>
                {Object.values(Severity).map(severity => (
                    summary.counts[severity] > 0 && (
                       <DonutChart key={severity} severity={severity} count={summary.counts[severity]} total={summary.total} />
                    )
                ))}
            </div>
        </div>
    )
}

export const BugReport: React.FC<{ report: BugReportData, url: string }> = ({ report, url }) => {
  const categories = [
    { title: 'UI/UX & Design', bugs: report.ui_ux_bugs, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
    { title: 'Usability Bugs', bugs: report.usability_bugs, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zm-7.518-.267A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5" /></svg> },
    { title: 'Functional Bugs', bugs: report.functional_bugs, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.007 1.11-1.226M10.343 3.94a2.25 2.25 0 01-2.25 2.25c-.939 0-1.713-.505-2.074-1.226M10.343 3.94c.364-1.343 1.254-2.428 2.457-2.919m-2.457 2.919a2.25 2.25 0 002.25 2.25c.939 0 1.713-.505 2.074-1.226m-2.074-1.226c.364-1.343 1.254-2.428 2.457-2.919m-5.632 6.42a2.25 2.25 0 012.25-2.25c.939 0 1.713-.505 2.074 1.226m-2.074 1.226c-.364 1.343-1.254 2.428-2.457 2.919m2.457-2.919a2.25 2.25 0 00-2.25-2.25c-.939 0-1.713-.505-2.074-1.226m11.252-3.21a2.25 2.25 0 012.25-2.25c.939 0 1.713.505 2.074 1.226m-2.074 1.226c-.364 1.343-1.254 2.428-2.457 2.919m2.457-2.919a2.25 2.25 0 00-2.25-2.25c-.939 0-1.713-.505-2.074-1.226M5.632 20.176a2.25 2.25 0 012.25-2.25c.939 0 1.713-.505 2.074 1.226m-2.074 1.226c-.364 1.343-1.254 2.428-2.457 2.919m2.457-2.919a2.25 2.25 0 00-2.25-2.25c-.939 0-1.713-.505-2.074-1.226" /></svg> },
    { title: 'Performance Issues', bugs: report.performance_issues, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg> },
    { title: 'Compatibility Issues', bugs: report.compatibility_bugs, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18H3.75a2.25 2.25 0 01-2.25-2.25V6.75A2.25 2.25 0 013.75 4.5h16.5a2.25 2.25 0 012.25 2.25v2.25" /><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21h7.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v3" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 14.25h4.5a1.5 1.5 0 011.5 1.5v4.5a1.5 1.5 0 01-1.5 1.5h-4.5a1.5 1.5 0 01-1.5-1.5v-4.5a1.5 1.5 0 011.5-1.5z" /></svg> },
    { title: 'Content & Readability', bugs: report.content_bugs, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg> },
    { title: 'Security Vulnerabilities', bugs: report.security_vulnerabilities, icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" /></svg> },
  ];

  return (
    <div className="animate-fade-in">
        <div className="mb-8 p-5 glass-card rounded-xl">
            <h2 className="text-sm font-semibold text-slate-400">Analysis Report for:</h2>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-sky-300 text-xl hover:underline truncate block font-medium">
                {url}
            </a>
        </div>
        
        <ReportSummary report={report} />

        <div className="animate-stagger-in">
          {categories.map((cat, index) => (
              <CategorySection key={index} title={cat.title} bugs={cat.bugs} icon={cat.icon} />
          ))}
        </div>
    </div>
  );
};
