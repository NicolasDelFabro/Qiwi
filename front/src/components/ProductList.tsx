import React from "react";
import { getProducts } from "../helpers/product.helpers";
import ProductCard from "./ProductCard";
import Link from "next/link";

const ProductList = async () => {
  const products = await getProducts();
  return (
    <div className="flex justify-center">
      <div className="flex flex-col bg-slate-300 pt-[25px]">
        {products.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
