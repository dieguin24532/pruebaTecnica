import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { IFinancialProduct, FinancialProduct } from '../models';

/**
 * Interface para la respuesta de la API
 * Sigue Interface Segregation: interfaz específica para esta API
 */
interface IProductsApiResponse {
  data: IFinancialProduct[];
}

/**
 * Servicio para gestionar productos financieros
 *
 * Principios aplicados:
 * - Single Responsibility: solo gestiona productos
 * - Dependency Inversion: recibe HttpClient inyectado
 * - Open/Closed: fácil de extender sin modificar
 */
@Injectable({
  providedIn: 'root',
})
export class FinancialProductService {
  private readonly API_URL = 'http://localhost:3002/bp/products';
  private productsSubject = new BehaviorSubject<FinancialProduct[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los productos financieros
   * Sigue principio de Interface Segregation: método específico para esta operación
   */
  getAllProducts(): Observable<FinancialProduct[]> {
    return this.http.get<IProductsApiResponse>(this.API_URL).pipe(
      map((response) => this.mapToFinancialProducts(response.data)),
      catchError((error) => this.handleError(error)),
    );
  }

  /**
   * Filtra productos localmente (para mejor rendimiento)
   * @param products - Array de productos
   * @param searchTerm - Término de búsqueda
   */
  filterProducts(
    products: FinancialProduct[],
    searchTerm: string,
  ): FinancialProduct[] {
    if (!searchTerm.trim()) {
      return products;
    }

    const term = searchTerm.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term),
    );
  }

  /**
   * Mapea datos de API a modelo de dominio
   * Principio Single Responsibility: separa transformación de datos
   */
  private mapToFinancialProducts(
    data: IFinancialProduct[],
  ): FinancialProduct[] {
    return data.map((item) => new FinancialProduct(item));
  }

  /**
   * Obtiene todos los productos y actualiza el BehaviorSubject
   */
  loadProducts(): Observable<FinancialProduct[]> {
    return this.getAllProducts().pipe(
      tap((products) => {
        this.productsSubject.next(products);
      }),
    );
  }

  /**
   * Crea un nuevo producto
   * @param product - Producto a crear
   */
  createProduct(product: FinancialProduct): Observable<FinancialProduct> {
    const payload = {
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.date_release,
      date_revision: product.date_revision,
    };

    return this.http.post<IFinancialProduct>(this.API_URL, payload).pipe(
      map((response) => new FinancialProduct(response)),
      tap((newProduct) => {
        const current = this.productsSubject.value;
        this.productsSubject.next([...current, newProduct]);
      }),
      catchError((error) => this.handleError(error)),
    );
  }

  /**
   * Actualiza un producto existente
   * @param id - ID del producto
   * @param product - Datos actualizados
   */
  updateProduct(
    id: string,
    product: FinancialProduct,
  ): Observable<FinancialProduct> {
    const payload = {
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.date_release,
      date_revision: product.date_revision,
    };

    return this.http
      .put<IFinancialProduct>(`${this.API_URL}/${id}`, payload)
      .pipe(
        map((response) => new FinancialProduct(response)),
        tap((updated) => {
          const products = this.productsSubject.value.map((p) =>
            p.id === id ? updated : p,
          );
          this.productsSubject.next(products);
        }),
        catchError((error) => this.handleError(error)),
      );
  }

  /**
   * Elimina un producto
   * @param id - ID del producto a eliminar
   */
  deleteProduct(id: string): Observable<any> {
    return this.http.delete<any>(`${this.API_URL}/${id}`).pipe(
      tap(() => {
        const products = this.productsSubject.value.filter((p) => p.id !== id);
        this.productsSubject.next(products);
      }),
      catchError((error) => this.handleError(error)),
    );
  }

  /**
   * Verifica si un ID ya existe
   * @param id - ID a verificar
   */
  verifyIdExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.API_URL}/verification/${id}`).pipe(
      catchError(() => of(false)), // Si hay error, devolver false
    );
  }

  /**
   * Maneja errores de forma centralizada
   * Principio DRY: lógica de error en un solo lugar
   */
  private handleError(error: any) {
    console.error('Error en FinancialProductService:', error);

    let errorMessage = 'Ocurrió un error al cargar los productos financieros';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else if (error.status) {
      errorMessage = `Error ${error.status}: ${error.statusText}`;
    }

    return throwError(() => new Error(errorMessage));
  }
}
