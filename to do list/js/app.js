import {
    loadTasks,
    saveTasks
} from "./modules/storage.js";

import {
    createTask
} from "./modules/tasks.js";

import {
    renderTasks
} from "./modules/ui.js";

let tasks = loadTasks();

renderTasks(tasks);

const taskInput =
    document.getElementById("taskInput");

const priority =
    document.getElementById("priority");

const dueDate =
    document.getElementById("dueDate");

document
.getElementById("addTaskBtn")
.addEventListener("click", () => {

    const title =
        taskInput.value.trim();

    if(!title) return;

    const task =
        createTask(
            title,
            priority.value,
            dueDate.value
        );

    tasks.push(task);

    saveTasks(tasks);

    renderTasks(tasks);

    taskInput.value = "";
});

document.addEventListener(
    "toggleTask",
    e => {

        tasks = tasks.map(task =>
            task.id === e.detail
                ? {
                    ...task,
                    completed:
                        !task.completed
                  }
                : task
        );

        saveTasks(tasks);
        renderTasks(tasks);
    }
);

document.addEventListener(
    "deleteTask",
    e => {

        tasks =
            tasks.filter(
                task =>
                task.id !== e.detail
            );

        saveTasks(tasks);
        renderTasks(tasks);
    }
);

document
.getElementById("themeToggle")
.addEventListener("click", () => {

    document.body.classList.toggle(
        "light"
    );
});

document
.getElementById("clearCompleted")
.addEventListener("click", () => {

    tasks =
        tasks.filter(
            task => !task.completed
        );

    saveTasks(tasks);

    renderTasks(tasks);
});