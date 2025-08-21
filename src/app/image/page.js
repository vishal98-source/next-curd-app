"use client";

import { useState } from "react";

export default function ImagePage() {
  const [file, setFile] = useState();

  const onSubmitImage = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.set('file', file);
    let result = await fetch("../api/upload", {
      method: "POST",
      body: data,
    });
    result = await result.json();
    if (result.success) {
      alert("File Uploaded Successfully");
    }
  };
  return (
    <main>
      <h1>Upload Images</h1>
      <br />
      <br />
      <br />
      <form onSubmit={onSubmitImage}>
        <input
          type="file"
          name="file"
          onChange={(e) => setFile(e.target.files?.[0])}
        />
        <button type="submit">Upload Image</button>
      </form>
    </main>
  );
}
