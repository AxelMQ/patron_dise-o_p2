/**
 * Patrón Observer - Sujeto (Observable)
 * Mantiene la lista de observadores y se encarga de notificarlos.
 */
export class OrderSubject {
  constructor() {
    this.observers = [];
  }

  /**
   * Registra un nuevo observador en la lista.
   * @param {Object} observer - Instancia que implementa la interfaz OrderObserver
   */
  attach(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  /**
   * Remueve un observador de la lista.
   * @param {Object} observer - Instancia del observador a remover
   */
  detach(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  /**
   * Notifica a todos los observadores registrados sobre el evento de la orden.
   * @param {Object} order - Los datos de la orden procesada
   * @param {Function} logCallback - Función para registrar mensajes de log en la UI
   * @param {Function} updateUiState - Función para actualizar el estado visual de la UI (inventario, analíticas)
   */
  notify(order, logCallback, updateUiState) {
    logCallback(`[Subject] Notificando a los ${this.observers.length} observadores registrados...`);
    this.observers.forEach(observer => {
      try {
        observer.update(order, logCallback, updateUiState);
      } catch (error) {
        logCallback(`[Error] Error en el observador ${observer.constructor.name}: ${error.message}`);
      }
    });
  }
}
