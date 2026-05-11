const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} = require("../controllers/todoController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", getTodos);

router.post("/add", createTodo);

router.delete("/:id", deleteTodo);

router.put("/:id", updateTodo);

module.exports = router;