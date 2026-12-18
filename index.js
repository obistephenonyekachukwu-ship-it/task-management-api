const express = require('express')
const app = express();
//Middleware
app.use(express.json());
//Home route
app.get('/', (req, res) => {
    res.send('Welcome to Task Manager API');
});

let tasks = [];
app.post('/tasks', (req, res) => {
    const { title, description } = req.body
    // validate required fields
    if (!title || !description) {
        return res.status(400).json({
            message: 'title and description fields are required'
        });
    }
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        status: 'pending'
    };
    tasks.push(newTask);
    res.status(201).send({
        message: 'Task created successfully',
        task: newTask
    });
});
app.get('/tasks', (req, res) => {
    res.status(200).json({
        message: 'Task tetrived successfully',
        tasks: tasks
    });
});
app.put('/tasks/:id', (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    //check if task exists
    if (!task) {
        return res.status(400).json({
            message: 'Task not found'
        });
    }
    const { title, description, status } = req.body;
    //Validate required fields
    if (!title || !description || !status) {
        return res.status(400).json({
            message: 'Title, description and status fields are required'
        });
    }
    if (!['pending', 'completed'].includes(status)) {
        return res.status(400).json({
            message: 'Status must be pending or completed'
        });
    }
    task.title = title;
    task.description = description;
    task.status = status;
    res.status(200).json({
        message: 'Task updated successfully',
        task: task
    });
});

// DELETE a task
app.delete('/tasks/:id', (req, res) => {
    const id = req.params.id;
    const taskIndex = tasks.findIndex(task => task.id == id);
    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }
    const deletedTask = tasks.splice(taskIndex, 1);
    res.status(200).json({
        message: 'Task deleted successfully',
        task: deletedTask[0]
    });
});
// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});