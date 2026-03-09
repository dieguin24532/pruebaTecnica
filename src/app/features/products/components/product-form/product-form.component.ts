import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FinancialProduct } from '../../models/financial-product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent implements OnInit {
  @Input() product: FinancialProduct | null = null;
  @Input() isEdit = false;
  @Output() save = new EventEmitter<FinancialProduct>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  submitted = false;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.form = this.formBuilder.group({
      id: [
        { value: this.product?.id || '', disabled: this.isEdit },
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(10),
        ],
      ],
      name: [
        this.product?.name || '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(100),
        ],
      ],
      description: [
        this.product?.description || '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(200),
        ],
      ],
      logo: [this.product?.logo || '', Validators.required],
      date_release: [
        this.product?.date_release || '',
        [Validators.required, this.dateValidator],
      ],
      date_revision: [
        this.product?.date_revision || '',
        [Validators.required, this.revisionDateValidator.bind(this)],
      ],
    });
  }

  private dateValidator(control: any): any {
    if (!control.value) return null;

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return { invalidDate: true };
    }
    return null;
  }

  private revisionDateValidator(control: any): any {
    if (!control.value) return null;

    const releaseDate = this.form?.get('date_release')?.value;
    if (!releaseDate) return null;

    const release = new Date(releaseDate);
    const revision = new Date(control.value);

    const revisionNextYear = new Date(release);
    revisionNextYear.setFullYear(revisionNextYear.getFullYear() + 1);

    if (revision.getTime() !== revisionNextYear.getTime()) {
      return { invalidRevisionDate: true };
    }
    return null;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.form.valid) {
      const formValue = this.form.getRawValue();
      const product = new FinancialProduct(formValue);
      this.save.emit(product);
      this.resetForm();
    }
  }

  onCancel(): void {
    this.cancel.emit();
    this.resetForm();
  }

  private resetForm(): void {
    this.submitted = false;
    this.form.reset();
  }

  getErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);

    if (!control || !control.errors || !this.submitted) {
      return '';
    }

    if (control.errors['required']) {
      return `${fieldName} es requerido`;
    }
    if (control.errors['minlength']) {
      return `${fieldName} debe tener mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    }
    if (control.errors['maxlength']) {
      return `${fieldName} debe tener máximo ${control.errors['maxlength'].requiredLength} caracteres`;
    }
    if (control.errors['invalidDate']) {
      return 'La fecha debe ser igual o mayor a hoy';
    }
    if (control.errors['invalidRevisionDate']) {
      return 'La fecha debe ser exactamente un año después de la fecha de liberación';
    }

    return '';
  }

  hasError(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && control.invalid && this.submitted);
  }
}
