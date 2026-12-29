import type { Product } from "../products";
import { useCartStore } from "../store/cartStore";

type Props = { product: Product };

const AddToCartButton = ({ product }: Props) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => {
    addItem(product);
  };

  return <button onClick={handleClick}>Add to Cart</button>;
};

export default AddToCartButton;