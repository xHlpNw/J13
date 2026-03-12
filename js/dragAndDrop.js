let draggedTaskElement = null;

function makeTaskDraggable(taskElement) {
    if (!taskElement) return;
    taskElement.setAttribute("draggable", "true");
    taskElement.addEventListener("dragstart", event => {
        draggedTaskElement = taskElement;
        taskElement.classList.add("dragging");
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", taskElement.dataset.id || "");
        }
    });
    taskElement.addEventListener("dragend", () => {
        taskElement.classList.remove("dragging");
        draggedTaskElement = null;
        clearTaskListHighlights();
    });
}

function clearTaskListHighlights() {
    document.querySelectorAll(".task-list-panel")
        .forEach(panel => panel.classList.remove("drag-over"));
}

document.addEventListener("DOMContentLoaded", () => {
    const panels = document.querySelectorAll(".task-list-panel");
    panels.forEach(panel => {
        let list = panel.querySelector(".task-list");
        if (!list) return;
        panel.addEventListener("dragover", event => {
            event.preventDefault();
            panel.classList.add("drag-over");
            if (event.dataTransfer) {
                event.dataTransfer.dropEffect = "move";
            }
        });
        panel.addEventListener("dragleave", event => {
            if (!panel.contains(event.relatedTarget)) {
                panel.classList.remove("drag-over");
            }
        });
        panel.addEventListener("drop", event => {
            event.preventDefault();
            panel.classList.remove("drag-over");
            if (!draggedTaskElement) return;

            list.appendChild(draggedTaskElement);
            let taskId = draggedTaskElement.dataset.id;
            if (typeof state !== "undefined" && state.tasks && taskId) {
                let task = state.tasks.find(t => t.id === taskId);
                if (task && typeof Status !== "undefined") {
                    switch (list.id) {
                        case "to-do-list":
                            task.moveTo(Status.TODO);
                            break;
                        case "in-progress-list":
                            task.moveTo(Status.IN_PROGRESS);
                            break;
                        case "finished-list":
                            task.moveTo(Status.DONE);
                            break;
                    }
                    if (typeof saveState === "function") {
                        saveState();
                    }
                }
            }
            if (typeof updateTaskCounts === "function") {
                updateTaskCounts();
            }
            if (typeof renderState === "function") {
                renderState();
            }
        });
    });
    document
        .querySelectorAll(".task-list li")
        .forEach(li => makeTaskDraggable(li));
});
