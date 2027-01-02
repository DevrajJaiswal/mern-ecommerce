
import { useState, useEffect } from "react";
import api from "../../api/axios.js";
import { Link } from "react-router";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadProducts = async () => {
        try {
            const response = await api.get("/products");

            setProducts(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load products."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await api.delete(`/products/delete/${id}`);

            setProducts((prev) =>
                prev.filter((product) => product._id !== id)
            );
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete product.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Products
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">
                            Manage and track all your store products.
                        </p>
                    </div>

                    <Link
                        to="/admin/products/add"
                        className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                    >
                        + Add Product
                    </Link>
                </div>

                {/* Product Count */}
                <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-gray-500">
                        Total Products
                    </p>
                    <p className="mt-1 text-3xl font-bold text-gray-900">
                        {products.length}
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="rounded-xl bg-white py-16 text-center">
                        <p className="text-sm font-medium text-gray-500">
                            Loading products...
                        </p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="rounded-xl bg-red-50 p-5 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && products.length === 0 && (
                    <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                        <div className="mb-4 text-5xl">📦</div>

                        <h2 className="text-xl font-bold text-gray-900">
                            No products found
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Start adding products to your store.
                        </p>

                        <Link
                            to="/admin/products/add"
                            className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Add Your First Product
                        </Link>
                    </div>
                )}

                {/* Products Grid */}
                {!loading && !error && products.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {products.map((product) => (
                            <div
                                key={product._id}
                                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                {/* Image */}
                                <div className="h-52 overflow-hidden bg-gray-100">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="h-full w-full object-cover transition duration-300 hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-5xl">
                                            📦
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-5">

                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                                            {product.category}
                                        </span>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                product.stock > 0
                                                    ? "bg-green-50 text-green-600"
                                                    : "bg-red-50 text-red-600"
                                            }`}
                                        >
                                            {product.stock > 0
                                                ? "In Stock"
                                                : "Out of Stock"}
                                        </span>
                                    </div>

                                    <h2 className="truncate text-lg font-bold text-gray-900">
                                        {product.title}
                                    </h2>

                                    <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                                        {product.description}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between">
                                        <p className="text-xl font-bold text-indigo-600">
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            Stock: {product.stock}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">

                                        <Link
                                            to={`/admin/products/edit/${product._id}`}
                                            className="flex-1 rounded-lg border border-indigo-200 px-3 py-2 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(product._id)}
                                            className="flex-1 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 cursor-pointer"
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </div>
        </div>
    );
}
