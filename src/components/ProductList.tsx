import { PRODUCTS } from "../products";
import AddToCartButton from "./AddToCartButton";

const ProductList = () => {
  return (
    <ul className="grid gap-10 sm:grid-cols-2">
      {PRODUCTS.map((product) => (
        <li key={product.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <img src={product.image} alt={product.name} className="aspect-4/3 w-full object-cover" />
          <div className="p-4">
            <div className="mb-3 flex justify-between">
              <h2 className="font-semibold">{product.name}</h2>
              <p className="font-bold">${product.price}</p>
            </div>
            <AddToCartButton product={product} />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductList;