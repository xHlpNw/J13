const categorySelect = document.getElementById("category");
const modal = document.getElementById("category-modal");
const createBtn = document.getElementById("create-category-btn");
const cancelBtn = document.getElementById("cancel-category-btn");
const input = document.getElementById("category-name");
const colorInput = document.getElementById("category-color");

categorySelect.addEventListener("change", () => {
    if (categorySelect.value === "new-category") {
        modal.classList.remove("hidden");
    }
});

createBtn.addEventListener("click", () => {
    let name = input.value.trim();
    if (!name) return;
    let color = (colorInput && colorInput.value) ? colorInput.value : "#cccccc";
    let category = new Category(
        crypto.randomUUID(),
        name,
        color
    );
    state.categories.push(category);
    addCategoryToSelect(category);
    modal.classList.add("hidden");
    input.value = "";
    if (colorInput) colorInput.value = "#cccccc";
    saveState();
});

cancelBtn.addEventListener("click", () => {
    input.value = "";
    if (colorInput) colorInput.value = "#cccccc";
    modal.classList.add("hidden");
    categorySelect.value = "";
});

function getCategoryColor(categoryId) {
    if (!categoryId) return "#cccccc";
    let category = state.categories.find(c => c.id === categoryId);
    return (category && category.color) ? category.color : "#cccccc";
}

function isColorLight(hex) {
    let r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    let luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6;
}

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