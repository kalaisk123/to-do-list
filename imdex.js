const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

addButton.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // 🔴 Prevent duplicate tasks
    const existingTasks = document.querySelectorAll("li");
    for (let task of existingTasks) {
        if (task.firstChild.textContent === taskText) {
            alert("Task already exists!");
            return;
        }
    }

    createTask(taskText, false);
    saveTasks();
    updateTaskCount();
    taskInput.value = "";
}

function createTask(text, completed) {
    const li = document.createElement("li");
    li.textContent = text;

    if (completed) {
        li.classList.add("completed");
    }

    // Toggle completed
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
        updateTaskCount();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
        updateTaskCount();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    storedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });
    updateTaskCount();
}

// 🟢 Task Counter
function updateTaskCount() {
    const total = document.querySelectorAll("li").length;
    const completed = document.querySelectorAll("li.completed").length;
    taskCount.textContent = `Total: ${total} | Completed: ${completed}`;
}
