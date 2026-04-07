import React from 'react';
import { carsData } from '../data';
import { Car, ArrowRight } from 'lucide-react';

type HomeViewProps = {
  setActiveView: (view: string) => void;
};

export default function HomeView({ setActiveView }: HomeViewProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
          Jaecoo Product Knowledge
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Pelajari detail produk Jaecoo dengan cepat dan efektif. Pilih model di bawah ini untuk mulai belajar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.values(carsData).map((car) => (
          <div 
            key={car.id}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => setActiveView(car.id)}
          >
            <div className="p-6">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{car.name}</h3>
              <p className="text-slate-600 mb-6 h-12 line-clamp-2">{car.tagline}</p>
              
              <div className="flex items-center text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                Mulai Pelajari
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
