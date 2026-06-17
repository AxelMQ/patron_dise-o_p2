export class Subscriber {
  update(context) {
    if (context) {
      throw new Error("El método update(context) debe ser implementado.");
    }
    throw new Error("El método update(context) debe ser implementado.");
  }
}

export class EmailService extends Subscriber {
  update(context) {
    const order = context.mainState;
    const logCallback = context.logCallback;

    logCallback("[EmailService] Generando factura electrónica...");
    
    setTimeout(() => {
      logCallback(`[EmailService] CORREO ENVIADO exitosamente a 'cliente@uagrm.edu.bo'.`);
      logCallback(`[EmailService] Resumen: ${order.items.length} productos. Total pagado: Bs. ${order.total.toFixed(2)}.`);
    }, 500);
  }
}

export class InventoryService extends Subscriber {
  update(context) {
    const order = context.mainState;
    const logCallback = context.logCallback;
    const updateUiState = context.updateUiState;

    logCallback("[InventoryService] Verificando y descontando stock en almacén...");
    
    const itemsToDeduct = {};
    order.items.forEach(item => {
      itemsToDeduct[item.id] = (itemsToDeduct[item.id] || 0) + 1;
    });

    updateUiState("inventory", itemsToDeduct);

    Object.keys(itemsToDeduct).forEach(itemId => {
      const item = order.items.find(i => i.id === itemId);
      logCallback(`[InventoryService] Stock del producto [${item.name}] reducido en -${itemsToDeduct[itemId]} unidades.`);
    });
    
    logCallback("[InventoryService] Actualización de inventario COMPLETA.");
  }
}

export class AnalyticsService extends Subscriber {
  update(context) {
    const order = context.mainState;
    const logCallback = context.logCallback;
    const updateUiState = context.updateUiState;

    logCallback("[AnalyticsService] Registrando transacción en base de datos de inteligencia de negocios...");
    
    updateUiState("analytics", {
      amount: order.total,
      subtotal: order.subtotal,
      discount: order.subtotal - order.total,
      itemsCount: order.items.length
    });

    logCallback(`[AnalyticsService] Venta de Bs. ${order.total.toFixed(2)} acumulada en reporte financiero.`);
    logCallback(`[AnalyticsService] Estadísticas actualizadas con éxito.`);
  }
}
