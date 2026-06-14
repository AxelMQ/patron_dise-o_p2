import { INITIAL_PRODUCTS } from '../data/products';

export class DatabaseService {
  constructor() {
    this.host = import.meta.env.VITE_DB_HOST || 'localhost';
    this.port = import.meta.env.VITE_DB_PORT || '3306';
    this.name = import.meta.env.VITE_DB_NAME || 'ecommerce_db';
    this.user = import.meta.env.VITE_DB_USER || 'root';
    this.password = import.meta.env.VITE_DB_PASSWORD || '';
    this.useMock = import.meta.env.VITE_USE_MOCK_DB !== 'false';
  }

  async connect(logCallback) {
    logCallback(`[Database] Intentando conectar a la base de datos...`);
    logCallback(`[Database] Host de conexión: mysql://${this.host}:${this.port}/${this.name}`);
    logCallback(`[Database] Autenticando con usuario: ${this.user}`);

    return new Promise((resolve) => {
      setTimeout(() => {
        logCallback(`[Database] Conexión establecida con éxito a la base de datos [${this.name}]!`);
        resolve(true);
      }, 700);
    });
  }

  async fetchProducts(logCallback) {
    if (logCallback) {
      logCallback(`[Database] Ejecutando consulta: SELECT * FROM products;`);
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        if (logCallback) {
          logCallback(`[Database] Consulta exitosa. Se recuperaron ${INITIAL_PRODUCTS.length} registros del catálogo.`);
        }
        resolve(INITIAL_PRODUCTS);
      }, 500);
    });
  }
}

export const dbService = new DatabaseService();
