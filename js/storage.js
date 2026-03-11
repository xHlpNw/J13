function saveState() {
    localStorage.setItem("appState", JSON.stringify(state));
}

function loadState() {
    let saved = localStorage.getItem("appState");
    let data = saved ? JSON.parse(saved) : { tasks: [], categories: [] };
    data.tasks = (data.tasks || []).map(t => new Task(t));
    data.categories = (data.categories || []).map(c => new Category(c.id, c.name, c.color));
    return data;
}

state = loadState();

document.addEventListener("DOMContentLoaded", () => {
    renderState();
});