import { useContext } from "react";
import { CollectionContext } from "../context/CollectionContext";

const SearchBar = () => {
  const { search, setSearch } = useContext(CollectionContext);

  return (
    <input
      type="text"
      placeholder="Search products"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border px-4 py-2"
    />
  );
};

export default SearchBar;
