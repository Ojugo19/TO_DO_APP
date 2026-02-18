let tasks = [];
let idCounter = 1;

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task button click
addBtn.addEventListener("click", addTask);

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML =
      (index + 1) + ". " + task.title +
      " <button onclick='updateTask(" + task.id + ")'>Update</button>" +
      " <button onclick='deleteTask(" + task.id + ")'>Delete</button>";

    taskList.appendChild(li);
  });
}

// Add task
function addTask() {
  const title = taskInput.value.trim();
  if (title === "") {
    alert("Please enter a task");
    return;
  }

  const newTask = { id: idCounter++, title };
  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
}

// Update task
function updateTask(id) {
  const task = tasks.find(t => t.id === id);
  const newTitle = prompt("Update task:", task.title);

  if (newTitle === null || newTitle.trim() === "") return;

  task.title = newTitle.trim();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}
