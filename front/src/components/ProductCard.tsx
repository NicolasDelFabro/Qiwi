import React from "react";
import IProducts from "../interfaces/IProducts";

interface ProductCardProps {
  product: IProducts;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="w-screen">
      <div className="container flex flex-row items-center w-[90%] sm:w-[80%] h-auto mb-[25px] bg-slate-200 hover:shadow-2xl shadow-slate-400 rounded-lg border-0 mx-auto p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] rounded-lg"
        />
        <div className="flex flex-col justify-between ml-4 sm:ml-10 flex-1">
          <h2 className="text-lg sm:text-xl">{product.name}</h2>
          <p className="text-xl sm:text-2xl mt-2 sm:mt-0">${product.price}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
