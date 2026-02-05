// Create the Product Base Class:

// Inside src/models/Product.ts, create a Product base class with the following:
// Properties: sku (string), name (string), price (number).
// Methods:
// displayDetails() - a method that returns a formatted string with the product’s details.
// getPriceWithTax() - a method that calculates the final price of the product with tax.

// parent class for the product types
export class Product {
  sku: string;
  name: string;
  price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }
  //display the product details
  displayDetails():string {
    return `ProductName : ${this.name}, SKU: ${this.sku}, Price: ${this.price.toFixed(2)}`;

  }

  getPriceWithTax(taxRate: number = 0.1): number {
    return  this.price * (1 + taxRate);
  }
}