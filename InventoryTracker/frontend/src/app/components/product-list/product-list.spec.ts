
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

// Import the Product model and service.
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Product List component.
 *
 * Retrieves products from the REST API
 * and displays them in an inventory table.
 */
@Component({
  selector: 'app-product-list',
  standalone: true,

  // Import the required routing and formatting functionality.
  imports: [RouterLink, CurrencyPipe],

  // Specify the component template and stylesheet.
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  // Store the products returned by the REST API.
  products: Product[] = [];

  // Store error messages for display in the UI.
  errorMessage: string = '';

  // Track whether products are currently loading.
  isLoading: boolean = true;

  /**
   * Inject the Product Service and change detector.
   */
  constructor(
    private productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {
  }

  /**
   * Execute when the component initializes.
   */
  ngOnInit(): void {

    // Retrieve the inventory records.
    this.loadProducts();
  }

  /**
   * Retrieve all products from the REST API.
   */
  loadProducts(): void {

    // Reset the loading and error states.
    this.isLoading = true;
    this.errorMessage = '';

    // Subscribe to the HTTP response.
    this.productService.getProducts().subscribe({

      // Handle a successful API response.
      next: (data) => {

        // Store the returned products.
        this.products = data;

        // Indicate that loading is complete.
        this.isLoading = false;

        // Refresh the displayed component.
        this.changeDetector.detectChanges();
      },

      // Handle an unsuccessful API response.
      error: (error) => {

        // Log the error for debugging.
        console.error('Error retrieving products:', error);

        // Display an error message to the user.
        this.errorMessage = 'Unable to retrieve products.';

        // Indicate that loading is complete.
        this.isLoading = false;

        // Refresh the displayed component.
        this.changeDetector.detectChanges();
      }
    });
  }
}
