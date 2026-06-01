import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { PlusCircle } from "lucide-react";
const AddBook = () => {
    let navigate = useNavigate()
  let [book, setBook] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    image: "",
  });

  function handleChange(e) {
    setBook({ ...book, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let res = await axios.post(`${import.meta.env.VITE_BASE_URL}/add`, book);
      let data = res.data;
      if (data.status) {
        toast.success(data.message);
        navigate("/")
        setBook({
          title: "",
          author: "",
          description: "",
          price: "",
          image: "",
        });
      }
    } catch (error) {   
      toast.error(error.response?.data?.message || "Failed to add book.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white text-black rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-200">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <PlusCircle className="text-white" size={32} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            Add New Book
          </h1>
          <p className="text-gray-500 text-lg">
            Enter book details and add it to your collection
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-2 font-semibold text-gray-700">Book Title</label>
            <input
              type="text"
              placeholder="Enter book title"
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300"
              name="title"
              value={book.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Price</label>
            <input
              name="price"
              value={book.price}
              onChange={handleChange}
              type="number"
              placeholder="Enter price"
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Author</label>
            <input
              name="author"
              value={book.author}
              onChange={handleChange}
              type="text"
              placeholder="Enter author name"
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              value={book.description}
              onChange={handleChange}
              rows="5"
              placeholder="Write short book description"
              className="w-full resize-none rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300"
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">Image URL</label>
            <input
              name="image"
              value={book.image}
              onChange={handleChange}
              type="url"
              placeholder="Enter image URL (optional)"
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
