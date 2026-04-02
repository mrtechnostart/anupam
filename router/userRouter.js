const express = require("express")
const { authenticateTokenMiddleware } = require("../middleware/middleware")
const { createTodo, getAllTodos, getASingleTodo, updateTodo, deleteTodo } = require("../controllers/controller")
const router = express.Router()


router.post("/create", authenticateTokenMiddleware, createTodo)
router.get("/", authenticateTokenMiddleware, getAllTodos)
router.get("/:id", authenticateTokenMiddleware, getASingleTodo)
router.put("/:id", authenticateTokenMiddleware, updateTodo)
router.delete("/:id", authenticateTokenMiddleware, deleteTodo)


module.exports = {
    userRouter: router
}