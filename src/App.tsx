import ProductList from "./components/ProductList";
import CartCount from "./components/CartCount";
import CartList from "./components/CartList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 text-gray-800">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold">Shop</h1>
        <ProductList />

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Your cart</h2>
          <CartCount />
          <CartList />
        </div>
      </div>
    </div>
  );
};

export default App;