import React from 'react';
import * as Icons from 'lucide-react';

export default function CartPanel({
  cart,
  clearCart,
  removeFromCart,
  selectedStrategyKey,
  setSelectedStrategyKey,
  subtotal,
  discountAmount,
  finalTotal,
  processPurchase,
  isProcessing
}) {
  return (
    <section className="flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2 font-sans">
          <Icons.ShoppingCart className="w-6 h-6 text-teal-400" /> Resumen de Orden
        </h2>
        {cart.length > 0 && (
          <button 
            onClick={clearCart} 
            className="text-xs text-rose-400 hover:underline active:scale-95 transition font-sans cursor-pointer flex items-center gap-1"
          >
            <Icons.Trash2 className="w-3.5 h-3.5" /> Vaciar Carrito
          </button>
        )}
      </div>

      <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-5 shadow-lg flex-grow flex flex-col justify-between font-sans">
        {/* List of Cart Items */}
        <div className="flex-grow overflow-y-auto max-h-[280px] mb-6 pr-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-12">
              <Icons.ShoppingBag className="w-12 h-12 mb-3 text-slate-600" />
              <p className="text-sm">El carrito está vacío.</p>
              <p className="text-xs text-slate-600 mt-1">Elige productos del catálogo izquierdo para agregar.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => {
                const ItemIcon = Icons[item.icon] || Icons.HelpCircle;
                return (
                  <div 
                    key={item.uniqueCartId} 
                    className="flex justify-between items-center bg-slate-850/60 p-3 rounded-lg border border-slate-800/45 hover:border-slate-700/60 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-1.5 bg-slate-800/60 rounded text-emerald-400">
                        <ItemIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <h5 className="text-sm font-bold text-slate-200 line-clamp-1">{item.name}</h5>
                        <span className="text-xs text-slate-400">Bs. {item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.uniqueCartId, item.name)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-full hover:bg-rose-500/10 transition cursor-pointer"
                      title="Eliminar de carrito"
                    >
                      <Icons.Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Discount Strategy Chooser (Strategy Pattern) */}
        <div className="border-t border-slate-800/80 pt-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs uppercase font-bold text-slate-400 flex items-center gap-1.5">
              <Icons.Settings className="w-4 h-4 text-emerald-400 animate-spin-slow" /> Patrón Strategy: Descuento
            </label>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono font-semibold">
              Estrategia
            </span>
          </div>
          <div className="space-y-2">
            {[
              { key: 'none', label: 'Sin Descuento', desc: 'Aplica el costo neto' },
              { key: 'seasonal', label: 'Descuento de Temporada (10%)', desc: 'Descuento automático' },
              { key: 'vip', label: 'Descuento VIP (20%)', desc: 'Beneficio cliente preferencial' },
              { key: 'coupon', label: 'Cupón SAVE15 (-Bs. 15)', desc: 'Válido si subtotal >= Bs. 100', disabled: subtotal < 100 }
            ].map(opt => (
              <label 
                key={opt.key}
                className={`flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer transition select-none ${
                  opt.disabled
                    ? 'opacity-40 border-slate-800 cursor-not-allowed bg-slate-900/20'
                    : selectedStrategyKey === opt.key
                      ? 'border-emerald-500/60 bg-emerald-500/5'
                      : 'border-slate-800 hover:border-slate-700 bg-slate-900/20'
                }`}
              >
                <input
                  type="radio"
                  name="strategy"
                  value={opt.key}
                  disabled={opt.disabled}
                  checked={selectedStrategyKey === opt.key}
                  onChange={() => setSelectedStrategyKey(opt.key)}
                  className="mt-1 accent-emerald-500 cursor-pointer"
                />
                <div className="text-xs">
                  <p className={`font-bold ${selectedStrategyKey === opt.key ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {opt.label}
                  </p>
                  <p className="text-[10px] text-slate-500">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Calculations Breakdown */}
        <div className="border-t border-slate-800/80 pt-4 mt-2 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Subtotal:</span>
            <span className="font-semibold text-slate-200">Bs. {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-400 mt-2">
            <span>Descuento aplicado:</span>
            <span className="font-semibold text-indigo-400 font-sans">
              {discountAmount > 0 ? `-Bs. ${discountAmount.toFixed(2)}` : 'Bs. 0.00'}
            </span>
          </div>
          <div className="flex justify-between text-base border-t border-slate-850 pt-3 mt-3 font-extrabold text-slate-100">
            <span>TOTAL A PAGAR:</span>
            <span className="text-lg text-emerald-400">Bs. {finalTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={processPurchase}
            disabled={cart.length === 0 || isProcessing}
            className={`w-full mt-5 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
              cart.length === 0 || isProcessing
                ? 'bg-slate-750 text-slate-500 border border-slate-700/30 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-450 hover:to-teal-450 text-white shadow-emerald-950/20'
            }`}
          >
            <Icons.CreditCard className="w-4 h-4" /> {isProcessing ? 'Procesando Compra...' : 'Confirmar y Pagar'}
          </button>
        </div>

      </div>
    </section>
  );
}
