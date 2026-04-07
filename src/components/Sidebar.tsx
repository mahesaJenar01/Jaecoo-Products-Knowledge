import React from 'react';
import { Car, Home, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { carsData } from '../data';

type SidebarProps = {
  activeView: string;
  setActiveView: (view: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
};

export default function Sidebar({ activeView, setActiveView, isMobileMenuOpen, setIsMobileMenuOpen }: SidebarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    ...Object.values(carsData).map((car) => ({
      id: car.id,
      label: car.name,
      icon: Car,
    })),
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:flex-shrink-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-slate-200">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">Jaecoo Learn</h1>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={clsx(
                    "w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
                </button>
              );
            })}
          </nav>
          
          <div className="p-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              Product Knowledge App
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
