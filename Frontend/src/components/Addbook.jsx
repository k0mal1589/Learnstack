import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import bookSVG from "../assets/Exams-bro.svg"; // your svg image for left side
import { Image, FileText, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

function AddBook() {
  const [authUser] = useAuth();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  if (authUser?.email !== "swaraj.komal06@gmail.com") {
    return (
      <div className="p-6 text-center text-red-500 font-bold">
        Access Denied - Admin Only
      </div>
    );
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handlePdfChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleAddBook = async () => {
    if (!title || !category || !price || !imageFile || !pdfFile) {
      alert("Please fill all fields and upload files");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("image", imageFile);
      formData.append("pdf", pdfFile);

      await axios.post(
        "http://localhost:4001/book/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "x-admin-email": authUser.email, // ✅ MOVE EMAIL HERE
          },
        }
      );

      alert("Book added & subscribers notified!");
      setTitle("");
      setCategory("");
      setPrice("");
      setImageFile(null);
      setPdfFile(null);
      setPreviewImage(null);
    } catch (err) {
      console.error(err);
      alert("Error adding book");
    }
  };

  return (
    <div className="max-w-6xl mx-auto my-10 bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
      {/* Left side - SVG illustration */}
      <div className="md:w-1/2 bg-pink-50 dark:bg-pink-900 flex items-center justify-center p-6">
        <img src={bookSVG} alt="Add Book" className="w-64 h-64" />
      </div>
       <Link to="/"
                    className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                    onClick={() => document.getElementById("my_modal_3").close()}
                  >
                    ✕
                  </Link>

      {/* Right side - Form */}
      <div className="md:w-1/2 p-8 flex flex-col justify-center gap-4">
        <h2 className="text-2xl font-bold text-pink-500 mb-4">Upload Learning Resource</h2>

        <input
          type="text"
          placeholder="Book Title"
          className="input input-bordered w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          className="input input-bordered w-full"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          className="input input-bordered w-full"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Image Upload */}
<div
  className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-pink-500 transition"
  onClick={() => document.getElementById("imageInput").click()}
>
  <input
    id="imageInput"
    type="file"
    accept="image/*"
    hidden
    onChange={handleImageChange}
  />

  {!previewImage ? (
    <div className="flex flex-col items-center gap-2 text-gray-500">
      <Image size={32} />
      <p>Upload Book Cover</p>
    </div>
  ) : (
    <div className="relative">
      <img
        src={previewImage}
        alt="Preview"
        className="w-32 h-32 object-cover rounded-lg mx-auto"
      />
      <CheckCircle
        size={22}
        className="text-green-500 absolute -top-2 -right-2 bg-white rounded-full"
      />
    </div>
  )}
</div>

{/* PDF Upload */}
<div
  className="border-2 border-dashed rounded-lg p-4 cursor-pointer hover:border-pink-500 transition"
  onClick={() => document.getElementById("pdfInput").click()}
>
  <input
    id="pdfInput"
    type="file"
    accept="application/pdf"
    hidden
    onChange={handlePdfChange}
  />

  {!pdfFile ? (
    <div className="flex items-center justify-center gap-2 text-gray-500">
      <FileText size={28} />
      <p>Upload PDF File</p>
    </div>
  ) : (
    <div className="flex items-center gap-3 text-green-600 font-medium">
      <FileText size={28} />
      <span className="truncate">{pdfFile.name}</span>
      <CheckCircle size={20} />
    </div>
  )}
</div>


        <button
          className="btn btn-pink w-full mt-4 hover:scale-105 transition-transform"
          onClick={handleAddBook}
        >
          Add Book
        </button>
      </div>
    </div>
  );
}

export default AddBook;
