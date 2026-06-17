import { Subscriber } from './Subscriber';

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
