import React from 'react';
import * as Icons from 'lucide-react';

export default function ProductCard({ product, cart, addToCart }) {
  const countInCart = cart.filter(item => item.id === product.id).length;
  const isOutOfStock = product.stock <= 0;
  const hasNoStockLeft = countInCart >= product.stock;

  const IconComponent = Icons[product.icon] || Icons.HelpCircle;

  return (
    <div 
      className={`bg-slate-800/30 border p-5 rounded-xl flex flex-col justify-between transition-all duration-300 shadow-md font-sans ${
        isOutOfStock 
          ? 'border-red-900/30 opacity-60' 
          : 'border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/40 hover:-translate-y-0.5'
      }`}
    >
      <div className="flex justify-between items-start gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            {product.category}
          </span>
          <h4 className="font-bold text-slate-100 mt-2 text-base leading-snug">{product.name}</h4>
        </div>
        <span className="p-2.5 bg-slate-800/50 rounded-lg text-emerald-400">
          <IconComponent className="w-7 h-7" />
        </span>
      </div>

      <div className="mt-6">
        {/* Stock Bar */}
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Stock: {product.stock} unidades</span>
          {countInCart > 0 && (
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <Icons.ShoppingCart className="w-3.5 h-3.5" /> En carrito: {countInCart}
            </span>
          )}
        </div>
        <div className="w-full bg-slate-750 h-1.5 rounded-full overflow-hidden mb-4">
          <div 
            className={`h-full transition-all duration-550 ${
              product.stock > 10 
                ? 'bg-teal-500' 
                : product.stock > 3 
                  ? 'bg-amber-500' 
                  : 'bg-rose-500'
            }`}
            style={{ width: `${(product.stock / 20) * 100}%` }}
          ></div>
        </div>

        <div className="flex justify-between items-center gap-2">
          <span className="text-lg font-black text-slate-100">Bs. {product.price.toFixed(2)}</span>
          
          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock || hasNoStockLeft}
            className={`px-4 py-2 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 ${
              isOutOfStock
                ? 'bg-red-950/20 text-red-500 border border-red-900/40 cursor-not-allowed'
                : hasNoStockLeft
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white shadow shadow-emerald-950/20 cursor-pointer'
            }`}
          >
            {isOutOfStock ? (
              'Sin Stock'
            ) : hasNoStockLeft ? (
              'Todo en Carrito'
            ) : (
              <>
                <Icons.Plus className="w-3.5 h-3.5" /> Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
