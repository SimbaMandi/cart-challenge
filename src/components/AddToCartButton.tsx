import type { Product } from "../products";
import { useCartStore } from "../store/cartStore";

type Props = { product: Product };

const AddToCartButton = ({ product }: Props) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => {
    addItem(product);
  };

  return (
  <button
    onClick={handleClick}
    className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
  >
    Add to Cart
  </button>
);
};

export default AddToCartButton;