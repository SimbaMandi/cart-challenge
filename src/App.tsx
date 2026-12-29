import ProductList from "./components/ProductList";
import CartCount from "./components/CartCount";
import CartList from "./components/CartList";

const App = () => {
  return (
    <div>
      <h1>Shop</h1>
      <ProductList />
      <h2>Your cart</h2>
      <CartCount />
      <CartList />
    </div>
  );
};

export default App;