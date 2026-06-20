export function renderTasks(tasks) {

    const list =
        document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {

        const li =
            document.createElement("li");

        li.className =
            `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <small>
                    ${task.priority.toUpperCase()}
                    ${task.dueDate || ""}
                </small>
            </div>

            <div>
                <button class="toggle">
                    ✓
                </button>

                <button class="delete">
                    🗑
                </button>
            </div>
        `;

        li.querySelector(".toggle")
        .addEventListener("click", () => {
            document.dispatchEvent(
                new CustomEvent(
                    "toggleTask",
                    { detail: task.id }
                )
            );
        });

        li.querySelector(".delete")
        .addEventListener("click", () => {
            document.dispatchEvent(
                new CustomEvent(
                    "deleteTask",
                    { detail: task.id }
                )
            );
        });

        list.appendChild(li);
    });

    document.getElementById(
        "taskCounter"
    ).textContent =
        `${tasks.length} Tasks`;
}