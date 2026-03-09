import { FinancialProduct, IFinancialProduct } from './financial-product.model';

describe('FinancialProduct', () => {
  let validData: IFinancialProduct;

  beforeEach(() => {
    validData = {
      id: 'uno',
      name: 'Tarjeta de Crédito',
      description: 'Tarjeta de crédito internacional',
      logo: 'assets-1.png',
      date_release: '2024-02-01',
      date_revision: '2024-02-01',
    };
  });

  it('debería crear una instancia de FinancialProduct', () => {
    const product = new FinancialProduct(validData);
    expect(product).toBeTruthy();
  });

  it('debería asignar correctamente los valores', () => {
    const product = new FinancialProduct(validData);

    expect(product.id).toBe('uno');
    expect(product.name).toBe('Tarjeta de Crédito');
    expect(product.description).toBe('Tarjeta de crédito internacional');
    expect(product.logo).toBe('assets-1.png');
    expect(product.date_release).toBe('2024-02-01');
    expect(product.date_revision).toBe('2024-02-01');
  });

  describe('isValid', () => {
    it('debería retornar true si el producto es válido', () => {
      const product = new FinancialProduct(validData);
      expect(product.isValid()).toBeTruthy();
    });

    it('debería retornar false si falta id', () => {
      const invalidData = { ...validData, id: '' };
      const product = new FinancialProduct(invalidData);
      expect(product.isValid()).toBeFalsy();
    });

    it('debería retornar false si falta nombre', () => {
      const invalidData = { ...validData, name: '' };
      const product = new FinancialProduct(invalidData);
      expect(product.isValid()).toBeFalsy();
    });

    it('debería retornar false si falta logo', () => {
      const invalidData = { ...validData, logo: '' };
      const product = new FinancialProduct(invalidData);
      expect(product.isValid()).toBeFalsy();
    });
  });

  describe('getFormattedReleaseDate', () => {
    it('debería retornar una fecha formateada válida', () => {
      const product = new FinancialProduct(validData);
      const formatted = product.getFormattedReleaseDate();

      expect(formatted).toBeTruthy();
      expect(typeof formatted).toBe('string');
      expect(formatted).toContain('2024');
    });

    it('debería retornar la fecha original si hay error', () => {
      const invalidDate = { ...validData, date_release: 'fecha-invalida' };
      const product = new FinancialProduct(invalidDate);
      const formatted = product.getFormattedReleaseDate();

      expect(formatted).toBe('fecha-invalida');
    });
  });
});
