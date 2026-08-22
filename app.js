const taskform= document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");
const searchInput = document.querySelector("#search-input");
const priorityFilter = document.querySelector("#priority-filter");
const tasks = [];
let editingTaskId = null;
function renderTasks() {
  taskList.innerHTML = "";

 const searchText = searchInput.value.toLowerCase();

  const filteredTasks = tasks.filter(function (task) {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchText);

  const matchesPriority =
    priorityFilter.value === "all" ||
    task.priority === priorityFilter.value;

  return matchesSearch && matchesPriority;
});

  filteredTasks.forEach(function (task) {
    const taskCard = document.createElement("div");

    taskCard.classList.add("task-card");

if (task.completed === true) {
  taskCard.classList.add("completed");
}
  let buttonText;
if (task.completed === true) {
  buttonText = "Mark Incomplete";
} else {
  buttonText = "Mark Complete";
}
    taskCard.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p>Priority: ${task.priority}</p>
      <p>Due date: ${task.dueDate}</p>
       <button class="delete-btn" data-id="${task.id}">

    Delete
  </button>
  <button class="edit-btn" data-id="${task.id}">
  Edit
</button>
     <button class="complete-btn" data-id="${task.id}">
       ${buttonText}
  </button>

    `;

    taskList.appendChild(taskCard);
    const completeButton = taskCard.querySelector(".complete-btn");

completeButton.addEventListener("click", function () {
  const taskId = Number(completeButton.dataset.id);

  const selectedTask = tasks.find(function (task) {
    return task.id === taskId;
  });

  selectedTask.completed = !selectedTask.completed;

  renderTasks();
 
});
    const editButton = taskCard.querySelector(".edit-btn");

editButton.addEventListener("click", function () {
  const taskId = Number(editButton.dataset.id);

  const selectedTask = tasks.find(function (task) {
    return task.id === taskId;
  });

  document.querySelector("#task-title").value = selectedTask.title;
  document.querySelector("#task-description").value = selectedTask.description;
  document.querySelector("#task-priority").value = selectedTask.priority;
  document.querySelector("#task-date").value = selectedTask.dueDate;

  editingTaskId = taskId;

  taskform.querySelector("button").textContent = "Update Task";
});
    const deleteButton = taskCard.querySelector(".delete-btn");
   
deleteButton.addEventListener("click", function () {
  const taskId = Number(deleteButton.dataset.id);

  const updatedTasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  tasks.length = 0;
  tasks.push(...updatedTasks);

  renderTasks();
});

  });
}

taskform.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.querySelector("#task-title").value;
  const description = document.querySelector("#task-description").value;
  const priority = document.querySelector("#task-priority").value;
  const dueDate = document.querySelector("#task-date").value;
 if (title === "") {
    alert("Task title is required!");
    return;
  }
 if (editingTaskId !== null) {
  const selectedTask = tasks.find(function (task) {
    return task.id === editingTaskId;
  });

  selectedTask.title = title;
  selectedTask.description = description;
  selectedTask.priority = priority;
  selectedTask.dueDate = dueDate;

  editingTaskId = null;

  taskform.querySelector("button").textContent = "Add Task";
} else {
  const task = {
    id: Date.now(),
    title: title,
    description: description,
    priority: priority,
    dueDate: dueDate,
    completed: false
  };

  tasks.push(task);
}

  renderTasks();

  searchInput.addEventListener("input", function () {
  renderTasks();
});

  taskform.reset();
    
});
