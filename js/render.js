let sortingSelect = document.getElementById("sorting");
let searchInput = document.getElementById("search-panel");

function createTaskElement(task) {
    let li = document.createElement("li");
    let priorityHtml = "";
    if (task.priority && task.priority !== "none") {
        priorityHtml = `<label name="task-priority">${getPriorityLabel(task.priority)}</label>`;
    }
    let categoryHtml = "";
    if (task.categoryId) {
        let catColor = getCategoryColor(task.categoryId);
        let textColor = (typeof isColorLight !== "undefined" && isColorLight(catColor)) ? "#333" : "#fff";
        categoryHtml = `<label name="task-category" style="background-color: ${catColor}; color: ${textColor}">${getCategoryName(task.categoryId)}</label>`;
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
                <label name="task-deadline" class="task-deadline ${isOverdue(task) ? 'overdue' : ''}">${formatDate(task.deadline)}</label>
            </div>
        </div>
    `;
    li.dataset.id = task.id;
    let deleteButton = li.querySelector('button[name="delete-button"]');
    deleteButton.addEventListener("click", () => {
        let index = state.tasks.findIndex(t => t.id === task.id);
        if (index > -1) state.tasks.splice(index, 1);
        li.remove();
        saveState();
        updateTaskCounts();
    });

    let redactButton = li.querySelector('button[name="redact-button"]');
    redactButton.addEventListener("click", () => {
        startEditingTask(li, task);
    });

    if (typeof makeTaskDraggable === "function") {
        makeTaskDraggable(li);
    }

    return li;
}

function startEditingTask(li, task) {
    let titleLabel = li.querySelector(".task-name-label");
    let inlineDiv = li.querySelector(".inline-div.without-spaces");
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
    saveButton.innerHTML = `<img src="images/save-icon.png" class="icon-invertible"/>`;
    let cancelButton = document.createElement("button");
    cancelButton.innerHTML = `<img src="images/cancel-icon.png"/>`;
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
        saveState();
    });
    cancelButton.addEventListener("click", () => {
        let newLi = createTaskElement(task);
        li.replaceWith(newLi);
    });
}

function updateTaskCounts() {
    const toDoList = document.getElementById("to-do-list");
    const inProgressList = document.getElementById("in-progress-list");
    const finishedList = document.getElementById("finished-list");

    const toDoCountLabel = document.getElementById("to-do-count");
    const inProgressCountLabel = document.getElementById("in-progress-count");
    const finishedCountLabel = document.getElementById("finished-count");

    if (toDoList && toDoCountLabel) {
        toDoCountLabel.textContent = toDoList.children.length;
    }
    if (inProgressList && inProgressCountLabel) {
        inProgressCountLabel.textContent = inProgressList.children.length;
    }
    if (finishedList && finishedCountLabel) {
        finishedCountLabel.textContent = finishedList.children.length;
    }
}

function renderState() {
    state.categories.forEach((cat) => {
        addCategoryToSelect(cat);
    });
    renderAllTasks();
}

function sortTasks(tasks, mode) {
    const copy = [...tasks];
    if (mode === "priority-sort") {
        const priorityOrder = { high: 1, medium: 2, low: 3, none: 4 };
        copy.sort((a, b) =>
            (priorityOrder[a.priority] || 5) - (priorityOrder[b.priority] || 5)
        );
    } else if (mode === "deadline-sort") {
        copy.sort((a, b) => {
            if (!a.deadline && !b.deadline) return 0;
            if (!a.deadline) return 1;
            if (!b.deadline) return -1;
            return new Date(a.deadline) - new Date(b.deadline);
        });
    }
    return copy;
}

function clearTaskLists() {
    document.getElementById("to-do-list").innerHTML = "";
    document.getElementById("in-progress-list").innerHTML = "";
    document.getElementById("finished-list").innerHTML = "";
}

function renderAllTasks() {
    clearTaskLists();
    let tasks = [...state.tasks];
    let query = (state.search || "").toLowerCase();
    if (query) {
        tasks = tasks.filter(task => {
            let titleMatch = task.title.toLowerCase().includes(query);
            let categoryName = getCategoryName(task.categoryId);
            let categoryMatch = categoryName.toLowerCase().includes(query);
            return titleMatch || categoryMatch;
        });
    }
    tasks = sortTasks(tasks, state.sorting || "");
    tasks.forEach(task => renderTask(task));
    updateTaskCounts();
}

sortingSelect.addEventListener("change", () => {
    state.sorting = sortingSelect.value;
    saveState();
    renderAllTasks(); 
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value.trim().toLowerCase();
  saveState();
  renderAllTasks();
});

function isOverdue(task) {
    if (!task.deadline) return false;
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    let deadline = new Date(task.deadline);
    deadline.setHours(0, 0, 0, 0);
    return deadline < today && task.status !== Status.DONE;
}