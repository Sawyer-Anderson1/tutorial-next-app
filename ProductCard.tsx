// "use client"; // will make the whole thing client-side,
// but we want to have as much server-side as possible for SEO, resource efficiency, etc.

import React from "react";
import AddToCart from "../AddToCart";
import styles from "./ProductCard.module.css";

const ProductCard = () => {
  return (
    <>
      <div className="p-5 my-5">
        <h3>Product 1</h3>
        <AddToCart />
      </div>
    </>
  );
};

export default ProductCard;
