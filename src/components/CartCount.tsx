import { useCartStore } from "../store/cartStore";

const CartCount = () => {
  const items = useCartStore((state) => state.items);

  return <p>{items.length} items in cart</p>;
};

export default CartCount;