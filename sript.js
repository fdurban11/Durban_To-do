// app.js

// Task Arrays to store active and archived tasks
let activeTasks = [];
let archivedTasks = [];

// Function to add a new task
function addTask() {
    const taskInput = document.getElementById("task-input");
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    const newTask = {
        text: taskText,
        completed: false,
    };

    activeTasks.push(newTask);
    taskInput.value = ""; // Clear input field
    renderTasks();
}

// Function to mark a task as completed
function markComplete(index) {
    activeTasks[index].completed = true;
    renderTasks();
}

// Function to archive a task (move from active to archived)
function archiveTask(index) {
    archivedTasks.push(activeTasks[index]);
    activeTasks.splice(index, 1); // Remove task from active list
    renderTasks();
}

// Function to delete a task (remove from both lists)
function deleteTask(index, isActive) {
    if (isActive) {
        activeTasks.splice(index, 1);
    } else {
        archivedTasks.splice(index, 1);
    }
    renderTasks();
}

// Function to render tasks
function renderTasks() {
    // Clear current lists
    document.getElementById("active-tasks").innerHTML = "";
    document.getElementById("archived-tasks").innerHTML = "";

    // Render Active Tasks
    activeTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="markComplete(${index})">Mark Complete</button>
            <button onclick="archiveTask(${index})">Archive</button>
            <button class="delete-btn" onclick="deleteTask(${index}, true)">Delete</button>
        `;
        document.getElementById("active-tasks").appendChild(li);
    });

    // Render Archived Tasks
    archivedTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "completed";

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index}, false)">Delete</button>
        `;
        document.getElementById("archived-tasks").appendChild(li);
    });
}

// Initialize with empty tasks
renderTasks();

