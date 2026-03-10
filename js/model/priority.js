const PriorityLabels = {
    none: "Не указан",
    low: "Низкий",
    medium: "Средний",
    high: "Высокий"
};

function getPriorityLabel(priority) {
    return PriorityLabels[priority] || PriorityLabels.none;
}