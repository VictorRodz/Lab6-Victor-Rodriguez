import { createTask } from "./modules/task.js";
import { saveTasks, getTasks } from "./modules/storage.js";
import { renderTasks, updateCounter } from "./modules/ui.js";
// DOM
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const counter = document.querySelector("#counter");

// Estado
let tasks = getTasks();

// Inicializar
renderTasks(tasks, list);
updateCounter(tasks, counter);

// Agregar tarea
button.addEventListener("click", () => {
  const text = input.value.trim();

  if (text === "") {
    alert("No puedes agregar una tarea vacía");
    return;
  }

  const newTask = createTask(text);
  tasks.push(newTask);

  saveTasks(tasks);
  renderTasks(tasks, list);
  updateCounter(tasks, counter);

  input.value = "";
});

// ENTER
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});


//  EVENT DELEGATION (optimización)
list.addEventListener("click", (e) => {
  const id = e.target.dataset.id;

  if (!id) return;

  // Completar tarea
  if (e.target.classList.contains("complete-btn")) {
    tasks = tasks.map(t => {
      if (t.id == id) {
        t.completed = !t.completed;
      }
      return t;
    });
  }

  // Eliminar tarea
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(t => t.id != id);
  }

  saveTasks(tasks);
  renderTasks(tasks, list);
  updateCounter(tasks, counter);
});