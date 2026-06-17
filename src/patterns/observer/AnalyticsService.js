import { Subscriber } from './Subscriber';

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
