/**Inside src/main.ts, import the PhysicalProduct and DigitalProduct classes, and create instances of both.
Use a loop to display the details of each product, calculate prices with tax, and display the final prices */


import { PhysicalProduct } from "./models/PhysicalProduct.ts";
import { DigitalProduct } from "./models/DigitalProduct.ts";
import { Product } from "./models/Product.ts";
import { calculateTax } from "./utils/taxCalculator.ts";
import { sortByName, sortByPrice } from "./utils/productSorter.ts";

// Create instances
const products: Product[] = [
  new PhysicalProduct("HW-001", "Gaming Laptop", 1200, 2.4),
  new DigitalProduct("SW-999", "Synthwave Album", 15, 450),
  new PhysicalProduct("Hp-001", "Normal Laptop", 1200, 2.4),
  new DigitalProduct("MC-999", "Standard Laptop", 15, 450),
];

//Loop through the product and display the details
for (const product of products) {
  //Show base details (sku, name, price)
  console.log(`Product details:${product.displayDetails()}`);

  //using tytpe guard (instance of) to show specific properties.
  if (product instanceof PhysicalProduct) {
    console.log(`Weight: ${product.formattedWeight}`);
    // console.log(`Weight: ${product.formattedWeight}`);
    // console.log(`Weight: ${product.formattedWeight}`);
  }
  // check and show filesize
  if (product instanceof DigitalProduct) {
    console.log(`File Size: ${product.formatedFileSize}`);
  }

  console.log(`Final Price: ${calculateTax(product).toFixed(2)}`);
  // console.log("------");
}

//sorting products by price or by name

console.log("PRODUCTS BY PRICE");
sortByPrice(products).forEach((p) => console.log(`${p.name}: $${p.price}`));

console.log("PRODUCTS BY Name");
sortByPrice(products).forEach((p) => console.log(`${p.name}`));