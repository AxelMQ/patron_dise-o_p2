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
import { dbService } from './services/db';

// Componentes modulares
import Header from './components/Header';
import StatsDashboard from './components/StatsDashboard';
import ProductList from './components/ProductList';
import CartPanel from './components/CartPanel';
import LiveLogsTerminal from './components/LiveLogsTerminal';
import Footer from './components/Footer';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedStrategyKey, setSelectedStrategyKey] = useState('none');
  const [logs, setLogs] = useState([]);
  
  const [stats, setStats] = useState({
    totalRevenue: 0.00,
    ordersCount: 0,
    totalDiscounts: 0.00,
    totalItemsSold: 0
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const logsEndRef = useRef(null);
  const orderSubjectRef = useRef(null);

  const logMessage = (msg) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  useEffect(() => {
    const initApp = async () => {
      logMessage("[App] Inicializando Arquitectura del Sistema E-Commerce...");
      
      try {
        await dbService.connect(logMessage);
        const fetchedProducts = await dbService.fetchProducts(logMessage);
        setProducts(fetchedProducts);
      } catch (error) {
        logMessage(`[Error] Error en conexión de Base de Datos: ${error.message}`);
      }

      const subject = new OrderSubject();
      
      const emailObs = new EmailService();
      const invObs = new InventoryService();
      const analObs = new AnalyticsService();

      subject.attach(emailObs);
      subject.attach(invObs);
      subject.attach(analObs);

      orderSubjectRef.current = subject;

      logMessage("[App] Patrón Observer: Sujeto (OrderSubject) inicializado.");
      logMessage("[App] Patrón Observer: Observador (EmailService) registrado y escuchando.");
      logMessage("[App] Patrón Observer: Observador (InventoryService) registrado y escuchando.");
      logMessage("[App] Patrón Observer: Observador (AnalyticsService) registrado y escuchando.");
      logMessage("[App] Listo para procesar pedidos usando el Patrón Strategy.");
    };

    initApp();
  }, []);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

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

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = currentStrategy.calculate(subtotal);
  const discountAmount = subtotal - finalTotal;

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    
    const countInCart = cart.filter(item => item.id === product.id).length;
    if (countInCart >= product.stock) {
      logMessage(`[App] [Advertencia] No puedes agregar más [${product.name}], stock disponible agotado en el carrito.`);
      return;
    }

    setCart(prev => [...prev, { ...product, uniqueCartId: Date.now() + Math.random() }]);
    logMessage(`[App] Producto agregado al carrito: ${product.name} (Bs. ${product.price.toFixed(2)})`);
  };

  const removeFromCart = (uniqueCartId, name) => {
    setCart(prev => prev.filter(item => item.uniqueCartId !== uniqueCartId));
    logMessage(`[App] Producto removido del carrito: ${name}`);
  };

  const clearCart = () => {
    setCart([]);
    logMessage("[App] Carrito de compras vaciado.");
  };

  const processPurchase = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);
    
    logMessage("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    logMessage("[App] INICIANDO PROCESAMIENTO DE COMPRA...");
    logMessage(`[App] Subtotal: Bs. ${subtotal.toFixed(2)}`);
    logMessage(`[App] Aplicando Patrón Strategy: [${currentStrategy.getDescription()}]`);
    logMessage(`[App] Descuento calculado: -Bs. ${discountAmount.toFixed(2)}`);
    logMessage(`[App] Total final a pagar: Bs. ${finalTotal.toFixed(2)}`);

    const orderData = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal: subtotal,
      total: finalTotal,
      timestamp: new Date()
    };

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

    setTimeout(() => {
      if (orderSubjectRef.current) {
        orderSubjectRef.current.notify(orderData, logMessage, updateUiState);
      }
      
      logMessage(`[App] ¡Pedido ${orderData.id} PROCESADO con éxito!`);
      logMessage("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      
      setCart([]);
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 flex flex-col font-sans select-none">
      
      {/* Header academic/title */}
      <Header />

      {/* Analytics Dashboard (Observer Outputs) */}
      <StatsDashboard stats={stats} />

      {/* Main Workspace Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
        
        {/* Products Panel */}
        <ProductList 
          products={products} 
          cart={cart} 
          addToCart={addToCart} 
        />

        {/* Shopping Cart & Strategy Panel */}
        <CartPanel 
          cart={cart}
          clearCart={clearCart}
          removeFromCart={removeFromCart}
          selectedStrategyKey={selectedStrategyKey}
          setSelectedStrategyKey={setSelectedStrategyKey}
          subtotal={subtotal}
          discountAmount={discountAmount}
          finalTotal={finalTotal}
          processPurchase={processPurchase}
          isProcessing={isProcessing}
        />

      </main>

      {/* Live Logs Terminal (Observer Visualization Console) */}
      <LiveLogsTerminal 
        logs={logs} 
        clearLogs={() => setLogs([])} 
        logsEndRef={logsEndRef} 
      />

      {/* Footer / Academic Credits */}
      <Footer />
    </div>
  );
}
