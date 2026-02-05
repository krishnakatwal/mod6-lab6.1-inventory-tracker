// Create the PhysicalProduct Subclass:

// Inside src/models/PhysicalProduct.ts, create a PhysicalProduct class that extends Product.
// Add a weight property (number) for physical products.
// Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
// Use a getter method to return the formatted weight in kilograms (e.g. “2.5 kg”).

//importing Product class to apply inhheritance
import { Product } from "./Product.ts";

//creating a interface
export interface DiscountableProduct {
  applyDiscount(percent: number): number;
}

//implementing interface here
export class PhysicalProduct extends Product implements DiscountableProduct {
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }
  //overide the base class method
  getPriceWithTax(): number {
    const taxRate = 0.1;
    const totalMultiplier = 1 + taxRate;
    return this.price * totalMultiplier;
  }
  get formattedWeight(): string {
    return `${this.weight} kg`;
  }
  applyDiscount(percent: number): number {
    return this.price * (1 - percent);
  }
}