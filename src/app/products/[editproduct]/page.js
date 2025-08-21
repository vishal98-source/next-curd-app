"use client";
import { useEffect, useState } from "react";
import "../../style.css";
import Link from "next/link";

export default function Page(props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    getProductDetails();
  }, []);

  const getProductDetails = async () => {
    let productid = props.params.editproduct;
    let productData = await fetch(
      "http://localhost:3000/api/products/" + productid
    );
    productData = await productData.json();
    if (productData.success) {
      let result = productData.result;
      setName(result.name);
      setPrice(result.price);
      setColor(result.color);
      setCompany(result.company);
      setCategory(result.category);
    }
  };

  const updateProduct = async () => {
    let productid = props.params.editproduct;
    let data = await fetch(
      "http://localhost:3000/api/products/" + productid,
      {
        method: "PUT",
        body: JSON.stringify({ name, price, color, category, company }),
      });

    data = await data.json();

    if(data.result)
    {
        alert("Record Updated Successfully")
    }
  };
  return (
    <div className="form-container">
      <h1 className="form-title">Update Product Page</h1>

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

      <button onClick={updateProduct} className="btn">
        Update Product
      </button>
      <Link href={"/products"}>Go To Product Page</Link>
    </div>
  );
}
