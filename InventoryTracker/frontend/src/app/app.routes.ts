
import { Routes } from '@angular/router';

// Import the application components.
import { ProductList } from './components/product-list/product-list';
import { ProductDetails } from './components/product-details/product-details';
import { ProductCreate } from './components/product-create/product-create';
import { ProductEdit } from './components/product-edit/product-edit';

/**
 * Defines the navigation routes for InventoryTracker.
 */
export const routes: Routes = [

  // Redirect the home page to the product inventory.
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  // Display all inventory products.
  {
    path: 'products',
    component: ProductList
  },

  // Display the product creation form.
  {
    path: 'products/create',
    component: ProductCreate
  },

  // Display an individual product.
  {
    path: 'products/details/:id',
    component: ProductDetails
  },

  // Display the product editing form.
  {
    path: 'products/edit/:id',
    component: ProductEdit
  }
];
