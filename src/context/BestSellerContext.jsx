import { createContext } from "react";
import { products } from "../assets/assets";

export const BestSellerContext = createContext();

const BestSellerProvider = ({ children }) => {

  const bestSellerProducts = products.filter(
    (item) => item.bestseller === true
  );

  return (
    <BestSellerContext.Provider value={{ bestSellerProducts }}>
      {children}
    </BestSellerContext.Provider>
  );
};

export default BestSellerProvider;
