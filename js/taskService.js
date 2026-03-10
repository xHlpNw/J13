const taskNameInput = document.getElementById("task-name");
const prioritySelect = document.getElementById("priority");
const deadlineInput = document.getElementById("deadline");
const createTaskButton = document.getElementById("create-task-button");
const deleteButtons = document.querySelectorAll('button[name="delete-button"]');

createTaskButton.addEventListener("click", createTaskFromForm);

function createTaskFromForm() {
    let title = taskNameInput.value.trim();
    if (!title) return;
    let priority = prioritySelect.value || "none";
    let categoryId = categorySelect.value || null;
    let deadline = deadlineInput.value || null;
    let task = new Task({
        id: crypto.randomUUID(),
        title: title,
        priority: priority,
        categoryId: categoryId,
        deadline: deadline
    });
    state.tasks.push(task);
    renderTask(task);
    clearTaskForm();
}

function clearTaskForm() {
    taskNameInput.value = "";
    prioritySelect.value = "";
    categorySelect.value = "";
    deadlineInput.value = "";
}

function renderTask(task) {
    let column = document.getElementById("to-do-list");
    let taskElement = createTaskElement(task);
    column.appendChild(taskElement);
    updateTaskCounts();
}