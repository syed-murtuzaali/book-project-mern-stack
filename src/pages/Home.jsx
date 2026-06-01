import React, { useState, useEffect } from "react";
import { Trash2, Edit, Search, Filter, ArrowUpDown, Book, Trash, PenTool } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const defaultBookImage = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80";
const Home = () => {
  let navigate = useNavigate();
  let [books, setBooks] = useState([]);
  let [count, setCount] = useState(0);
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState("");
  let [searchTerm, setSearchTerm] = useState("");
  let [priceFilter, setPriceFilter] = useState("");
  let [sortBy, setSortBy] = useState("newest");

  async function deleteBook(id) {
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/delete/${id}`);
      getBooks();
    } catch (err) {
      setError("Failed to delete book.");
    }
  }

  async function deleteAllBooks() {
    if (window.confirm("Are you sure you want to delete ALL books? This action cannot be undone.")) {
      try {
        await axios.delete(`${import.meta.env.VITE_BASE_URL}/deleteAll`);
        getBooks();
      } catch (err) {
        setError("Failed to delete all books.");
      }
    }
  }
  async function getBooks() {
    setLoading(true);
    try {
      let res = await axios.get(import.meta.env.VITE_BASE_URL);
      let data = res.data;
      if (data.status) {
        setBooks(data.fetchBooks);
        setCount(data.count);
      }
    } catch (err) {
      setError("Failed to fetch books.");
    } finally {
      setLoading(false);
    }
  }

  // Filter and sort books
  let filteredBooks = books.filter((book) => {
    let matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       book.author.toLowerCase().includes(searchTerm.toLowerCase());
    let matchesPrice = priceFilter === "" || book.price == priceFilter;
    return matchesSearch && matchesPrice;
  });

  // Sort books
  let sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    } else if (sortBy === "priceLow") {
      return a.price - b.price;
    } else if (sortBy === "priceHigh") {
      return b.price - a.price;
    } else if (sortBy === "titleAZ") {
      return a.title.localeCompare(b.title);
    } else if (sortBy === "titleZA") {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });
  useEffect(() => {
    getBooks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
              Book Store
            </h1>
            <p className="text-gray-600 text-lg">
              Total Books: <span className="font-bold text-gray-900">{count}</span>
              {sortedBooks.length !== count && (
                <span className="text-gray-400 ml-2">({sortedBooks.length} shown)</span>
              )}
            </p>
          </div>
          <button
            onClick={deleteAllBooks}
            className="px-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 self-start sm:self-center transform hover:scale-105 active:scale-95"
          >
            <Trash size={20} />
            Delete All Books
          </button>
        </div>

        {/* Search, Filter, and Sort Controls */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300 outline-none bg-white"
              />
            </div>

            {/* Price Filter */}
            <div className="relative group">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors" size={20} />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300 outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="">All Prices</option>
                <option value="300">Rs. 300</option>
                <option value="350">Rs. 350</option>
                <option value="380">Rs. 380</option>
                <option value="400">Rs. 400</option>
                <option value="420">Rs. 420</option>
                <option value="450">Rs. 450</option>
                <option value="480">Rs. 480</option>
                <option value="500">Rs. 500</option>
                <option value="550">Rs. 550</option>
                <option value="600">Rs. 600</option>
              </select>
            </div>

            {/* Sort */}
            <div className="relative group">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors" size={20} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-gray-900 focus:ring-4 focus:ring-gray-900/10 transition-all duration-300 outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="titleAZ">Title: A to Z</option>
                <option value="titleZA">Title: Z to A</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6 pb-12">
        {sortedBooks.length > 0 ? (
          sortedBooks.map((book, index) => (
          <div
            key={book._id}
            className="group relative bg-white text-black rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Delete Button */}
            <button
              onClick={() => deleteBook(book._id)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-110 active:scale-95"
            >
              <Trash size={18} />
            </button>

            {/* Update Button */}
            <button
              onClick={() => navigate(`/update-book/${book._id}`)}
              className="absolute top-4 right-16 z-10 w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-110 active:scale-95"
            >
              <PenTool size={18} />
            </button>

            <div className="relative h-48 rounded-xl overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
              <img
                src={book.image || defaultBookImage}
                alt={book.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="space-y-3 relative">
              <h2 className="text-xl font-bold line-clamp-1 text-gray-900 group-hover:text-gray-700 transition-colors">{book.title}</h2>

              <p className="text-sm text-gray-500">
                By <span className="font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{book.author}</span>
              </p>

              <p className="text-gray-600 text-sm leading-6 line-clamp-3">
                {book.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-2xl font-bold text-gray-900">
                  Rs. {book.price}
                </span>

                <button 
                  onClick={() => navigate(`/book/${book._id}`)}
                  className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
              <Search className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500 text-lg">No books found matching your criteria.</p>
              <button
                onClick={() => { setSearchTerm(""); setPriceFilter(""); }}
                className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
