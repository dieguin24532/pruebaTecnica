import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductFormComponent } from './product-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FinancialProduct } from '../../models/financial-product.model';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormComponent, ReactiveFormsModule, CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería inicializar formulario vacío en modo agregar', () => {
    expect(component.form.get('id')?.value).toBe('');
    expect(component.form.get('name')?.value).toBe('');
    expect(component.form.get('description')?.value).toBe('');
  });

  it('debería inicializar formulario con datos en modo editar', () => {
    const product = new FinancialProduct({
      id: 'test-1',
      name: 'Test Product',
      description: 'Test description',
      logo: 'test.png',
      date_release: '2025-01-01',
      date_revision: '2026-01-01',
    });

    component.product = product;
    component.isEdit = true;
    component.ngOnInit();

    expect(component.form.get('name')?.value).toBe('Test Product');
  });

  it('debería deshabilitar campo ID en modo editar', () => {
    component.isEdit = true;
    component.ngOnInit();

    const idControl = component.form.get('id');
    expect(idControl?.disabled).toBe(true);
  });

  it('debería validar ID requerido', () => {
    const idControl = component.form.get('id');
    idControl?.setValue('');

    expect(idControl?.hasError('required')).toBe(true);
  });

  it('debería validar nombre mínimo 5 caracteres', () => {
    const nameControl = component.form.get('name');
    nameControl?.setValue('abc');

    expect(nameControl?.hasError('minlength')).toBe(true);
  });

  it('debería emitir evento save cuando envía formulario válido', (done) => {
    spyOn(component.save, 'emit');

    component.form.patchValue({
      id: 'test-1',
      name: 'Product Name',
      description: 'Test description',
      logo: 'test.png',
      date_release: '2025-01-02',
      date_revision: '2026-01-02',
    });

    component.onSubmit();

    expect(component.save.emit).toHaveBeenCalled();
    done();
  });

  it('debería emitir evento cancel cuando cancela', (done) => {
    spyOn(component.cancel, 'emit');

    component.onCancel();

    expect(component.cancel.emit).toHaveBeenCalled();
    done();
  });

  it('debería no permitir fecha de liberación menor a hoy', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const dateControl = component.form.get('date_release');
    dateControl?.setValue(yesterday.toISOString().split('T')[0]);

    expect(dateControl?.hasError('invalidDate')).toBe(true);
  });
});
