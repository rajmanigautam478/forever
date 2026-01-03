import { createContext, useState, useContext } from "react"; // Added useContext
import { ShopContext } from "./ShopContext"; // Import ShopContext

export const CollectionContext = createContext();

const CollectionProvider = ({ children }) => {
  const { allProducts, searchQuery } = useContext(ShopContext); // Get allProducts and global searchQuery

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  const filteredProducts = allProducts.filter((item) => { // Use allProducts
    const matchSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase().trim());

    const matchCategory =
      category.length === 0 || category.includes(item.category);

    const matchSubCategory =
      subCategory.length === 0 ||
      subCategory.includes(item.subCategory);

    return matchSearch && matchCategory && matchSubCategory;
  });


  return (
    <CollectionContext.Provider
      value={{
        filteredProducts,
        category,
        setCategory,
        subCategory,
        setSubCategory,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
};

export default CollectionProvider;




