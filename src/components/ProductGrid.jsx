import { useContext } from "react";
import { CollectionContext } from "../context/CollectionContext";

const ProductGrid = () => {
  const { filteredProducts } = useContext(CollectionContext);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {filteredProducts.map((item) => (
        <div key={item._id}>
          <img src={item.image[0]} className="w-full" />
          <p className="text-sm mt-2">{item.name}</p>
          <p className="font-semibold">₹{item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
