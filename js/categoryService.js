const categorySelect = document.getElementById("category");
const modal = document.getElementById("category-modal");
const createBtn = document.getElementById("create-category-btn");
const input = document.getElementById("category-name");

categorySelect.addEventListener("change", () => {
    if (categorySelect.value === "new-category") {
        modal.classList.remove("hidden");
    }
});

createBtn.addEventListener("click", () => {
    let name = input.value.trim();
    if (!name) return;
    let category = new Category(
        crypto.randomUUID(),
        name,
        "#cccccc"
    );
    state.categories.push(category);
    addCategoryToSelect(category);
    modal.classList.add("hidden");
    input.value = "";
    saveState();
});

function addCategoryToSelect(category) {
    let option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;

    let newCategoryOption = categorySelect.querySelector(
        'option[value="new-category"]'
    );
    categorySelect.insertBefore(option, newCategoryOption);
    categorySelect.value = category.id;
}

function getCategoryName(categoryId) {
    if (!categoryId) return "Не указана";
    let category = state.categories.find(c => c.id === categoryId);
    return category ? category.name : "Не указана";
}

function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short"
    });
}