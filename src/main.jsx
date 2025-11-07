import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./Layouts/RootLayout";
import Home from "./Components/Home/Home";
import AllProducts from "./Components/AllProducts/AllProducts";
import AuthProvider from "./Context/AuthProvider";
import Register from "./Components/Register/Register";
import PrivateRoutes from "./Private/PrivateRoutes";
import MyProducts from "./Components/MyProducts/MyProducts";
import MyBids from "./Components/MyBids/MyBids";
import Login from "./Components/Login/Login";
import CreateProduct from "./Components/CreateProduct/CreateProduct";
import ProductDetails from "./Components/ProductDetails/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allProducts",
        Component: AllProducts,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/myProducts",
        element: (
          <PrivateRoutes>
            <MyProducts></MyProducts>
          </PrivateRoutes>
        ),
      },
      {
        path: "/myBids",
        element: (
          <PrivateRoutes>
            <MyBids></MyBids>
          </PrivateRoutes>
        ),
      },
      {
        path: "/createProduct",
        element: (
          <PrivateRoutes>
            <CreateProduct></CreateProduct>
          </PrivateRoutes>
        ),
      },
      {
        path: "/productsDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        element: (
          <PrivateRoutes>
            <ProductDetails></ProductDetails>
          </PrivateRoutes>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
