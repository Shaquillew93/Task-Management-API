const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In memory task data
let tasks = [
    { id: 1, title: 'Feed the cat', status: 'pending' },
    { id: 2, title: 'Do the laundry', status: 'pending' },
    { id: 3, title: 'Buy groceries', status: 'pending' },
    { id: 4, title: 'Read a book', status: 'pending' },
];

// Get all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Get one task by ID
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).send('Task not found');
    res.json(task);
});

// POST - create a new task
app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title,
        status: status || 'pending'
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT - update a task
app.put('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).send('Task not found');

    const { title, status } = req.body;
    if (title) task.title = title;
    if (status) task.status = status;

    res.json(task);
});

// DELETE - delete a task
app.delete('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (taskIndex === -1) return res.status(404).send('Task not found');

    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Task management API is running on http://localhost:${port}`);
});