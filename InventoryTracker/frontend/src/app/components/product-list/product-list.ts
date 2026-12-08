
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

// Import the Product model and service.
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Product List component.
 *
 * Retrieves and displays inventory products
 * and allows users to delete existing products.
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  styleUrl: './product-list.css',
  templateUrl: './product-list.html'
})
export class ProductList implements OnInit {

  // Store the retrieved products.
  products: Product[] = [];

  // Store error and success messages.
  errorMessage: string = '';
  successMessage: string = '';

  // Track the loading and deletion states.
  isLoading: boolean = true;
  isDeleting: boolean = false;

  /**
   * Inject the required services.
   */
  constructor(
    private productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {}

  /**
   * Load products when the component initializes.
   */
  ngOnInit(): void {
    this.loadProducts();
  }

  /**
   * Retrieve all products from the REST API.
   */
  loadProducts(): void {

    // Reset the loading and error states.
    this.isLoading = true;
    this.errorMessage = '';

    // Retrieve products through the Product Service.
    this.productService.getProducts().subscribe({

      // Handle a successful response.
      next: (data) => {
        this.products = data;
        this.isLoading = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      },

      // Handle an unsuccessful response.
      error: (error) => {
        console.error('Error retrieving products:', error);

        this.errorMessage = 'Unable to retrieve products.';
        this.isLoading = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      }
    });
  }

  /**
   * Delete the selected product from the database.
   *
   * @param product The product selected for deletion.
   */
  deleteProduct(product: Product): void {

    // Prevent invalid or duplicate deletion requests.
    if (product.id === undefined || this.isDeleting) {
      return;
    }

    // Request confirmation before deleting the product.
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    // Cancel the operation if the user declines.
    if (!confirmed) {
      return;
    }

    // Reset messages and begin the deletion process.
    this.errorMessage = '';
    this.successMessage = '';
    this.isDeleting = true;

    // Submit the deletion request to the REST API.
    this.productService.deleteProduct(product.id).subscribe({

      // Handle a successful deletion.
      next: () => {
        this.isDeleting = false;

        // Display a confirmation message.
        this.successMessage =
          `"${product.name}" was successfully deleted.`;

        // Reload the inventory from the database.
        this.loadProducts();
      },

      // Handle an unsuccessful deletion.
      error: (error) => {
        console.error('Error deleting product:', error);

        // Display an error message.
        this.errorMessage = 'Unable to delete product.';
        this.isDeleting = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      }
    });
  }
}
