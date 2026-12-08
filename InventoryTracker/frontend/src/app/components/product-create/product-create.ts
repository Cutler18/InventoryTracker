
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

// Import the Product model and service.
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Product Create component.
 *
 * Allows users to create new inventory products
 * and submit them to the REST API.
 */
@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css'
})
export class ProductCreate {

  // Initialize a new product with default values.
  product: Product = {
    name: '',
    description: '',
    quantity: 0,
    price: 0,
    is_active: true
  };

  // Store any error messages.
  errorMessage: string = '';

  // Track whether the product is being submitted.
  isSubmitting: boolean = false;

  /**
   * Inject the required services.
   */
  constructor(
    private productService: ProductService,
    private router: Router,
    private changeDetector: ChangeDetectorRef
  ) {}

  /**
   * Submit the new product to the REST API.
   */
  createProduct(): void {

    // Prevent duplicate submissions.
    if (this.isSubmitting) {
      return;
    }

    // Reset the error message and submission status.
    this.errorMessage = '';
    this.isSubmitting = true;

    // Submit the product through the Product Service.
    this.productService.createProduct(this.product).subscribe({

      // Handle a successful product creation.
      next: () => {

        this.isSubmitting = false;

        // Return to the product inventory page.
        this.router.navigate(['/products']);
      },

      // Handle an unsuccessful product creation.
      error: (error) => {

        // Log the error for debugging.
        console.error('Error creating product:', error);

        // Display an error message to the user.
        this.errorMessage = 'Unable to create product.';

        // Allow the user to submit the form again.
        this.isSubmitting = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      }
    });
  }
}
