import React from 'react';
import { Terminal, Database, Mail, Package, BarChart3 } from 'lucide-react';

export default function LiveLogsTerminal({ logs, clearLogs, logsEndRef }) {
  return (
    <section className="mt-8 flex flex-col font-sans">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-emerald-450" /> Consola de Ejecución en Vivo (Observer & Database Logs)
        </h2>
        <button 
          onClick={clearLogs}
          className="text-xs text-slate-400 hover:text-slate-200 border border-slate-750 hover:border-slate-650 px-3 py-1 rounded bg-slate-800 transition cursor-pointer"
        >
          Limpiar Logs
        </button>
      </div>
      <div className="bg-slate-950/90 border border-slate-800 rounded-xl shadow-2xl p-4 font-mono text-xs md:text-sm text-emerald-400 h-64 overflow-y-auto leading-relaxed shadow-inner">
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-600 font-sans">
            Esperando eventos del sistema... Añada productos y confirme una compra.
          </div>
        ) : (
          <div className="space-y-1">
            {logs.map((log, index) => {
              let colorClass = "text-emerald-400";
              if (log.includes("[EmailService]")) colorClass = "text-amber-400";
              if (log.includes("[InventoryService]")) colorClass = "text-teal-300";
              if (log.includes("[AnalyticsService]")) colorClass = "text-purple-400";
              if (log.includes("[Advertencia]")) colorClass = "text-rose-400";
              if (log.includes("[Error]")) colorClass = "text-red-500 font-bold";
              if (log.includes("[Database]")) colorClass = "text-cyan-400 font-semibold";
              if (log.includes("[Subject]")) colorClass = "text-emerald-350 font-semibold";
              if (log.includes("[App]")) colorClass = "text-emerald-300";
              if (log.includes("INICIANDO") || log.includes("PROCESADO")) colorClass = "text-sky-400 font-bold border-y border-slate-900 py-0.5 block";
              
              return (
                <div key={index} className={colorClass}>
                  {log}
                </div>
              );
            })}
            <div ref={logsEndRef} />
          </div>
        )}
      </div>
      <div className="mt-2 text-[10px] text-slate-500 text-center flex flex-wrap gap-4 justify-center">
        <span className="flex items-center gap-1"><Database className="w-3.5 h-3.5 text-cyan-450" /> DB (Simulator)</span>
        <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-amber-400" /> EmailService (Observer)</span>
        <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5 text-teal-300" /> InventoryService (Observer)</span>
        <span className="flex items-center gap-1"><BarChart3 className="w-3.5 h-3.5 text-purple-400" /> AnalyticsService (Observer)</span>
      </div>
    </section>
  );
}
