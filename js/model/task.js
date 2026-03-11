class Task {
    constructor({
        id, title, deadline = null,
        priority = "none", categoryId = null,
        status = "todo"
    }) {
        this.id = id;
        this.title = title;
        this.deadline = deadline;
        this.priority = priority;
        this.categoryId = categoryId;
        this.status = status;
    }

    moveTo(status) {
        this.status = status;
    }
}