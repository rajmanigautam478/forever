import { createContext, useContext } from "react";
import { ShopContext } from "./ShopContext"; // Import ShopContext

export const BestSellerContext = createContext();

const BestSellerProvider = ({ children }) => {
  const { allProducts } = useContext(ShopContext); // Get allProducts from ShopContext

  const bestSellerProducts = allProducts.filter(
    (item) => item.bestseller === true
  );

  return (
    <BestSellerContext.Provider value={{ bestSellerProducts }}>
      {children}
    </BestSellerContext.Provider>
  );
};

export default BestSellerProvider;
