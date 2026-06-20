export function createTask(
    title,
    priority,
    dueDate
) {
    return {
        id: crypto.randomUUID(),
        title,
        priority,
        dueDate,
        completed: false,
        createdAt: Date.now()
    };
}
