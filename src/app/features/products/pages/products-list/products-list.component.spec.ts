import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsListComponent } from './products-list.component';
import { FinancialProductService } from '../../services/financial-product.service';
import {
  FinancialProduct,
  IFinancialProduct,
} from '../../models/financial-product.model';
import { of, throwError } from 'rxjs';

describe('ProductsListComponent', () => {
  let component: ProductsListComponent;
  let fixture: ComponentFixture<ProductsListComponent>;
  let service: jasmine.SpyObj<FinancialProductService>;

  const mockProducts: FinancialProduct[] = [
    new FinancialProduct({
      id: 'uno',
      name: 'Tarjeta de Crédito',
      description: 'Descripción tarjeta',
      logo: 'assets-1.png',
      date_release: '2025-01-01',
      date_revision: '2025-01-01',
    }),
    new FinancialProduct({
      id: 'dos',
      name: 'Cuenta Corriente',
      description: 'Descripción cuenta',
      logo: 'assets-2.png',
      date_release: '2025-01-02',
      date_revision: '2025-01-02',
    }),
    new FinancialProduct({
      id: 'tres',
      name: 'Préstamo',
      description: 'Descripción préstamo',
      logo: 'assets-3.png',
      date_release: '2025-01-03',
      date_revision: '2025-01-03',
    }),
  ];

  beforeEach(async () => {
    const serviceSpy = jasmine.createSpyObj('FinancialProductService', [
      'getAllProducts',
      'filterProducts',
      'createProduct',
      'updateProduct',
      'deleteProduct',
    ]);

    await TestBed.configureTestingModule({
      imports: [ProductsListComponent],
      providers: [{ provide: FinancialProductService, useValue: serviceSpy }],
    }).compileComponents();

    service = TestBed.inject(
      FinancialProductService,
    ) as jasmine.SpyObj<FinancialProductService>;
    fixture = TestBed.createComponent(ProductsListComponent);
    component = fixture.componentInstance;
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('debería cargar productos al iniciar', () => {
      service.getAllProducts.and.returnValue(of(mockProducts));

      component.ngOnInit();

      expect(service.getAllProducts).toHaveBeenCalled();
      expect(component.allProducts.length).toBe(3);
      expect(component.isLoading).toBeFalsy();
    });

    it('debería mostrar error si falla la carga', () => {
      const errorMsg = 'Error de conexión';
      service.getAllProducts.and.returnValue(
        throwError(() => new Error(errorMsg)),
      );

      component.ngOnInit();

      expect(component.errorMessage).toContain('Error');
      expect(component.isLoading).toBeFalsy();
    });
  });

  describe('onSearch', () => {
    beforeEach(() => {
      component.allProducts = mockProducts;
    });

    it('debería filtrar productos cuando se busca', () => {
      service.filterProducts.and.returnValue([mockProducts[0]]);

      component.onSearch('Tarjeta');

      expect(service.filterProducts).toHaveBeenCalledWith(
        mockProducts,
        'Tarjeta',
      );
      expect(component.searchTerm).toBe('Tarjeta');
    });

    it('debería actualizar displayedProducts después de buscar', () => {
      service.filterProducts.and.returnValue([mockProducts[0]]);

      component.onSearch('Tarjeta');

      expect(component.displayedProducts.length).toBe(1);
    });

    it('debería respetar recordsPerPage en la búsqueda', () => {
      component.recordsPerPage = 2;
      service.filterProducts.and.returnValue(mockProducts);

      component.onSearch('');

      expect(component.displayedProducts.length).toBe(2);
    });
  });

  describe('onRecordsPerPageChange', () => {
    beforeEach(() => {
      component.filteredProducts = mockProducts;
    });

    it('debería cambiar la cantidad mostrada', () => {
      component.onRecordsPerPageChange(5);

      expect(component.recordsPerPage).toBe(5);
      expect(component.displayedProducts.length).toBeLessThanOrEqual(5);
    });

    it('debería mostrar menos registros si se reduce el tamaño', () => {
      component.onRecordsPerPageChange(2);

      expect(component.displayedProducts.length).toBe(2);
    });
  });

  describe('totalResults', () => {
    it('debería retornar la cantidad de productos filtrados', () => {
      component.filteredProducts = mockProducts;

      expect(component.totalResults).toBe(3);
    });

    it('debería retornar 0 si no hay productos', () => {
      component.filteredProducts = [];

      expect(component.totalResults).toBe(0);
    });
  });

  describe('Agregar Producto', () => {
    it('debería abrir el formulario para agregar', () => {
      component.openAddForm();

      expect(component.showForm).toBe(true);
      expect(component.isEditMode).toBe(false);
      expect(component.selectedProduct).toBeNull();
    });

    it('debería crear nuevo producto', () => {
      const newProduct = new FinancialProduct({
        id: 'cuatro',
        name: 'Nuevo Producto',
        description: 'Nueva descripción',
        logo: 'assets-4.png',
        date_release: '2025-01-04',
        date_revision: '2026-01-04',
      });

      service.getAllProducts.and.returnValue(of(mockProducts));
      service.createProduct.and.returnValue(of(newProduct));

      component.onFormSave(newProduct);

      expect(service.createProduct).toHaveBeenCalledWith(newProduct);
    });
  });

  describe('Editar Producto', () => {
    it('debería abrir el formulario para editar', () => {
      component.openEditForm(mockProducts[0]);

      expect(component.showForm).toBe(true);
      expect(component.isEditMode).toBe(true);
      expect(component.selectedProduct).toEqual(mockProducts[0]);
    });

    it('debería actualizar producto', () => {
      const updatedProduct = new FinancialProduct({
        ...mockProducts[0],
        name: 'Tarjeta Actualizada',
      });

      service.getAllProducts.and.returnValue(of(mockProducts));
      service.updateProduct.and.returnValue(of(updatedProduct));

      component.selectedProduct = mockProducts[0];
      component.isEditMode = true;
      component.onFormSave(updatedProduct);

      expect(service.updateProduct).toHaveBeenCalledWith(
        mockProducts[0].id,
        updatedProduct,
      );
    });
  });

  describe('Eliminar Producto', () => {
    it('debería abrir modal de confirmación', () => {
      component.openDeleteConfirm(mockProducts[0]);

      expect(component.showDeleteModal).toBe(true);
      expect(component.productToDelete).toEqual(mockProducts[0]);
    });

    it('debería eliminar producto', () => {
      component.productToDelete = mockProducts[0];
      service.getAllProducts.and.returnValue(of(mockProducts));
      service.deleteProduct.and.returnValue(of(void 0));

      component.onConfirmDelete();

      expect(service.deleteProduct).toHaveBeenCalledWith(mockProducts[0].id);
    });
  });
});
