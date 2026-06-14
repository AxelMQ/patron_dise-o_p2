# 🛍️ Proyecto E-Commerce - Segundo Parcial de Arquitectura de Software
**Universidad Autónoma Gabriel René Moreno (UAGRM)**  
**Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones (FICCT)**  
**Carrera:** Ingeniería Informática / Sistemas  
**Materia:** Arquitectura de Software  

---

## 📋 Descripción del Proyecto

Este proyecto consiste en un **Dashboard de E-Commerce Interactivo** diseñado para demostrar de manera visual y práctica la aplicación de dos patrones de diseño fundamentales del libro de Gang of Four (GoF):

1. **Patrón Strategy (Estructural / Comportamiento):** Aplicado para calcular dinámicamente diferentes tipos de descuentos aplicables a la orden de compra.
2. **Patrón Observer (Comportamiento):** Aplicado para notificar de forma asíncrona y desacoplada a múltiples subsistemas (Facturación por Email, Control de Almacén/Inventario y Sistema de Analíticas de Ventas) cuando un pedido es procesado con éxito.

La aplicación está construida sobre la pila **React + Tailwind CSS** para proporcionar una experiencia interactiva de usuario premium, demostrando los logs del sistema en vivo y actualizando el estado de la aplicación en tiempo real.

---

## ⚙️ Patrón 1: Strategy (Estrategia)

### Propósito
El patrón **Strategy** define una familia de algoritmos, encapsula cada uno de ellos y los hace intercambiables. Permite que el algoritmo varíe independientemente de los clientes que lo utilizan.

### Justificación en el Proyecto
En un sistema de comercio electrónico, los descuentos son dinámicos y pueden cambiar dependiendo de campañas de marketing, cupones temporales o el tipo de cliente.
* **Sin el patrón:** Tendríamos un método gigante lleno de condicionales `if-else` o `switch` dentro de la clase `Order` para calcular el total. Cada vez que se agregue un nuevo tipo de descuento, tendríamos que modificar la clase principal, violando el **Principio de Abierto/Cerrado (OCP)**.
* **Con el patrón:** La clase `Order` delega el cálculo del descuento a un objeto que implementa la interfaz `DiscountStrategy`. Así, podemos agregar infinitas estrategias de descuento (ej. `VIPDiscountStrategy`, `SeasonalDiscountStrategy`) sin alterar el código de la orden de compra.

### Implementación en Código
La interfaz conceptual `DiscountStrategy` y sus clases hijas están definidas en `src/patterns/strategy/DiscountStrategy.js`.

```javascript
// Interfaz conceptual
export class DiscountStrategy {
  calculate(amount) { throw new Error("Debe implementarse"); }
  getDescription() { throw new Error("Debe implementarse"); }
}

// Estrategia Concreta: VIP (20% Off)
export class VIPDiscountStrategy extends DiscountStrategy {
  calculate(amount) { return amount * 0.80; }
  getDescription() { return "Descuento de Cliente VIP (20%)"; }
}
```

---

## 📢 Patrón 2: Observer (Observador)

### Propósito
El patrón **Observer** define una dependencia del tipo uno-a-muchos entre objetos, de manera que cuando uno de los objetos cambia su estado, todos sus dependientes son notificados y actualizados automáticamente.

### Justificación en el Proyecto
Cuando un cliente hace clic en **"Confirmar y Pagar"**, deben suceder muchas acciones accesorias:
1. El **Servicio de Email** debe enviar una factura en PDF.
2. El **Servicio de Inventario** debe restar las unidades del stock físico del almacén.
3. El **Servicio de Analíticas** debe reportar el ingreso financiero en los reportes de ventas.

* **Sin el patrón:** La clase `Order` tendría referencias directas acopladas a `EmailService`, `InventoryService` y `AnalyticsService`, llamándolas explícitamente en su método `process()`. Si quisiéramos agregar un nuevo servicio (ej. Notificación por SMS), tendríamos que reescribir la lógica de la clase `Order`.
* **Con el patrón:** `OrderSubject` mantiene una lista genérica de observadores que implementan la interfaz `OrderObserver`. Al procesar la compra, se llama al método `.notify()`, que recorre a todos los observadores registrados llamando a su método `.update()`. La orden no sabe qué hacen los servicios, solo les avisa que ocurrió la venta.

### Implementación en Código
Ubicado en `src/patterns/observer/OrderSubject.js` y `src/patterns/observer/Observers.js`.

```javascript
// Sujeto Observable
export class OrderSubject {
  constructor() { this.observers = []; }
  attach(observer) { this.observers.push(observer); }
  notify(order, logCallback, updateUiState) {
    this.observers.forEach(obs => obs.update(order, logCallback, updateUiState));
  }
}

// Observador Concreto: Inventario
export class InventoryService extends OrderObserver {
  update(order, logCallback, updateUiState) {
    logCallback("📦 [InventoryService] Verificando y descontando stock...");
    // ... lógica para descontar del stock ...
  }
}
```

---

## 📊 Diagrama de Clases UML

El siguiente diagrama representa la estructura de clases implementada en el proyecto:

```mermaid
classDiagram
    class DiscountStrategy {
        <<interface>>
        +calculate(amount) number
        +getDescription() string
    }
    class NoDiscount {
        +calculate(amount) number
        +getDescription() string
    }
    class SeasonalDiscount {
        +calculate(amount) number
        +getDescription() string
    }
    class VIPDiscount {
        +calculate(amount) number
        +getDescription() string
    }
    class CouponDiscount {
        +calculate(amount) number
        +getDescription() string
    }

    DiscountStrategy <|.. NoDiscount
    DiscountStrategy <|.. SeasonalDiscount
    DiscountStrategy <|.. VIPDiscount
    DiscountStrategy <|.. CouponDiscount

    class OrderObserver {
        <<interface>>
        +update(order, logCallback, updateUiState) void
    }
    class EmailService {
        +update(order, logCallback, updateUiState) void
    }
    class InventoryService {
        +update(order, logCallback, updateUiState) void
    }
    class AnalyticsService {
        +update(order, logCallback, updateUiState) void
    }

    OrderObserver <|.. EmailService
    OrderObserver <|.. InventoryService
    OrderObserver <|.. AnalyticsService

    class OrderSubject {
        -observers: List~OrderObserver~
        +attach(observer) void
        +detach(observer) void
        +notify(orderData, logCallback, updateUiState) void
    }

    class Order {
        -items: List
        -discountStrategy: DiscountStrategy
        +setDiscountStrategy(strategy) void
        +calculateTotal() number
        +process(orderSubject, logCallback, updateUiState) void
    }

    Order --> DiscountStrategy : usa
    OrderSubject --> OrderObserver : notifica
    Order ..> OrderSubject : delega procesamiento
```

---

## 🚀 Instalación y Ejecución

Para correr el proyecto localmente en tu máquina, sigue estos sencillos pasos:

### Prerrequisitos
* Tener instalado **Node.js** (versión 16 o superior recomendado) y **npm**.

### Instrucciones

1. **Clonar/Abrir el directorio del proyecto:**
   ```bash
   cd "ECommercePatterns"
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Visualizar en el navegador:**
   Abre tu navegador de preferencia e ingresa a la dirección local indicada por la terminal (usualmente [http://localhost:5173](http://localhost:5173)).
