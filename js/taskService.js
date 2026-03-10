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
}

function createTaskElement(task) {
    let li = document.createElement("li");
    let priorityHtml = "";
    if (task.priority && task.priority !== "none") {
        priorityHtml = `<label name="task-priority">${getPriorityLabel(task.priority)}</label>`;
    }
    let categoryHtml = "";
    if (task.categoryId) {
        categoryHtml = `<label name="task-category">${getCategoryName(task.categoryId)}</label>`;
    }
    li.innerHTML = `
        <div class="task-panel">
            <div class="inline-div">
                <h3 class="task-name-label">${task.title}</h3>
                <div class="redact-buttons">
                    <button class="button" name="redact-button">
                        <img src="images/redact-icon.png"/>
                    </button>
                    <button class="button" name="delete-button">
                        <img src="images/delete-icon.png"/>
                    </button>
                </div>
            </div>

            <div class="inline-div without-spaces">
                ${priorityHtml}
                ${categoryHtml}
                <label name="task-deadline">${formatDate(task.deadline)}</label>
            </div>
        </div>
    `;
    li.dataset.id = task.id;
    let deleteButton = li.querySelector('button[name="delete-button"]');
    deleteButton.addEventListener("click", () => {
        let index = state.tasks.findIndex(t => t.id === task.id);
        if (index > -1) state.tasks.splice(index, 1);
        li.remove();
        updateTaskCounts();
    });

    let redactButton = li.querySelector('button[name="redact-button"]');
    redactButton.addEventListener("click", () => {
    startEditingTask(li, task);
});
    return li;
}

function startEditingTask(li, task) {
    let titleLabel = li.querySelector(".task-name-label");
    let inlineDiv = li.querySelector(".inline-div.without-spaces");
    inlineDiv.classList.add("editing");
    let currentTitle = task.title;
    let currentPriority = task.priority;
    let currentCategoryId = task.categoryId;
    let currentDeadline = task.deadline;

    let titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.value = currentTitle;
    titleInput.className = "task-edit-title";
    let prioritySelect = document.createElement("select");
    ["none", "low", "medium", "high"].forEach(prior => {
        let option = document.createElement("option");
        option.value = prior;
        option.textContent = getPriorityLabel(prior);
        if (prior === currentPriority) option.selected = true;
        prioritySelect.appendChild(option);
    });
    let categorySelect = document.createElement("select");
    let defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Не указана";
    categorySelect.appendChild(defaultOption);
    state.categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat.id;
        option.textContent = cat.name;
        if (cat.id === currentCategoryId) option.selected = true;
        categorySelect.appendChild(option);
    });
    let deadlineInput = document.createElement("input");
    deadlineInput.type = "date";
    deadlineInput.value = task.deadline || "";

    let saveButton = document.createElement("button");
    saveButton.textContent = "Сохранить";
    let cancelButton = document.createElement("button");
    cancelButton.textContent = "Отмена";
    titleLabel.replaceWith(titleInput);
    inlineDiv.innerHTML = "";
    inlineDiv.append(prioritySelect, categorySelect, deadlineInput, saveButton, cancelButton);
    saveButton.addEventListener("click", () => {
        task.title = titleInput.value.trim() || task.title;
        task.priority = prioritySelect.value;
        task.categoryId = categorySelect.value || null;
        task.deadline = deadlineInput.value || null;
        let newLi = createTaskElement(task);
        li.replaceWith(newLi);
    });
    cancelButton.addEventListener("click", () => {
        let newLi = createTaskElement(task);
        li.replaceWith(newLi);
    });
}