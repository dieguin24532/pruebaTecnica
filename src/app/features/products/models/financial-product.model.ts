/**
 * Modelo que representa un producto financiero desde la API
 * Sigue principio de Single Responsibility: solo define la estructura
 */
export interface IFinancialProduct {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

/**
 * Clase que extiende el modelo con métodos utilitarios
 * Sigue DRY: encapsula lógica de un solo dominio
 */
export class FinancialProduct implements IFinancialProduct {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;

  constructor(data: IFinancialProduct) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
    this.logo = data.logo;
    this.date_release = data.date_release;
    this.date_revision = data.date_revision;
  }

  /**
   * Método que valida si el producto es válido
   * Sigue principio de Liskov: método útil para todos los productos
   */
  isValid(): boolean {
    return !!(this.id && this.name && this.logo);
  }

  /**
   * Método que formatea la fecha de liberación para mostrar en UI
   * Encapsula lógica de presentación del modelo
   */
  getFormattedReleaseDate(): string {
    try {
      const date = new Date(this.date_release);
      if (isNaN(date.getTime())) {
        return this.date_release;
      }
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return this.date_release;
    }
  }
}
