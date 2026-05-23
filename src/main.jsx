import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ProductProvider from './context/ProductContext.jsx';
import { RouterProvider } from 'react-router-dom';
import router from "./routes/route";
import CartProvider from './context/CartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    <ProductProvider>
      <RouterProvider router={router} />
    </ProductProvider>
    </CartProvider>
  </StrictMode>
)



