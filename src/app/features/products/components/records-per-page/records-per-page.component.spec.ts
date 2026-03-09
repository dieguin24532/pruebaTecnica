import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecordsPerPageComponent } from './records-per-page.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { take } from 'rxjs';

describe('RecordsPerPageComponent', () => {
  let component: RecordsPerPageComponent;
  let fixture: ComponentFixture<RecordsPerPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordsPerPageComponent, FormsModule, CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(RecordsPerPageComponent);
    component = fixture.componentInstance;
  });

  it('debería crear el componente', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('debería tener página por defecto de 10', () => {
    fixture.detectChanges();
    expect(component.selectedSize).toBe(10);
  });

  it('debería tener opciones [5, 10, 20]', () => {
    fixture.detectChanges();
    expect(component.pageSizes).toEqual([5, 10, 20]);
  });

  it('debería emitir el valor inicial en ngAfterViewInit', (done) => {
    const newFixture = TestBed.createComponent(RecordsPerPageComponent);
    const newComponent = newFixture.componentInstance;

    newComponent.onRecordsPerPageChange.pipe(take(1)).subscribe((size) => {
      expect(size).toBe(10);
      done();
    });
    newFixture.detectChanges();
  });

  it('debería emitir cambio cuando se selecciona tamaño', (done) => {
    fixture.detectChanges();
    component.onRecordsPerPageChange.pipe(take(1)).subscribe((size) => {
      expect(size).toBe(5);
      expect(component.selectedSize).toBe(5);
      done();
    });

    const event = new Event('change');
    Object.defineProperty(event, 'target', {
      value: { value: '5' },
      enumerable: true,
    });
    component.onChange(event);
  });

  it('debería emitir el tamaño seleccionado', (done) => {
    fixture.detectChanges();
    component.onRecordsPerPageChange.pipe(take(1)).subscribe((size) => {
      expect(size).toBe(20);
      done();
    });

    const event = new Event('change');
    Object.defineProperty(event, 'target', {
      value: { value: '20' },
      enumerable: true,
    });
    component.onChange(event);
  });
});
