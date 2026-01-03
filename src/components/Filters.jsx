import { useContext } from "react";
import { CollectionContext } from "../context/CollectionContext";

const Filters = () => {
  const {
    category,
    setCategory,
    subCategory,
    setSubCategory,
  } = useContext(CollectionContext);

  const toggle = (value, state, setState) => {
    if (state.includes(value)) {
      setState(state.filter((item) => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  return (
    <div className="space-y-8 p-4 bg-white rounded-lg shadow-sm">

      {/* CATEGORY FILTER */}
      <div>
        <h3 className="font-bold text-xl mb-4 text-gray-800">CATEGORIES</h3>

        <label className="flex items-center gap-3 mb-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={category.includes("Men")}
            onChange={() => toggle("Men", category, setCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Men
        </label>

        <label className="flex items-center gap-3 mb-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={category.includes("Women")}
            onChange={() => toggle("Women", category, setCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Women
        </label>

        <label className="flex items-center gap-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={category.includes("Kids")}
            onChange={() => toggle("Kids", category, setCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Kids
        </label>
      </div>

      {/* SUB CATEGORY FILTER */}
      <div>
        <h3 className="font-bold text-xl mb-4 text-gray-800">TYPE</h3>

        <label className="flex items-center gap-3 mb-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={subCategory.includes("Topwear")}
            onChange={() => toggle("Topwear", subCategory, setSubCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Topwear
        </label>

        <label className="flex items-center gap-3 mb-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={subCategory.includes("Bottomwear")}
            onChange={() => toggle("Bottomwear", subCategory, setSubCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Bottomwear
        </label>

        <label className="flex items-center gap-3 cursor-pointer text-gray-700">
          <input
            type="checkbox"
            checked={subCategory.includes("Winterwear")}
            onChange={() => toggle("Winterwear", subCategory, setSubCategory)}
            className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 transition duration-150 ease-in-out"
          />
          Winterwear
        </label>
      </div>

    </div>
  );
};

export default Filters;
