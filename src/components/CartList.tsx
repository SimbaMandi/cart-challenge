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
      <ul className="my-4 divide-y divide-gray-200">
        {items.length === 0 ? (
          <li className="py-2 text-gray-500">Your cart is empty</li>
        ) : (
          items.map((item, index) => (
            <li key={index} className="flex justify-between py-2">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </li>
          ))
        )}
      </ul>
      <p className="flex justify-between border-t pt-3 text-lg font-bold">
        <span>Total</span>
        <span>${total}</span>
      </p>
      <button
        onClick={clearCart}
        disabled={items.length === 0}
        className="mx-auto mt-4 block rounded-lg border border-amber-600 bg-orange-50 px-8 py-2 font-medium text-gray-800 hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Clear cart
      </button>
    </>
  );
};

export default CartList;