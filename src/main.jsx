
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ShopContextProvider from "./context/ShopContext";
import BestSellerProvider from "./context/BestSellerContext.jsx";
import CollectionProvider from "./context/CollectionContext"; // ✅ ADD THIS
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ShopContextProvider>
      <BestSellerProvider>
        <CollectionProvider>
          <App />
        </CollectionProvider>
      </BestSellerProvider>
    </ShopContextProvider>
  </BrowserRouter>
);

