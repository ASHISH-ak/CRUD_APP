const express = require('express');
const BookController = require('../controller/books.controller');
const router = express.Router();

router.get("/",BookController.getBooks);
router.post("/",BookController.createBook);
router.put("/:id",BookController.updateBook);
router.delete("/:id", BookController.deleteBook);

export default router;


