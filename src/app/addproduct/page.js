"use client";
import { useState } from "react";
import "../style.css";

export default function Page() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState("");

  const addProduct = async () => {
    let result = await fetch("http://localhost:3000/api/products", {
      method: "POST",
      body: JSON.stringify({ name, price, color, company, category }),
    });

    result = await result.json();
    if (result.success) {
      alert("New Product Added");
    }
  };
  return (
    <div className="form-container">
      <h1 className="form-title">Add Product Page</h1>

      <label className="label">Product Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Product Name"
        className="input"
      />

      <label className="label">Product Price</label>
      <input
        type="text"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Enter Product Price"
        className="input"
      />

      <label className="label">Product Color</label>
      <input
        type="text"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        placeholder="Enter Product Color"
        className="input"
      />

      <label className="label">Product Company</label>
      <input
        type="text"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Enter Product Company"
        className="input"
      />

      <label className="label">Product Category</label>
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter Product Category"
        className="input"
      />

      <button onClick={addProduct} className="btn">
        Add Product
      </button>
    </div>
  );
}
