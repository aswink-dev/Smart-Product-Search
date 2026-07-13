import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Loader from "./components/Loader";
import Message from "./components/Message";
import useDebounce from "./hooks/useDebounce";
import { searchProducts } from "./services/api";

function App() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setProducts([]);
      setError("");
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await searchProducts(debouncedSearch);

        setProducts(data);
      } catch (err) {
        setError("Something went wrong. Please try again.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Hero Section */}
      <header className="px-6 pt-16 pb-10 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Smart Product Search
        </h1>

        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          Search thousands of products instantly with a smooth debounced search
          experience powered by React.
        </p>
      </header>

      {/* Search */}
      <main className="max-w-7xl mx-auto px-4">
        <SearchBar value={search} onChange={setSearch} />

        {/* Initial State */}
        {!debouncedSearch && !loading && (
          <div className="mt-20 text-center">
            <div className="text-7xl mb-4">🛍️</div>

            <h2 className="text-2xl font-semibold text-gray-800">
              Start Searching
            </h2>

            <p className="mt-2 text-gray-500">
              Type a product name above to discover amazing products.
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-10">
            <Loader />
          </div>
        )}

        {/* Error */}
        {!loading && error && <Message text={error} type="error" />}

        {/* No Results */}
        {!loading && !error && debouncedSearch && products.length === 0 && (
          <Message text="No products found." type="error" />
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <ProductList products={products} />
        )}
      </main>
    </div>
  );
}

export default App;
