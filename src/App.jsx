import React, { useState, useEffect, useRef } from 'react';
import {
  NoDiscountStrategy,
  SeasonalDiscountStrategy,
  VIPDiscountStrategy,
  CouponDiscountStrategy
} from './patterns/strategy/DiscountStrategy';
import { OrderSubject } from './patterns/observer/OrderSubject';
import {
  EmailService,
  InventoryService,
  AnalyticsService
} from './patterns/observer/Observers';

// Productos iniciales de la tienda
const INITIAL_PRODUCTS = [
  { id: 'prod_1', name: 'Laptop Asus ROG Zephyrus', price: 1200.00, stock: 5, category: 'Laptops', image: '💻' },
  { id: 'prod_2', name: 'Teclado Mecánico Keychron Q1', price: 170.00, stock: 12, category: 'Periféricos', image: '⌨️' },
  { id: 'prod_3', name: 'Mouse Logitech MX Master 3S', price: 100.00, stock: 15, category: 'Periféricos', image: '🖱️' },
  { id: 'prod_4', name: 'Monitor Dell UltraSharp 27" 4K', price: 450.00, stock: 7, category: 'Monitores', image: '🖥️' },
  { id: 'prod_5', name: 'Auriculares Sony WH-1000XM5', price: 320.00, stock: 10, category: 'Audio', image: '🎧' },
  { id: 'prod_6', name: 'SSD Portable Samsung T7 1TB', price: 110.00, stock: 20, category: 'Almacenamiento', image: '💾' }
];

export default function App() {
  // Estados de React
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [selectedStrategyKey, setSelectedStrategyKey] = useState('none');
  const [logs, setLogs] = useState([]);
  
  // Estadísticas globales (Observer Dashboard)
  const [stats, setStats] = useState({
    totalRevenue: 0.00,
    ordersCount: 0,
    totalDiscounts: 0.00,
    totalItemsSold: 0
  });

  const [isProcessing, setIsProcessing] = useState(false);

  // Referencias y Consola
  const logsEndRef = useRef(null);
  const orderSubjectRef = useRef(null);

  // Función para registrar logs en la consola interactiva de la UI
  const logMessage = (msg) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Inicialización de los patrones
  useEffect(() => {
    // Instanciamos el Sujeto Observable
    const subject = new OrderSubject();
    
    // Instanciamos e instalamos los Observadores
    const emailObs = new EmailService();
    const invObs = new InventoryService();
    const analObs = new AnalyticsService();

    subject.attach(emailObs);
    subject.attach(invObs);
    subject.attach(analObs);

    orderSubjectRef.current = subject;

    logMessage("🚀 Inicializando Arquitectura del Sistema E-Commerce...");
    logMessage("✅ Patrón Observer: Sujeto (OrderSubject) inicializado.");
    logMessage("✅ Patrón Observer: Observador (EmailService) registrado y escuchando.");
    logMessage("✅ Patrón Observer: Observador (InventoryService) registrado y escuchando.");
    logMessage("✅ Patrón Observer: Observador (AnalyticsService) registrado y escuchando.");
    logMessage("💡 Listo para procesar pedidos usando el Patrón Strategy.");
  }, []);

  // Scroll automático de la consola de logs
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Selección de Estrategia de Descuento (Patrón Strategy)
  const getStrategy = () => {
    switch (selectedStrategyKey) {
      case 'seasonal':
        return new SeasonalDiscountStrategy();
      case 'vip':
        return new VIPDiscountStrategy();
      case 'coupon':
        return new CouponDiscountStrategy("SAVE15", 100, 15);
      case 'none':
      default:
        return new NoDiscountStrategy();
    }
  };

  const currentStrategy = getStrategy();

  // Cálculos del Carrito
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = currentStrategy.calculate(subtotal);
  const discountAmount = subtotal - finalTotal;

  // Acciones de Carrito
  const addToCart = (product) => {
    if (product.stock <= 0) return;
    
    // Contar cuántos de este producto ya están en el carrito
    const countInCart = cart.filter(item => item.id === product.id).length;
    if (countInCart >= product.stock) {
      logMessage(`⚠️ No puedes agregar más [${product.name}], stock disponible agotado en el carrito.`);
      return;
    }

    setCart(prev => [...prev, { ...product, uniqueCartId: Date.now() + Math.random() }]);
    logMessage(`🛒 Producto agregado al carrito: ${product.name} ($${product.price})`);
  };

  const removeFromCart = (uniqueCartId, name) => {
    setCart(prev => prev.filter(item => item.uniqueCartId !== uniqueCartId));
    logMessage(`🗑️ Producto removido del carrito: ${name}`);
  };

  const clearCart = () => {
    setCart([]);
    logMessage("🛒 Carrito de compras vaciado.");
  };

  // Procesar Compra (Disparar Lógica y Notificaciones)
  const processPurchase = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);
    
    logMessage("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    logMessage("🛒 INICIANDO PROCESAMIENTO DE COMPRA...");
    logMessage(`📊 Subtotal: $${subtotal.toFixed(2)} USD`);
    logMessage(`⚙️ Aplicando Patrón Strategy: [${currentStrategy.getDescription()}]`);
    logMessage(`📉 Descuento calculado: -$${discountAmount.toFixed(2)} USD`);
    logMessage(`💵 Total final a pagar: $${finalTotal.toFixed(2)} USD`);

    // Datos del pedido a enviar
    const orderData = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal: subtotal,
      total: finalTotal,
      timestamp: new Date()
    };

    // Callback para que los observadores actualicen el estado de React de forma centralizada
    const updateUiState = (type, data) => {
      if (type === 'inventory') {
        setProducts(prevProducts => 
          prevProducts.map(p => {
            const qtyToDeduct = data[p.id] || 0;
            return {
              ...p,
              stock: Math.max(0, p.stock - qtyToDeduct)
            };
          })
        );
      } else if (type === 'analytics') {
        setStats(prev => ({
          totalRevenue: prev.totalRevenue + data.amount,
          ordersCount: prev.ordersCount + 1,
          totalDiscounts: prev.totalDiscounts + data.discount,
          totalItemsSold: prev.totalItemsSold + data.itemsCount
        }));
      }
    };

    // Retardo simulado para una experiencia interactiva premium
    setTimeout(() => {
      // Disparar las notificaciones de los observadores
      if (orderSubjectRef.current) {
        orderSubjectRef.current.notify(orderData, logMessage, updateUiState);
      }
      
      logMessage(`🎉 ¡Pedido ${orderData.id} PROCESADO con éxito!`);
      logMessage("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      
      // Limpiar el carrito e indicar fin de proceso
      setCart([]);
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 flex flex-col font-sans select-none">
      
      {/* Header */}
      <header className="mb-8 text-center md:text-left border-b border-slate-800 pb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/20 uppercase tracking-wider">
              Arquitectura de Software - 2do Parcial
            </span>
            <h1 className="text-3xl font-extrabold mt-2 tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
              E-Commerce Dashboard & Design Patterns
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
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

      {/* Analytics Dashboard (Observer Outputs) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Ingresos Totales</p>
            <h3 className="text-xl md:text-2xl font-bold mt-1 text-emerald-400">${stats.totalRevenue.toFixed(2)}</h3>
          </div>
          <div className="text-2xl p-2 bg-emerald-500/10 rounded-lg text-emerald-400">💰</div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Pedidos Procesados</p>
            <h3 className="text-xl md:text-2xl font-bold mt-1 text-teal-400">{stats.ordersCount}</h3>
          </div>
          <div className="text-2xl p-2 bg-teal-500/10 rounded-lg text-teal-400">📦</div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Descuentos Aplicados</p>
            <h3 className="text-xl md:text-2xl font-bold mt-1 text-indigo-400">${stats.totalDiscounts.toFixed(2)}</h3>
          </div>
          <div className="text-2xl p-2 bg-indigo-500/10 rounded-lg text-indigo-400">📉</div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-slate-700 transition duration-300">
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Productos Vendidos</p>
            <h3 className="text-xl md:text-2xl font-bold mt-1 text-purple-400">{stats.totalItemsSold}</h3>
          </div>
          <div className="text-2xl p-2 bg-purple-500/10 rounded-lg text-purple-400">🛒</div>
        </div>
      </section>

      {/* Main Workspace Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
        
        {/* Products Panel */}
        <section className="lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2">
              <span>🏪</span> Catálogo de Productos
            </h2>
            <span className="text-xs text-slate-400">Haga clic en agregar para el carrito</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow content-start">
            {products.map(product => {
              const countInCart = cart.filter(item => item.id === product.id).length;
              const isOutOfStock = product.stock <= 0;
              const hasNoStockLeft = countInCart >= product.stock;

              return (
                <div 
                  key={product.id} 
                  className={`bg-slate-800/30 border p-5 rounded-xl flex flex-col justify-between transition-all duration-300 shadow-md ${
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
                    <span className="text-3xl p-2 bg-slate-800/50 rounded-lg">{product.image}</span>
                  </div>

                  <div className="mt-6">
                    {/* Stock Bar */}
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Stock: {product.stock} unidades</span>
                      {countInCart > 0 && (
                        <span className="text-emerald-400 font-semibold">En carrito: {countInCart}</span>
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
                      <span className="text-lg font-black text-slate-100">${product.price.toFixed(2)} USD</span>
                      
                      <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock || hasNoStockLeft}
                        className={`px-4 py-2 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 ${
                          isOutOfStock
                            ? 'bg-red-950/20 text-red-500 border border-red-900/40 cursor-not-allowed'
                            : hasNoStockLeft
                              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                              : 'bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white shadow shadow-emerald-950/20'
                        }`}
                      >
                        {isOutOfStock ? (
                          'Sin Stock'
                        ) : hasNoStockLeft ? (
                          'Todo en Carrito'
                        ) : (
                          <>
                            <span>➕</span> Agregar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Shopping Cart & Strategy Panel */}
        <section className="flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2">
              <span>🛒</span> Resumen de Orden
            </h2>
            {cart.length > 0 && (
              <button 
                onClick={clearCart} 
                className="text-xs text-rose-400 hover:underline active:scale-95 transition"
              >
                Vaciar Carrito
              </button>
            )}
          </div>

          <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-5 shadow-lg flex-grow flex flex-col justify-between">
            {/* List of Cart Items */}
            <div className="flex-grow overflow-y-auto max-h-[280px] mb-6 pr-2">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-12">
                  <span className="text-4xl mb-3">🛍️</span>
                  <p className="text-sm">El carrito está vacío.</p>
                  <p className="text-xs text-slate-600 mt-1">Elige productos del catálogo izquierdo para agregar.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div 
                      key={item.uniqueCartId} 
                      className="flex justify-between items-center bg-slate-850/60 p-3 rounded-lg border border-slate-800/45 hover:border-slate-700/60 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.image}</span>
                        <div>
                          <h5 className="text-sm font-bold text-slate-200 line-clamp-1">{item.name}</h5>
                          <span className="text-xs text-slate-400">${item.price.toFixed(2)} USD</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.uniqueCartId, item.name)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 rounded-full hover:bg-rose-500/10 transition"
                        title="Eliminar de carrito"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Discount Strategy Chooser (Strategy Pattern) */}
            <div className="border-t border-slate-800/80 pt-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs uppercase font-bold text-slate-400 flex items-center gap-1.5">
                  ⚙️ Patrón Strategy: Descuento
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
                  { key: 'coupon', label: 'Cupón SAVE15 (-$15)', desc: 'Válido si subtotal >= $100', disabled: subtotal < 100 }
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
                      className="mt-1 accent-emerald-500"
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
                <span className="font-semibold text-slate-200">${subtotal.toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400 mt-2">
                <span>Descuento aplicado:</span>
                <span className="font-semibold text-indigo-400">
                  {discountAmount > 0 ? `-$${discountAmount.toFixed(2)}` : '$0.00'} USD
                </span>
              </div>
              <div className="flex justify-between text-base border-t border-slate-850 pt-3 mt-3 font-extrabold text-slate-100">
                <span>TOTAL A PAGAR:</span>
                <span className="text-lg text-emerald-400">${finalTotal.toFixed(2)} USD</span>
              </div>

              <button
                onClick={processPurchase}
                disabled={cart.length === 0 || isProcessing}
                className={`w-full mt-5 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98] ${
                  cart.length === 0 || isProcessing
                    ? 'bg-slate-750 text-slate-500 border border-slate-700/30 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-450 hover:to-teal-450 text-white shadow-emerald-950/20'
                }`}
              >
                {isProcessing ? 'Procesando Compra...' : 'Confirmar y Pagar 💳'}
              </button>
            </div>

          </div>
        </section>

      </main>

      {/* Live Logs Terminal (Observer Visualization Console) */}
      <section className="mt-8 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-200 flex items-center gap-2">
            <span>💻</span> Consola de Ejecución en Vivo (Patrón Observer)
          </h2>
          <button 
            onClick={() => setLogs([])}
            className="text-xs text-slate-400 hover:text-slate-200 border border-slate-750 hover:border-slate-650 px-3 py-1 rounded bg-slate-800 transition"
          >
            Limpiar Logs
          </button>
        </div>
        <div className="bg-slate-950/90 border border-slate-800 rounded-xl shadow-2xl p-4 font-mono text-xs md:text-sm text-emerald-400 h-64 overflow-y-auto leading-relaxed shadow-inner">
          {logs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-600">
              Esperando eventos del sistema... Añada productos y confirme una compra.
            </div>
          ) : (
            <div className="space-y-1">
              {logs.map((log, index) => {
                let colorClass = "text-emerald-400";
                if (log.includes("✉️")) colorClass = "text-amber-400";
                if (log.includes("📦")) colorClass = "text-teal-300";
                if (log.includes("📊")) colorClass = "text-purple-400";
                if (log.includes("⚠️")) colorClass = "text-rose-400";
                if (log.includes("❌")) colorClass = "text-red-500 font-bold";
                if (log.includes("🚀") || log.includes("✅") || log.includes("💡")) colorClass = "text-emerald-300 font-semibold";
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
          <span className="flex items-center gap-1">✉️ EmailService (Observer)</span>
          <span className="flex items-center gap-1">📦 InventoryService (Observer)</span>
          <span className="flex items-center gap-1">📊 AnalyticsService (Observer)</span>
        </div>
      </section>

      {/* Footer / Academic Credits */}
      <footer className="mt-12 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500">
        <p>Diseño de Arquitectura y Patrones de Software. Universidad Autónoma Gabriel René Moreno.</p>
        <p className="mt-1">Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones (FICCT)</p>
      </footer>
    </div>
  );
}
