import ProductList from "./components/ProductList";
import CartCount from "./components/CartCount";
import CartList from "./components/CartList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <nav className="flex items-center gap-3 bg-orange-50 px-3 py-2 shadow-sm">
        <span className="rounded-lg bg-amber-600 p-2 text-white">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="5" y="5" width="14" height="10" rx="1" />
            <path d="M2 19h20" />
          </svg>
        </span>
        <h1 className="font-bold">Simba&rsquo;s Shop</h1>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <ProductList />

          <aside className="rounded-xl bg-white p-6 shadow lg:sticky lg:top-6">
            <h2 className="text-xl font-semibold">Your cart</h2>
            <CartCount />
            <CartList />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default App;