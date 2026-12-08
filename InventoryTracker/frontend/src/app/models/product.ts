
/**
 * Product interface.
 *
 * Defines the structure of a product used
 * throughout the InventoryTracker application.
 */
export interface Product {

    // Unique product identifier.
    id?: number;

    // Name of the product.
    name: string;

    // Description of the product.
    description: string;

    // Number of units available in inventory.
    quantity: number;

    // Price per unit.
    price: number;

    // Date the product was added to inventory.
    date_added?: string;

    // Indicates whether the product is active.
    is_active: boolean;
}
