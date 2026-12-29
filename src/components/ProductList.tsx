import { PRODUCTS } from "../products";
import AddToCartButton from "./AddToCartButton";

const ProductList = () => {
  return (
    <ul>
      {PRODUCTS.map((product) => (
        <li key={product.id}>
          {product.name}, ${product.price} <AddToCartButton product={product} />
        </li>
      ))}
    </ul>
  );
};

export default ProductList;