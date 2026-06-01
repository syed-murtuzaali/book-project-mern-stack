const sampleBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 500,
    description: "A classic American novel exploring themes of wealth, love, and the American Dream in the Jazz Age."
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 450,
    description: "A gripping tale of racial injustice and childhood innocence in the American South."
  },
  {
    title: "1984",
    author: "George Orwell",
    price: 400,
    description: "A dystopian novel about totalitarianism and surveillance in a futuristic society."
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 350,
    description: "A romantic novel about manners, upbringing, and marriage in Regency England."
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    price: 420,
    description: "A story of teenage alienation and loss of innocence in post-WWII America."
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    price: 550,
    description: "A fantasy adventure following Bilbo Baggins on an unexpected journey."
  },
  {
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    price: 380,
    description: "A dystopian novel about censorship and the power of knowledge."
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 300,
    description: "A philosophical novel about following your dreams and personal legend."
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 600,
    description: "A brief history of humankind exploring how biology and history have defined us."
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: 480,
    description: "A practical guide to building good habits and breaking bad ones."
  }
];

async function addBooks() {
  try {
    const response = await fetch("http://localhost:3000/api/book/addMany", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sampleBooks),
    });
    const data = await response.json();
    console.log("Books added successfully:", data);
  } catch (error) {
    console.error("Error adding books:", error.message);
  }
}

addBooks();
