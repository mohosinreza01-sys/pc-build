import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import BuildPC from "../pages/BuildPC";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Contact from "../pages/Contact";
import ProductCard from "../components/ProductCard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "shop",
        element: <Shop />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "build-pc",
        element: <BuildPC />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "*",
        element: <h1>404 Not Found</h1>,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: 'productcard',
        element: <ProductCard />
      }
    ],
  },

]);

export default router;