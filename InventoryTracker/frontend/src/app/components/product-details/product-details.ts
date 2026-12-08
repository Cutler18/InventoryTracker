
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

// Import the Product model and service.
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Displays detailed information about an individual product.
 */
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  // Store the selected product.
  product: Product | null = null;

  // Store any error messages.
  errorMessage: string = '';

  // Track the loading status.
  isLoading: boolean = true;

  /**
   * Inject the required Angular services.
   */
  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {}

  /**
   * Retrieve the product ID from the URL.
   */
  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Validate the product ID.
    if (Number.isInteger(id) && id > 0) {
      this.loadProduct(id);
    } else {
      this.errorMessage = 'Invalid product ID.';
      this.isLoading = false;
    }
  }

  /**
   * Retrieve an individual product from the REST API.
   */
  loadProduct(id: number): void {

    this.productService.getProduct(id).subscribe({

      // Handle a successful response.
      next: (data) => {
        this.product = data;
        this.isLoading = false;
        this.changeDetector.detectChanges();
      },

      // Handle an unsuccessful response.
      error: (error) => {
        console.error('Error retrieving product:', error);
        this.errorMessage = 'Unable to retrieve product details.';
        this.isLoading = false;
        this.changeDetector.detectChanges();
      }
    });
  }
}
