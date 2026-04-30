export function renderTasks(tasks, list) {
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) span.classList.add("completed");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("complete-btn");
    completeBtn.dataset.id = task.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar tarea";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.dataset.id = task.id;

    li.append(span, completeBtn, deleteBtn);
    list.append(li);
  });
}

export function updateCounter(tasks, counter) {
  const pending = tasks.filter(t => !t.completed).length;
  counter.textContent = pending;
}