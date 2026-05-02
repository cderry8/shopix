"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts} from "@/redux/slices/productslice";

export default function ProductsPage() {
  const dispatch = useAppDispatch();

  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product._id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
          <img src={product.mainImage} width={150} />
        </div>
      ))}
    </div>
  );
}