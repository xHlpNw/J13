export class Task {
    constructor({
        id, title, deadline = null,
        priority = "none", categoryId = null
    }) {
        this.id = id;
        this.title = title;
        this.deadline = deadline;
        this.priority = priority;
        this.categoryId = categoryId;
        this.status = "todo";
    }

    moveTo(status) {
        this.status = status;
    }
}