import { Subscriber } from './Subscriber';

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
