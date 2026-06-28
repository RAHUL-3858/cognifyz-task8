const express = require("express");
const router = express.Router();

const {
    getCache,
    setCache,
    clearCache
} = require("../cache/memoryCache");

// In-memory task list
let tasks = [
    {
        id: 1,
        title: "Learn Express.js",
        status: "Completed"
    },
    {
        id: 2,
        title: "Implement Middleware",
        status: "Completed"
    }
];

// ===========================
// GET ALL TASKS (Uses Cache)
// ===========================
router.get("/", (req, res) => {

    const cachedTasks = getCache("tasks");

    if (cachedTasks) {

        return res.json({
            success: true,
            source: "Cache",
            data: cachedTasks
        });

    }

    setCache("tasks", tasks);

    res.json({
        success: true,
        source: "Server",
        data: tasks
    });

});

// ===========================
// GET TASK BY ID
// ===========================
router.get("/:id", (req, res) => {

    const task = tasks.find(
        t => t.id === parseInt(req.params.id)
    );

    if (!task) {

        return res.status(404).json({
            success: false,
            message: "Task not found"
        });

    }

    res.json({
        success: true,
        data: task
    });

});

// ===========================
// ADD NEW TASK
// ===========================
router.post("/", (req, res) => {

    const { title, status } = req.body;

    if (!title || !status) {

        return res.status(400).json({
            success: false,
            message: "Title and Status are required"
        });

    }

    const newTask = {
        id: tasks.length + 1,
        title,
        status
    };

    tasks.push(newTask);

    // Clear cache so next GET returns updated data
    clearCache();

    res.status(201).json({
        success: true,
        message: "Task Added Successfully",
        data: newTask
    });

});

// ===========================
// DELETE TASK
// ===========================
router.delete("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {

        return res.status(404).json({
            success: false,
            message: "Task not found"
        });

    }

    tasks = tasks.filter(t => t.id !== id);

    clearCache();

    res.json({
        success: true,
        message: "Task Deleted Successfully"
    });

});

module.exports = router;