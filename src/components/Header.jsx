import React from 'react';

export default function Header() {
  return (
    <header className="mb-8 text-center md:text-left border-b border-slate-800 pb-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/20 uppercase tracking-wider font-sans">
            Arquitectura de Software - 2do Parcial
          </span>
          <h1 className="text-3xl font-extrabold mt-2 tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
            E-Commerce Dashboard & Design Patterns
          </h1>
          <p className="text-slate-400 mt-1 text-sm font-sans">
            Implementación visual y académica de los patrones <strong className="text-emerald-400">Strategy</strong> y <strong className="text-teal-400">Observer</strong>
          </p>
        </div>
        <div className="flex items-center gap-3 justify-center">
          <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg flex flex-col items-end">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Grupo de Desarrollo</span>
            <span className="text-xs font-medium text-emerald-400">UAGRM - FICCT</span>
          </div>
        </div>
      </div>
    </header>
  );
}
