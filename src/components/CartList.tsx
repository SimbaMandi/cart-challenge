import { useEffect } from "react";
import { useCartStore } from "../store/cartStore";

const CartList = () => {
  const items = useCartStore((state) => state.items);
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const clearCart = useCartStore((state) => state.clearCart);
  const fetchCart = useCartStore((state) => state.fetchCart);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <>
      <ul>
        {items.length === 0 ? (
          <li>Your cart is empty</li>
        ) : (
          items.map((item, index) => (
            <li key={index}>
              {item.name}, ${item.price}
            </li>
          ))
        )}
      </ul>
      <p>Total: ${total}</p>
      <button onClick={clearCart} disabled={items.length === 0}>
        Clear cart
      </button>
    </>
  );
};

export default CartList;