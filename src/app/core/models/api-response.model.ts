/**
 * Modelo genérico para respuestas de API
 * Sigue Interface Segregation Principle: interfaz genérica reutilizable
 * Ubicado en core porque es compartido globalmente
 */
export interface IApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  statusCode: number;
  timestamp: Date;
}

/**
 * Clase para envolver respuestas de API
 * Sigue Single Responsibility: solo maneja el formato de respuesta
 */
export class ApiResponse<T> implements IApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  statusCode: number;
  timestamp: Date;

  constructor(data: IApiResponse<T>) {
    this.success = data.success;
    this.data = data.data;
    this.message = data.message;
    this.error = data.error;
    this.statusCode = data.statusCode;
    this.timestamp = new Date(data.timestamp);
  }
}
