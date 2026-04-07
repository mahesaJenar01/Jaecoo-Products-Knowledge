import React from 'react';
import { CarData } from '../data';
import { useProgress } from '../hooks/useProgress';
import { CheckCircle2, Circle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { clsx } from 'clsx';

type CarViewProps = {
  car: CarData;
};

export default function CarView({ car }: CarViewProps) {
  const { completedSections, toggleSection, getProgress } = useProgress(car.id);
  const progress = getProgress(car.sections.length);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{car.name}</h1>
        <p className="text-lg text-slate-600 mb-6">{car.tagline}</p>
        
        {/* Progress Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-700">Progress Belajar</span>
            <span className="text-sm font-bold text-slate-900">{progress}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-slate-900 h-2.5 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {completedSections.length} dari {car.sections.length} bagian diselesaikan
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {car.sections.map((section) => {
          const isCompleted = completedSections.includes(section.id);
          
          return (
            <div 
              key={section.id}
              className={clsx(
                "bg-white rounded-xl border transition-all duration-200 overflow-hidden",
                isCompleted ? "border-green-200 shadow-sm" : "border-slate-200 shadow-sm hover:border-slate-300"
              )}
            >
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className={clsx(
                      "text-lg font-bold mb-4",
                      isCompleted ? "text-slate-700" : "text-slate-900"
                    )}>
                      {section.title}
                    </h3>
                    
                    <div className={clsx(
                      "prose prose-slate prose-sm sm:prose-base max-w-none",
                      isCompleted && "opacity-75"
                    )}>
                      <ReactMarkdown>{section.content}</ReactMarkdown>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="flex-shrink-0 mt-1 focus:outline-none group"
                    aria-label={isCompleted ? "Tandai belum selesai" : "Tandai selesai"}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    ) : (
                      <Circle className="w-8 h-8 text-slate-300 group-hover:text-slate-400 transition-colors" />
                    )}
                  </button>
                </div>
              </div>
              
              {/* Footer action area */}
              <div className={clsx(
                "px-5 py-3 sm:px-6 border-t flex justify-end",
                isCompleted ? "bg-green-50/50 border-green-100" : "bg-slate-50 border-slate-100"
              )}>
                <button
                  onClick={() => toggleSection(section.id)}
                  className={clsx(
                    "text-sm font-medium transition-colors",
                    isCompleted ? "text-green-700 hover:text-green-800" : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {isCompleted ? "✓ Selesai dipelajari" : "Tandai Selesai"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
