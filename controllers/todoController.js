const Todo = require("../modals/todoModal");
const { getIO } = require("../config/socket");

// GET TODOS
const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find().sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            data: todos,
        });
    } catch (error) {
        throw new Error("Failed to get todos", error.message);
    }
};


// CREATE TODO
const createTodo = async (req, res) => {
    try {
        if (!req.body.title || req.body.title.trim() === "" ) {
            return res.status(400).json({
                success: false,
                message: "Title is required",
            });
        } 
        if (!req.body.user || req.body.user.trim() === "" ) {
            return res.status(400).json({
                success: false,
                message: "User id is required",
            });
        }
        
        const todo = await Todo.create({
            ...req.body,
            status: "pending",
            user: req.user.id,
        });

        getIO().emit("todoCreated", todo);

        res.status(201).json({
            success: true,
            data: todo,
            message: "Todo Created Successfully",
        });
    } catch (error) {
        throw new Error("Failed to create todo", error.message);
    }
};


// DELETE TODO
const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found with this id",
            });
        }

        getIO().emit("todoDeleted", req.params.id);

        res.status(200).json({
            success: true,
            message: "Todo Deleted Successfully",
        });
    } catch (error) {
        throw new Error("Failed to delete todo", error.message);
    }
};


// UPDATE TODO
const updateTodo = async (req, res) => {
    try {
        const { user: _ignored, ...updates } = req.body;

        const updatedTodo = await Todo.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            updates,
            { new: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found with this id",
            });
        }

        getIO().emit("todoUpdated", updatedTodo);

        res.status(200).json({
            success: true,
            data: updatedTodo,
            message: "Todo Updated Successfully",
        });
    } catch (error) {
        throw new Error("Failed to update todo", error.message);
    }
};

module.exports = {
    getTodos,
    createTodo,
    deleteTodo,
    updateTodo,
};