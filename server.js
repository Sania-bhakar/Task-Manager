const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// POST create task
app.post("/tasks", (req, res) => {
   const title = req.body?.title;

    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Title is required" });
    }

    const newTask = {
        id: Date.now(),
        title,
        completed: false,
        createdAt: new Date(),
        completedAt: null   // NEW
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PATCH update (toggle or edit)
app.patch("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
const title = req.body?.title;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    if (title) {
        task.title = title;
    } else {
        task.completed = !task.completed;

        // handle completed time
        if (task.completed) {
            task.completedAt = new Date();
        } else {
            task.completedAt = null;
        }
    }

    res.json(task);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});