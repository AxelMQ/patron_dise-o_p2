/**
 * Patrón Observer - Interfaz Observador
 */
export class OrderObserver {
  /**
   * Método de notificación llamado por el sujeto.
   * @param {Object} order - Datos de la orden
   * @param {Function} logCallback - Función para escribir en la terminal de la UI
   * @param {Function} updateUiState - Función para actualizar el estado del inventario/analíticas en la UI
   */
  update(order, logCallback, updateUiState) {
    throw new Error("El método update() debe ser implementado.");
  }
}

/**
 * Observador Concreto: Servicio de Email
 * Simula el envío de una factura por correo al cliente.
 */
export class EmailService extends OrderObserver {
  update(order, logCallback, updateUiState) {
    logCallback("✉️ [EmailService] Generando factura electrónica...");
    
    // Simulación de delay de red/procesamiento
    setTimeout(() => {
      logCallback(`✉️ [EmailService] CORREO ENVIADO exitosamente a 'cliente@uagrm.edu.bo'.`);
      logCallback(`✉️ [EmailService] Resumen: ${order.items.length} productos. Total pagado: $${order.total.toFixed(2)} USD.`);
    }, 500);
  }
}

/**
 * Observador Concreto: Servicio de Inventario
 * Reduce el stock de los productos comprados.
 */
export class InventoryService extends OrderObserver {
  update(order, logCallback, updateUiState) {
    logCallback("📦 [InventoryService] Verificando y descontando stock en almacén...");
    
    // Mapeamos los productos de la orden para reducir el inventario
    const itemsToDeduct = {};
    order.items.forEach(item => {
      itemsToDeduct[item.id] = (itemsToDeduct[item.id] || 0) + 1;
    });

    // Actualizamos el estado visual del inventario
    updateUiState("inventory", itemsToDeduct);

    Object.keys(itemsToDeduct).forEach(itemId => {
      const item = order.items.find(i => i.id === itemId);
      logCallback(`📦 [InventoryService] Stock del producto [${item.name}] reducido en -${itemsToDeduct[itemId]} unidades.`);
    });
    
    logCallback("📦 [InventoryService] Actualización de inventario COMPLETA.");
  }
}

/**
 * Observador Concreto: Servicio de Analíticas de Venta
 * Registra las ventas y actualiza gráficos y estadísticas.
 */
export class AnalyticsService extends OrderObserver {
  update(order, logCallback, updateUiState) {
    logCallback("📊 [AnalyticsService] Registrando transacción en base de datos de inteligencia de negocios...");
    
    // Actualizamos el estado financiero de la aplicación
    updateUiState("analytics", {
      amount: order.total,
      subtotal: order.subtotal,
      discount: order.subtotal - order.total,
      itemsCount: order.items.length
    });

    logCallback(`📊 [AnalyticsService] Venta de $${order.total.toFixed(2)} acumulada en reporte financiero.`);
    logCallback(`📊 [AnalyticsService] Estadísticas actualizadas con éxito.`);
  }
}
