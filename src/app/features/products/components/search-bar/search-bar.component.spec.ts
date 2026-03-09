import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBarComponent } from './search-bar.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent, FormsModule, CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería emitir búsqueda cuando el usuario escribe', (done) => {
    component.onSearch.subscribe((value) => {
      expect(value).toBe('test');
      done();
    });

    const event = new Event('input');
    Object.defineProperty(event, 'target', {
      value: { value: 'test' },
      enumerable: true,
    });
    component.onInputChange(event);
    expect(component.searchTerm).toBe('test');
  });

  it('debería limpiar búsqueda y emitir vacío', (done) => {
    component.searchTerm = 'test';

    component.onSearch.subscribe((value) => {
      expect(value).toBe('');
      expect(component.searchTerm).toBe('');
      done();
    });

    component.clearSearch();
  });

  it('debería iniciar con searchTerm vacío', () => {
    expect(component.searchTerm).toBe('');
  });
});
