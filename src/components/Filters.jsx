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
    <div className="space-y-8">

      {/* CATEGORY FILTER */}
      <div>
        <h3 className="font-semibold text-lg mb-3">CATEGORIES</h3>

        <label className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={category.includes("Men")}
            onChange={() => toggle("Men", category, setCategory)}
          />
          Men
        </label>

        <label className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={category.includes("Women")}
            onChange={() => toggle("Women", category, setCategory)}
          />
          Women
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={category.includes("Kids")}
            onChange={() => toggle("Kids", category, setCategory)}
          />
          Kids
        </label>
      </div>

      {/* SUB CATEGORY FILTER */}
      <div>
        <h3 className="font-semibold text-lg mb-3">TYPE</h3>

        <label className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={subCategory.includes("Topwear")}
            onChange={() => toggle("Topwear", subCategory, setSubCategory)}
          />
          Topwear
        </label>

        <label className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={subCategory.includes("Bottomwear")}
            onChange={() => toggle("Bottomwear", subCategory, setSubCategory)}
          />
          Bottomwear
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={subCategory.includes("Winterwear")}
            onChange={() => toggle("Winterwear", subCategory, setSubCategory)}
          />
          Winterwear
        </label>
      </div>

    </div>
  );
};

export default Filters;
