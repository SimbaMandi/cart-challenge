import { useCartStore } from "../store/cartStore";

const CartList = () => {
  const items = useCartStore((state) => state.items);
  const total = items.reduce((sum, item) => sum + item.price, 0);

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
    </>
  );
};

export default CartList;