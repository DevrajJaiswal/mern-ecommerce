import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Signup from "./pages/Signup.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import EditProduct from "./admin/EditProduct.jsx";

const router = createBrowserRouter([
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
    path: "/products/detail/:id",
    element: <ProductDetails />
  },
  {
    path: "/products/:productId",
    element: <ProductDetails/>
  },
  {
    path: "/signup",
    element: <Signup />
  }
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}