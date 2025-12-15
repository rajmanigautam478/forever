import { createContext, useState } from "react";
import { products } from "../assets/assets";

export const CollectionContext = createContext();

const CollectionProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  const filteredProducts = products.filter((item) => {
    const matchSearch =
      search === "" ||
      item.name.toLowerCase().includes(search.toLowerCase());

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
        search,
        setSearch,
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
