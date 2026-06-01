import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash, PenTool, BookOpen } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";

const defaultBookImage = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80";

const BookDetail = () => {
  let { id } = useParams();
  let navigate = useNavigate();
  let [book, setBook] = useState(null);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  async function fetchBook() {
    setLoading(true);
    try {
      let res = await axios.get(`${import.meta.env.VITE_BASE_URL}/product/${id}`);
      let data = res.data;
      if (data.status) {
        setBook(data.fetchBooks);
      }
    } catch (error) {
      setError("Failed to fetch book details.");
    } finally {
      setLoading(false);
    }
  }

  async function deleteBook() {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`${import.meta.env.VITE_BASE_URL}/delete/${id}`);
        toast.success("Book deleted successfully!");
        navigate("/");
      } catch (error) {
        toast.error("Failed to delete book.");
      }
    }
  }

  useEffect(() => {
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg font-medium">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg font-medium">Book not found</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition mb-8 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        {/* Book Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-gray-900 p-8 lg:p-12 relative overflow-hidden">
            <div className="relative flex flex-col lg:flex-row gap-8 items-center lg:items-start">
              {/* Book Cover */}
              <div className="w-48 h-64 bg-gray-800 rounded-2xl overflow-hidden shadow-xl flex-shrink-0">
                <img
                  src={book.image || defaultBookImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Book Info */}
              <div className="text-white text-center lg:text-left flex-1">
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">{book.title}</h1>
                <p className="text-xl text-gray-300 mb-2">By {book.author}</p>
                <p className="text-3xl font-bold mt-4">Rs. {book.price}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{book.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={() => navigate(`/update-book/${book._id}`)}
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <PenTool size={20} />
                Update Book
              </button>
              <button
                onClick={deleteBook}
                className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <Trash size={20} />
                Delete Book
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
