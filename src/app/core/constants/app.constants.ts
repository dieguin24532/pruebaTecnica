/**
 * Constantes de la aplicación
 * Sigue principio DRY: valores centralizados en un solo lugar
 */

/**
 * URLs de APIs principales
 */
export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  PRODUCTS_SEARCH: '/api/products/search',
} as const;

/**
 * Configuración de paginación
 */
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [5, 10, 20],
  MIN_PAGE_SIZE: 5,
  MAX_PAGE_SIZE: 20,
} as const;

/**
 * Mensajes de error
 */
export const ERROR_MESSAGES = {
  LOAD_PRODUCTS_FAILED: 'No se pudieron cargar los productos financieros',
  SEARCH_FAILED: 'Error al buscar productos',
  INVALID_PAGE_SIZE: 'Cantidad de registros inválida',
  NO_RESULTS: 'No se encontraron productos',
} as const;

/**
 * Mensajes de éxito
 */
export const SUCCESS_MESSAGES = {
  PRODUCTS_LOADED: 'Productos cargados correctamente',
  SEARCH_COMPLETED: 'Búsqueda completada',
} as const;
