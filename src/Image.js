import React from "react";
import product from "./product";

function Image() {
  console.log(product.image)
  return (
    <img
      src={product.image}
      alt={product.name}
    />
  );
}

export default Image;
