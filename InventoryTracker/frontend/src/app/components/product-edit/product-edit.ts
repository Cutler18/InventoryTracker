
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

// Import the Product model and service.
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Product Edit component.
 *
 * Retrieves an existing product and allows
 * the user to update its information.
 */
@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css'
})
export class ProductEdit implements OnInit {

  // Store the selected product.
  product: Product | null = null;

  // Store the product ID from the URL.
  productId: number = 0;

  // Store any error messages.
  errorMessage: string = '';

  // Track the loading and submission states.
  isLoading: boolean = true;
  isSubmitting: boolean = false;

  /**
   * Inject the required Angular services.
   */
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {}

  /**
   * Retrieve the product ID when the component initializes.
   */
  ngOnInit(): void {

    // Extract the product ID from the URL.
    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    // Validate the product ID.
    if (Number.isInteger(this.productId) && this.productId > 0) {
      this.loadProduct();
    } else {
      this.errorMessage = 'Invalid product ID.';
      this.isLoading = false;
    }
  }

  /**
   * Retrieve the existing product information.
   */
  loadProduct(): void {

    this.productService.getProduct(this.productId).subscribe({

      // Handle a successful response.
      next: (data) => {
        this.product = data;
        this.isLoading = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      },

      // Handle a failed response.
      error: (error) => {
        console.error('Error retrieving product:', error);

        this.errorMessage = 'Unable to retrieve product.';
        this.isLoading = false;

        this.changeDetector.detectChanges();
      }
    });
  }

  /**
   * Submit the updated product to the REST API.
   */
  updateProduct(): void {

    // Prevent invalid or duplicate submissions.
    if (!this.product || this.isSubmitting) {
      return;
    }

    // Reset the error and submission states.
    this.errorMessage = '';
    this.isSubmitting = true;

        // Construct the update request using only editable fields.
    // Exclude database-generated fields such as id and date_added.
    const updatedProduct: Product = {
      name: this.product.name,
      description: this.product.description,
      quantity: this.product.quantity,
      price: this.product.price,
      is_active: this.product.is_active
    };

    // Submit only the editable product information.
    this.productService.updateProduct(
      this.productId,
      updatedProduct
    ).subscribe({

      // Handle a successful update.
      next: () => {
        this.isSubmitting = false;

        // Return to the product inventory.
        this.router.navigate(['/products']);
      },

      // Handle an unsuccessful update.
      error: (error) => {
        console.error('Error updating product:', error);

        this.errorMessage = 'Unable to update product.';
        this.isSubmitting = false;

        // Refresh the user interface.
        this.changeDetector.detectChanges();
      }
    });
  }
}
