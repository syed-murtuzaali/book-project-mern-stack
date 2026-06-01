async function deleteAllBooks() {
  try {
    const response = await fetch("http://localhost:3000/api/book/deleteAll", {
      method: "DELETE",
    });
    const data = await response.json();
    console.log("All books deleted successfully:", data);
  } catch (error) {
    console.error("Error deleting books:", error.message);
  }
}

deleteAllBooks();
