
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../../api/axios.js";

export default function EditProduct() {
    const { productId } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        category: "",
        stock: 0,
        image: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const fetchProduct = async () => {
        try {

            const response = await api.get(`/admin/products/edit/${productId}`);

            const product = response.data;

            setForm({
                title: product.title || "",
                description: product.description || "",
                price: product.price ?? "",
                category: product.category || "",
                stock: product.stock ?? 0,
                image: product.image || "",
            });

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to fetch product."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [productId]);

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSubmitting(true);

        try {
            await api.put(`/products/update/${productId}`, {
                ...form,
                price: Number(form.price),
                stock: Number(form.stock),
            });

            alert("Product updated successfully!");
            navigate("/admin/products");

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update product."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-sm font-medium text-gray-500">
                    Loading product details...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="mx-auto max-w-3xl">

                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-4 text-sm font-medium text-gray-500 hover:text-indigo-600 cursor-pointer"
                    >
                        ← Back
                    </button>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Edit Product
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Update your product information and inventory.
                    </p>
                </div>

                {/* Form Card */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                    {error && (
                        <div className="mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Product Title */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Product Name
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe your product..."
                                rows="4"
                                required
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Price and Stock */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Price (₹)
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Available Stock
                                </label>

                                <input
                                    type="number"
                                    name="stock"
                                    value={form.stock}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Category
                            </label>

                            <input
                                type="text"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                placeholder="Enter category"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Product Image URL
                            </label>

                            <input
                                type="url"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                            {/* Image Preview */}
                            {form.image && (
                                <div className="mt-4">
                                    <p className="mb-2 text-xs font-medium text-gray-500">
                                        Image Preview
                                    </p>

                                    <img
                                        src={form.image}
                                        alt="Product preview"
                                        className="h-32 w-32 rounded-lg border border-gray-200 object-cover"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                            <button
                                type="button"
                                onClick={() => navigate("/admin/products")}
                                className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                            >
                                {submitting ? "Updating..." : "Update Product"}
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
