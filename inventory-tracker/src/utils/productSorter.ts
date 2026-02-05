import { Product } from "../models/Product.ts"; 

 export function sortByPrice(products: Product[]): Product[] {
   
    return [...products].sort((a, b) => a.price - b.price);
  }
export function sortByName(products: Product[]): Product[] {
    // [...products] creates a copy to avoid changing the original list
    // 
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
  }