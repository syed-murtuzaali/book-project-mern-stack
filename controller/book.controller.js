import Book from "../model/user.schema.js";

export let getBook = async (req, res) => {
  let fetchBooks = await Book.find();
  let count = await Book.countDocuments();
  res.status(200).json({
    status: true,
    fetchBooks,
    count,
  });
};

export let bookFilter = async (req, res) => {
  let { price } = req.query;
  let fetchBooks = await Book.find({ price });
  res.status(200).json({
    status: true,
    fetchBooks,
  });
};

export let getBookById = async (req, res) => {
  let { id } = req.params;
  if (!id) {
    return res.status(400).json({
      status: false,
      message: "Id is missing",
    });
  }
  let fetchBooks = await Book.findById(id);
  res.status(200).json({
    status: true,
    fetchBooks,
  });
};

export let getBookByName = async (req, res) => {
  let { title } = req.query;
  if (!title) {
    return res.status(400).json({
      status: false,
      message: "Title is missing",
    });
  }
  let fetchBooks = await Book.findOne({ title });
  res.status(200).json({
    status: true,
    fetchBooks,
  });
};

export let addBook = async (req, res) => {
  let { title, description, price, author } = req.body;
  if (!title || !description || !price) {
    return res.status(400).json({
      status: false,
      message: "required field are missing",
    });
  }

  await Book.create({
    title,
    description,
    price,
    author,
  });

  res.status(201).json({
    status: true,
    message: "book add successfully!",
  });
};

export let addBooks = async (req, res) => {
  let books = req.body;
  if (!Array.isArray(books) || books.length === 0) {
    return res.status(400).json({
      status: false,
      message: "Invalid input. Please provide an array of books.",
    });
  }

  let newBook = await Book.insertMany(books);

  res.status(201).json({
    status: true,
    message: "books add successfully!",
    newBook,
  });
};

export let updateBook = async (req, res) => {
  let { id } = req.params;
  let updatedData = req.body;
  let afterUpdate = await Book.findByIdAndUpdate(id, updatedData, {
    new: true,
  });
  res.status(200).json({
    status: true,
    message: "book update successfully!",
    afterUpdate,
  });
};

export let deleteBook = async (req, res) => {
  let { id } = req.params;
  await Book.findByIdAndDelete(id);
  res.status(200).json({
    status: true,
    message: "book delete successfully!",
  });
};

export let deleteAllBook = async (req, res) => {
  await Book.deleteMany();
  res.status(200).json({
    status: true,
    message: "delete all books successfully!",
  });
};
