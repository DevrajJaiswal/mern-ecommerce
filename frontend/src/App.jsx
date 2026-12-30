import { createBrowserRouter, Outlet, RouterProvider } from "react-router";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Signup from "./pages/Signup.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import Navbar from "./components/Navbar.jsx";
import Cart from "./pages/Cart.jsx";
import CheckoutAddress from "./pages/CheckoutAddress.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckoutSuccess from "./pages/CheckoutSuccess.jsx";
import OrderList from "./admin/OrderList.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import OrderDetails from "./pages/OrderDetails.jsx";
import AdminOrderDetials from "./admin/AdminOrderDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/login",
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
        element: <OrderList/>
      },
      {
        path: "/admin/orders/:orderId",
        element: <AdminOrderDetials/>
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
        path: "/signup",
        element: <Signup />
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
        element: <CheckoutAddress/>
      },
      {
        path: "/checkout",
        element: <Checkout/>
      },
      {
        path: "/checkout/success/:orderId",
        element: <CheckoutSuccess/>
      },
      {
        path: "*",
        element: <NotFound/>
      },
    ]
  }
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}