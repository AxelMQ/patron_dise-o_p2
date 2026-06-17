export class Publisher {
  constructor() {
    this.subscribers = [];
    this.mainState = null;
    this.logCallback = null;
    this.updateUiState = null;
  }

  subscribe(s) {
    if (!this.subscribers.includes(s)) {
      this.subscribers.push(s);
    }
  }

  unsubscribe(s) {
    this.subscribers = this.subscribers.filter(sub => sub !== s);
  }

  notifySubscribers() {
    this.subscribers.forEach(s => {
      try {
        s.update(this);
      } catch (error) {
        if (this.logCallback) {
          this.logCallback(`[Error] ${s.constructor.name}: ${error.message}`);
        }
      }
    });
  }

  mainBusinessLogic(order, logCallback, updateUiState) {
    this.logCallback = logCallback;
    this.updateUiState = updateUiState;
    if (this.logCallback) {
      this.logCallback(`[Publisher] Estado modificado. Notificando a suscriptores...`);
    }
    this.mainState = order;
    this.notifySubscribers();
  }
}
