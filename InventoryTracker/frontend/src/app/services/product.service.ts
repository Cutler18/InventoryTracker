
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Import the Product interface.
import { Product } from '../models/product';

/**
 * Product service.
 *
 * Handles communication between the Angular
 * frontend and the InventoryTracker REST API.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // Base URL of the existing Express REST API.
  private readonly apiUrl = 'http://localhost:3000/api/products';

  /**
   * Inject Angular's HTTP client.
   */
  constructor(private http: HttpClient) {
  }

  /**
   * Retrieve all products from the database.
   *
   * GET /api/products
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  /**
   * Retrieve a single product by its ID.
   *
   * GET /api/products/:id
   */
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(
      `${this.apiUrl}/${id}`
    );
  }

  /**
   * Create a new product.
   *
   * POST /api/products
   */
  createProduct(product: Product): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(
      this.apiUrl,
      product
    );
  }

  /**
   * Update an existing product.
   *
   * PUT /api/products/:id
   */
  updateProduct(id: number, product: Product): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(
      `${this.apiUrl}/${id}`,
      product
    );
  }

  /**
   * Delete a product by its ID.
   *
   * DELETE /api/products/:id
   */
  deleteProduct(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/${id}`
    );
  }
}
