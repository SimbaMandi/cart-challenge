import ProductList from "./components/ProductList";
import CartCount from "./components/CartCount";
import CartList from "./components/CartList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10 text-gray-800">
      <div className="mx-auto max-w-6xl">
        <h1 className="-mt-4 mb-6 text-lg font-bold">Shop</h1>

        <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <ProductList />

          <aside className="rounded-xl bg-white p-6 shadow lg:sticky lg:top-6">
            <h2 className="text-xl font-semibold">Your cart</h2>
            <CartCount />
            <CartList />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default App;