const input = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const button = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const darkModeBtn = document.getElementById("darkModeBtn");

const searchTask = document.getElementById("searchTask");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

button.addEventListener("click", addTask);

function addTask() {
  const taskText = input.value.trim();
  const date = dueDate.value;

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const task = {
    text: taskText,
    date: date,
    completed: false,
  };

  tasks.push(task);

  saveTasks();

  renderTasks();

  input.value = "";
  dueDate.value = "";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  if (filter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const taskName = document.createElement("span");
    taskName.className = "task-name";

    if (task.completed) {
      taskName.classList.add("completed");
      taskName.textContent = "✔ " + task.text;
    } else {
      taskName.textContent = task.text;
    }

    taskName.addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;

      saveTasks();

      renderTasks(filter);
    });

    const taskDate = document.createElement("small");
    taskDate.className = "task-date";

    if (task.date === "") {
      taskDate.textContent = "No Due Date";
    } else {
      taskDate.textContent = "📅 Due: " + task.date;
    }

    taskInfo.appendChild(taskName);
    taskInfo.appendChild(taskDate);

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);

      saveTasks();

      renderTasks(filter);
    });

    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateCounter();
}

function updateCounter() {
  totalTasks.textContent = tasks.length;

  completedTasks.textContent = tasks.filter((task) => task.completed).length;

  pendingTasks.textContent = tasks.filter((task) => !task.completed).length;
}

searchTask.addEventListener("keyup", function () {
  const value = searchTask.value.toLowerCase();

  const items = document.querySelectorAll(".task-list li");

  items.forEach(function (item) {
    const text = item.querySelector(".task-name").textContent.toLowerCase();

    if (text.includes(value)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
});

allBtn.addEventListener("click", function () {
  renderTasks("all");
});

completedBtn.addEventListener("click", function () {
  renderTasks("completed");
});

pendingBtn.addEventListener("click", function () {
  renderTasks("pending");
});

darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
