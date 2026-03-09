import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinancialProductService } from '../../services/financial-product.service';
import { FinancialProduct } from '../../models/financial-product.model';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { RecordsPerPageComponent } from '../../components/records-per-page/records-per-page.component';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { ConfirmModalComponent } from '../../components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [
    CommonModule,
    SearchBarComponent,
    RecordsPerPageComponent,
    ProductFormComponent,
    ConfirmModalComponent,
  ],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
})
export class ProductsListComponent implements OnInit {
  allProducts: FinancialProduct[] = [];
  filteredProducts: FinancialProduct[] = [];
  displayedProducts: FinancialProduct[] = [];

  searchTerm = '';
  recordsPerPage = 10;
  isLoading = false;
  errorMessage = '';

  // Estados para formulario
  showForm = false;
  isEditMode = false;
  selectedProduct: FinancialProduct | null = null;

  // Estados para modal de confirmación
  showDeleteModal = false;
  productToDelete: FinancialProduct | null = null;

  // Menú contextual
  contextMenuVisible = false;
  contextMenuProduct: FinancialProduct | null = null;

  constructor(private productService: FinancialProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.allProducts = products;
        this.filteredProducts = products;
        this.updateDisplayedProducts();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Error al cargar productos';
        this.isLoading = false;
      },
    });
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.filteredProducts = this.productService.filterProducts(
      this.allProducts,
      term,
    );
    this.updateDisplayedProducts();
  }

  onRecordsPerPageChange(size: number): void {
    this.recordsPerPage = size;
    this.updateDisplayedProducts();
  }

  private updateDisplayedProducts(): void {
    this.displayedProducts = this.filteredProducts.slice(
      0,
      this.recordsPerPage,
    );
  }

  get totalResults(): number {
    return this.filteredProducts.length;
  }

  // ===== MÉTODOS PARA AGREGAR =====
  openAddForm(): void {
    this.selectedProduct = null;
    this.isEditMode = false;
    this.showForm = true;
    this.contextMenuVisible = false;
  }

  onFormSave(product: FinancialProduct): void {
    if (this.isEditMode && this.selectedProduct) {
      // Actualizar producto
      this.productService
        .updateProduct(this.selectedProduct.id, product)
        .subscribe({
          next: () => {
            this.reloadProducts();
            this.closeForm();
          },
          error: (error) => {
            this.errorMessage = error.message || 'Error al actualizar producto';
          },
        });
    } else {
      // Crear nuevo producto
      this.productService.createProduct(product).subscribe({
        next: () => {
          this.reloadProducts();
          this.closeForm();
        },
        error: (error) => {
          this.errorMessage = error.message || 'Error al crear producto';
        },
      });
    }
  }

  onFormCancel(): void {
    this.closeForm();
  }

  private closeForm(): void {
    this.showForm = false;
    this.selectedProduct = null;
    this.isEditMode = false;
  }

  // ===== MÉTODOS PARA EDITAR =====
  openEditForm(product: FinancialProduct): void {
    this.selectedProduct = product;
    this.isEditMode = true;
    this.showForm = true;
    this.contextMenuVisible = false;
  }

  // ===== MÉTODOS PARA ELIMINAR =====
  openDeleteConfirm(product: FinancialProduct): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
    this.contextMenuVisible = false;
  }

  onConfirmDelete(): void {
    if (this.productToDelete) {
      this.productService.deleteProduct(this.productToDelete.id).subscribe({
        next: () => {
          this.reloadProducts();
          this.closeDeleteModal();
        },
        error: (error) => {
          this.errorMessage = error.message || 'Error al eliminar producto';
          this.closeDeleteModal();
        },
      });
    }
  }

  onCancelDelete(): void {
    this.closeDeleteModal();
  }

  private closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productToDelete = null;
  }

  // ===== MENÚ CONTEXTUAL =====
  toggleContextMenu(event: MouseEvent, product: FinancialProduct): void {
    event.stopPropagation();
    
    if (this.contextMenuProduct?.id === product.id && this.contextMenuVisible) {
      this.closeContextMenu();
    } else {
      this.contextMenuProduct = product;
      this.contextMenuVisible = true;
    }
  }

  closeContextMenu(): void {
    this.contextMenuVisible = false;
    this.contextMenuProduct = null;
  }

  // ===== UTILIDADES =====
  private reloadProducts(): void {
    this.loadProducts();
  }
}
