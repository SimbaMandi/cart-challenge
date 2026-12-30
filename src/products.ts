import laptop from "./assets/laptop.jpg";
import headphones from "./assets/headphones.jpg";
import keyboard from "./assets/keyboard.jpg";
import mouse from "./assets/mouse.jpg";

export type Product = { id: number; name: string; price: number; image?: string };

export const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop", price: 1200, image: laptop },
  { id: 2, name: "Headphones", price: 150, image: headphones },
  { id: 3, name: "Keyboard", price: 80, image: keyboard },
  { id: 4, name: "Mouse", price: 30, image: mouse },
];