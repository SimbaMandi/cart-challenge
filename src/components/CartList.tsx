import { useCartStore } from "../store/cartStore";

const CartList = () => {
  const items = useCartStore((state) => state.items);

  return (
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
  );
};

export default CartList;