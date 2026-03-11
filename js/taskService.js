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
    saveState();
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
    const listIds = {
        [Status.TODO]: "to-do-list",
        [Status.IN_PROGRESS]: "in-progress-list",
        [Status.DONE]: "finished-list"
    };
    const listId = listIds[task.status] || "to-do-list";
    let column = document.getElementById(listId);
    let taskElement = createTaskElement(task);
    column.appendChild(taskElement);
    updateTaskCounts();
}