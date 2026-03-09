import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { FinancialProductService } from './financial-product.service';
import {
  FinancialProduct,
  IFinancialProduct,
} from '../models/financial-product.model';

describe('FinancialProductService', () => {
  let service: FinancialProductService;
  let httpMock: HttpTestingController;
  const mockApiUrl = 'http://localhost:3002/bp/products';

  const mockProducts: IFinancialProduct[] = [
    {
      id: 'uno',
      name: 'Tarjeta de Crédito',
      description: 'Descripción tarjeta',
      logo: 'assets-1.png',
      date_release: '2025-01-01',
      date_revision: '2025-01-01',
    },
    {
      id: 'dos',
      name: 'Cuenta Corriente',
      description: 'Descripción cuenta',
      logo: 'assets-2.png',
      date_release: '2025-01-01',
      date_revision: '2025-01-01',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FinancialProductService],
    });
    service = TestBed.inject(FinancialProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crear el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllProducts', () => {
    it('debería obtener todos los productos', (done) => {
      service.getAllProducts().subscribe((products) => {
        expect(products.length).toBe(2);
        expect(products[0] instanceof FinancialProduct).toBeTruthy();
        expect(products[0].name).toBe('Tarjeta de Crédito');
        done();
      });

      const req = httpMock.expectOne(mockApiUrl);
      expect(req.request.method).toBe('GET');
      req.flush({ data: mockProducts });
    });

    it('debería manejar errores al obtener productos', (done) => {
      service.getAllProducts().subscribe({
        next: () => fail('debería fallar'),
        error: (error) => {
          expect(error.message).toBeDefined();
          done();
        },
      });

      const req = httpMock.expectOne(mockApiUrl);
      req.error(new ErrorEvent('Network error'));
    });
  });

  describe('filterProducts', () => {
    const products = [
      new FinancialProduct(mockProducts[0]),
      new FinancialProduct(mockProducts[1]),
    ];

    it('debería retornar todos los productos si el término es vacío', () => {
      const result = service.filterProducts(products, '');
      expect(result.length).toBe(2);
    });

    it('debería filtrar por nombre', () => {
      const result = service.filterProducts(products, 'Tarjeta');
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('Tarjeta de Crédito');
    });

    it('debería filtrar por descripción', () => {
      const result = service.filterProducts(products, 'cuenta');
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('Cuenta Corriente');
    });

    it('debería ser case-insensitive', () => {
      const result = service.filterProducts(products, 'TARJETA');
      expect(result.length).toBe(1);
    });

    it('debería retornar array vacío si no hay coincidencias', () => {
      const result = service.filterProducts(products, 'xyz');
      expect(result.length).toBe(0);
    });
  });
});
