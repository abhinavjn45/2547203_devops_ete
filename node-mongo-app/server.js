
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// MongoDB connection
const MONGO_URI =
    process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager";

app.use(express.json());

// Task schema
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    }
});

// Task model
const Task = mongoose.model("Task", taskSchema);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to the Node.js Task Manager API!");
});

// Get all tasks
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Unable to fetch tasks" });
    }
});

// Add a new task
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task({
            title: req.body.title,
            completed: req.body.completed || false
        });

        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: "Unable to create task" });
    }
});

// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });
