
import { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../api/axios.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/products", {
          params: {
            search,
            category,
          },
          signal: controller.signal,
        });

        const data = response.data;

        setProducts(data.products || data);

      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
            "Failed to fetch products."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [search, category]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-indigo-600 px-4 py-16 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Welcome to Our Store
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
          Discover quality products at the best prices.
          Find exactly what you're looking for.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">

          <div className="flex-1">
            <input
              type="search"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by title..."
              aria-label="Search products"
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="sm:w-56">
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">All Categories</option>
              <option value="Books">Books</option>
              <option value="Vehicle">Vehicle</option>
            </select>
          </div>
        </div>

        {/* Product Count */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Our Products
          </h2>

          <p className="text-sm text-gray-500">
            {products.length} Products
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <p className="text-gray-500">
              Loading products...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
            <p className="text-4xl">📦</p>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              No Products Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or category filter.
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {products.map((product) => (
              <div
                key={product._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Product Image */}
                <Link to={`/products/${product._id}`}>
                  <div className="h-52 overflow-hidden bg-gray-100">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl">
                        📦
                      </div>
                    )}
                  </div>
                </Link>

                {/* Product Details */}
                <div className="p-5">

                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                    {product.category}
                  </span>

                  <Link to={`/products/${product._id}`}>
                    <h3 className="mt-3 truncate text-lg font-bold text-gray-900 hover:text-indigo-600">
                      {product.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                    {product.description}
                  </p>

                  {/* Price and Stock */}
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">

                    <span className="text-xl font-bold text-indigo-600">
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </span>

                    <span className={`text-xs font-semibold ${product.stock > 0
                        ? "text-green-600"
                        : "text-red-600"
                      }`}>
                      {product.stock > 0
                        ? "In Stock"
                        : "Out of Stock"}
                    </span>

                  </div>

                  {/* View Product Button */}
                  <Link
                    to={`/products/${product._id}`}
                    className="mt-5 block w-full rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    View Product →
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}
