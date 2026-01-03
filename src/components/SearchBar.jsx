import { useContext } from "react";
import { CollectionContext } from "../context/CollectionContext";

const SearchBar = () => {
  const { search, setSearch } = useContext(CollectionContext);

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ease-in-out text-gray-700 placeholder-gray-400"
    />
  );
};

export default SearchBar;
