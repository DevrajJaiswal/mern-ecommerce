import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Signup from "./pages/Signup.jsx";
import AddProduct from "./pages/admin/AddProduct.jsx";
import ProductList from "./pages/admin/ProductList.jsx";
import EditProduct from "./pages/admin/EditProduct.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import CustomerLayout from "./layouts/CustomerLayout.jsx";
import Cart from "./pages/Cart.jsx";
import CheckoutAddress from "./pages/CheckoutAddress.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckoutSuccess from "./pages/CheckoutSuccess.jsx";
import OrderList from "./pages/admin/OrderList.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import OrderDetails from "./pages/OrderDetails.jsx";
import AdminOrderDetials from "./pages/admin/AdminOrderDetails.jsx";
import NotFound from "./pages/NotFound.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";

const router = createBrowserRouter([
  { 
    path: "/",
    element: <CustomerLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/products/detail/:id",
        element: <ProductDetails />
      },
      {
        path: "/products/:productId",
        element: <ProductDetails />
      },
      {
        path: "/cart",
        element: <Cart />
      },
      {
        path: "/orders",
        element: <OrderHistory />
      },
      {
        path: "/orders/:orderId",
        element: <OrderDetails />
      },
      {
        path: "/checkout-address",
        element: <CheckoutAddress />
      },
      {
        path: "/checkout",
        element: <Checkout />
      },
      {
        path: "/checkout/success/:orderId",
        element: <CheckoutSuccess />
      },
    ]
  },

  // Customer Authentication routes
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/login",
    element: <Login />
  },

  // Admin Authentication routes
  {
    path: "/admin/login",
    element: <AdminLogin />
  },

  // Admin routes
  { 
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "/admin/signup",
        element: <Signup />
      },
      {
        path: "/admin/login",
        element: <Login />
      },
      {
        path: "/admin/products",
        element: <ProductList />
      },
      {
        path: "/admin/products/add",
        element: <AddProduct />
      },
      {
        path: "/admin/products/edit/:productId",
        element: <EditProduct />
      },
      {
        path: "/admin/orders",
        element: <OrderList />
      },
      {
        path: "/admin/orders/:orderId",
        element: <AdminOrderDetials />
      },
      {
        path: "/admin/products/detail/:id",
        element: <ProductDetails />
      },
      {
        path: "/admin/products/:productId",
        element: <ProductDetails />
      },
      {
        path: "/admin/orders",
        element: <OrderHistory />
      },
      {
        path: "/admin/orders/:orderId",
        element: <OrderDetails />
      },
    ]
  },

  // Not found route
  {
    path: "*",
    element: <NotFound />
  },
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}