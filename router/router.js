import express from "express"
import { addBook, deleteBook, getBook, getBookById, updateBook , deleteAllBook, addBooks, getBookByName, bookFilter} from "../controller/book.controller.js";
let router = express.Router()

router.get("/", getBook)
router.get("/product/:id", getBookById)
router.get("/search", getBookByName)
router.get("/filter", bookFilter)
router.post("/add", addBook)
router.post("/addMany", addBooks)
router.put("/update/:id", updateBook)
router.delete("/delete/:id", deleteBook)
router.delete("/deleteAll", deleteAllBook)


export default router