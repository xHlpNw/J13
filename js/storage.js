function saveState() {
    localStorage.setItem("appState", JSON.stringify(state));
}

function loadState() {
    let saved = localStorage.getItem("appState");
    let data = saved ? JSON.parse(saved) : { tasks: [], categories: [], sorting: "" };
    data.tasks = (data.tasks || []).map(t => new Task(t));
    data.categories = (data.categories || []).map(c => new Category(c.id, c.name, c.color));
    data.sorting = data.sorting || "";
    return data;
}

state = loadState();

document.addEventListener("DOMContentLoaded", () => {
    if (sortingSelect && state.sorting) {
        sortingSelect.value = state.sorting;
    }
    if (searchInput && state.search) {
        searchInput.value = state.search;
    }
    state.categories.forEach((cat) => {
        addCategoryToSelect(cat);
    });
    renderState();
});