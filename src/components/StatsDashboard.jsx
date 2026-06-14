import React from 'react';
import { DollarSign, Package, TrendingDown, ShoppingCart } from 'lucide-react';

export default function StatsDashboard({ stats }) {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold font-sans">Ingresos Totales</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-emerald-400 font-sans">Bs. {stats.totalRevenue.toFixed(2)}</h3>
        </div>
        <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
          <DollarSign className="w-6 h-6" />
        </div>
      </div>
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold font-sans">Pedidos Procesados</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-teal-400 font-sans">{stats.ordersCount}</h3>
        </div>
        <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
          <Package className="w-6 h-6" />
        </div>
      </div>
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold font-sans">Descuentos Aplicados</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-indigo-400 font-sans">Bs. {stats.totalDiscounts.toFixed(2)}</h3>
        </div>
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
          <TrendingDown className="w-6 h-6" />
        </div>
      </div>
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold font-sans">Productos Vendidos</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-purple-400 font-sans">{stats.totalItemsSold}</h3>
        </div>
        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
          <ShoppingCart className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
}
