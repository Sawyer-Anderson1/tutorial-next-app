"use client"; // will make the whole thing client-side,
// but we want to have as much server-side as possible for SEO, resource efficiency, etc.
// so we only include use client for interactive/event-based markups
import React from "react";

const AddToCart = () => {
  return (
    <button className="btn btn-primary" onClick={() => console.log("Click")}>
      Add to Cart
    </button>
  );
};

export default AddToCart;
