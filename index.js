const input = document.getElementById("todo");
const button = document.getElementById("btn");
const list = document.getElementById("list-id");

// Load tasks when page opens
window.addEventListener("load", loadTasks);

// Add task
function addTask() {
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTask(task);
    saveTasks();

    input.value = "";
}

// Create task element
function createTask(taskText, isChecked = false) {
    let li = document.createElement("li");
    li.textContent = taskText;

    if (isChecked) {
        li.classList.add("checked");
    }

    // Toggle complete
    li.addEventListener("click", function () {
        li.classList.toggle("checked");
        saveTasks();
    });

    // Delete button
    let delBtn = document.createElement("span");
    delBtn.textContent = "❌";
    delBtn.style.float = "right";
    delBtn.style.cursor = "pointer";

    delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#list-id li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            checked: li.classList.contains("checked")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.checked);
    });
}

// Events
button.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});