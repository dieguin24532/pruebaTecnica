import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmModalComponent } from './confirm-modal.component';
import { CommonModule } from '@angular/common';

describe('ConfirmModalComponent', () => {
  let component: ConfirmModalComponent;
  let fixture: ComponentFixture<ConfirmModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmModalComponent, CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('no debería mostrar modal cuando isVisible es false', () => {
    component.isVisible = false;
    fixture.detectChanges();

    const overlay = fixture.nativeElement.querySelector('.modal-overlay');
    expect(overlay).toBeFalsy();
  });

  it('debería mostrar modal cuando isVisible es true', () => {
    component.isVisible = true;
    fixture.detectChanges();

    const overlay = fixture.nativeElement.querySelector('.modal-overlay');
    expect(overlay).toBeTruthy();
  });

  it('debería mostrar título personalizado', () => {
    component.isVisible = true;
    component.title = 'Confirmar eliminación';
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('.modal-header h2');
    expect(title.textContent).toContain('Confirmar eliminación');
  });

  it('debería mostrar mensaje personalizado', () => {
    component.isVisible = true;
    component.message = '¿Estás seguro de eliminar?';
    fixture.detectChanges();

    const message = fixture.nativeElement.querySelector('.modal-body p');
    expect(message.textContent).toContain('¿Estás seguro de eliminar?');
  });

  it('debería emitir confirm cuando se clickea botón confirmar', (done) => {
    spyOn(component.confirm, 'emit');
    component.isVisible = true;
    fixture.detectChanges();

    const confirmBtn = fixture.nativeElement.querySelectorAll('button')[1];
    confirmBtn.click();

    expect(component.confirm.emit).toHaveBeenCalled();
    done();
  });

  it('debería emitir cancel cuando se clickea botón cancelar', (done) => {
    spyOn(component.cancel, 'emit');
    component.isVisible = true;
    fixture.detectChanges();

    const cancelBtn = fixture.nativeElement.querySelectorAll('button')[0];
    cancelBtn.click();

    expect(component.cancel.emit).toHaveBeenCalled();
    done();
  });
});
