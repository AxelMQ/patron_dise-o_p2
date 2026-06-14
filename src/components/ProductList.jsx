import React from 'react';
import { Store } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductList({ products, cart, addToCart }) {
  return (
    <section className="lg:col-span-2 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2 font-sans">
          <Store className="w-6 h-6 text-emerald-400" /> Catálogo de Productos
        </h2>
        <span className="text-xs text-slate-400 font-sans">Haga clic en agregar para el carrito</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow content-start">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            cart={cart} 
            addToCart={addToCart} 
          />
        ))}
      </div>
    </section>
  );
}
