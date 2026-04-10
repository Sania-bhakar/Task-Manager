const API = "/tasks";
const list = document.getElementById("taskList");
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const message = document.getElementById("message");

let allTasks = [];

// Load tasks
async function loadTasks() {
    try {
        message.innerText = "Loading...";
        const res = await fetch(API);
        const data = await res.json();

        allTasks = data;
        displayTasks(allTasks);

        message.innerText = "";
    } catch {
        message.innerText = "Error loading tasks";
    }
}

// Display tasks
function displayTasks(tasks) {
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        // status + time
        const status = task.completed ? "✅ Completed" : "❌ Pending";
        const createdTime = new Date(task.createdAt).toLocaleString();
        const completedTime = task.completedAt
            ? new Date(task.completedAt).toLocaleString()
            : "";

        li.innerHTML = `
            <div>
                <strong>${task.title}</strong><br>
                <small>Status: ${status}</small><br>
                <small>Created: ${createdTime}</small>
                ${task.completed ? `<br><small>Completed: ${completedTime}</small>` : ""}
            </div>
        `;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = async () => {
            await fetch(`${API}/${task.id}`, { method: "PATCH" });
            loadTasks();
        };

        li.prepend(checkbox);

        if (task.completed) {
            li.classList.add("completed");
        } else {
            li.classList.add("pending");
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = async (e) => {
            e.stopPropagation();
            await fetch(`${API}/${task.id}`, { method: "DELETE" });
            loadTasks();
        };

        // edit button
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.onclick = async (e) => {
            e.stopPropagation();

            const newTitle = prompt("Enter new title:");
            if (!newTitle) return;

            await fetch(`${API}/${task.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: newTitle })
            });

            loadTasks();
        };

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}

// Filter
function filterTasks(type) {
    if (type === "completed") {
        displayTasks(allTasks.filter(t => t.completed));
    } else {
        displayTasks(allTasks.filter(t => !t.completed));
    }
}

// Add task
form.onsubmit = async (e) => {
    e.preventDefault();

    try {
        const title = input.value;

        const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (!res.ok) throw new Error();

        input.value = "";
        loadTasks();
    } catch {
        message.innerText = "Error adding task";
    }
};

loadTasks();