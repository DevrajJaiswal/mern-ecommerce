
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import api from "../api/axios.js";

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const controller = new AbortController();

    const fetchProductDetail = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          `/products/edit/${productId}`,
          { signal: controller.signal }
        );

        const data = response.data;

        setProduct(data.product || data);

      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
            "Failed to fetch product details."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProductDetail();

    return () => {
      controller.abort();
    };

  }, [productId]);

  const addToCart = async (productId) => {
    if (!userId) {
      alert('Please login to add itmes in your cart.');
      return;
    }
    try {
      const res = await api.post('/cart/add', {
        userId,
        productId
      })

      if (res.status === 200) {
        alert(res.data.message);
      }

    } catch (error) {
      console.error(error.response?.data?.message, error)
    }

    window.dispatchEvent(
        new Event('cartUpdated')
    );
  }

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">
          Loading product details...
        </p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <p className="text-red-600">{error}</p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">

      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-sm font-semibold text-gray-500 hover:text-indigo-600 cursor-pointer"
        >
          ← Back
        </button>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

          {/* Product Image */}
          <div className="flex items-center justify-center overflow-hidden rounded-xl bg-gray-100">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="h-80 w-full object-contain md:h-[450px]"
              />
            ) : (
              <div className="flex h-80 items-center justify-center text-7xl">
                📦
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-600">
              {product.category}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-gray-900">
              {product.title}
            </h1>

            <p className="mt-5 text-3xl font-bold text-indigo-600">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            <div className="my-6 border-t border-gray-100"></div>

            <h3 className="text-lg font-semibold text-gray-900">
              Product Description
            </h3>

            <p className="mt-3 leading-7 text-gray-500">
              {product.description}
            </p>

            {/* Stock Information */}
            <div className="mt-6">
              <span className={`text-sm font-semibold ${product.stock > 0
                ? "text-green-600"
                : "text-red-600"
                }`}>
                {product.stock > 0
                  ? `In Stock (${product.stock} available)`
                  : "Out of Stock"}
              </span>
            </div>

            {/* Action Button */}
            <button
              disabled={product.stock <= 0}
              onClick={() => addToCart(productId)}
              className="mt-8 w-full rounded-xl bg-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              Add to Cart
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
