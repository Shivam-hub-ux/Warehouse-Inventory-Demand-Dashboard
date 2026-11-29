
import React from "react";

function InventoryAlert() {
  const products = [
    { name: "Laptop", stock: 20, minimum: 10 },
    { name: "Mouse", stock: 5, minimum: 10 },
    { name: "Keyboard", stock: 0, minimum: 10 }
  ];

  return (
    <div>
      <h2>Inventory Alerts</h2>

      {products.map((product, index) => {
        let status;

        if (product.stock === 0) {
          status = "Out of Stock";
        } else if (product.stock <= product.minimum) {
          status = "Low Stock";
        } else {
          status = "In Stock";
        }

        return (
          <p key={index}>
            {product.name} - {product.stock} -
            <b> {status}</b>
          </p>
        );
      })}
    </div>
  );
}

export default InventoryAlert;
