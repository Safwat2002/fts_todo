import { getTodos } from "./api.js";

export function changeTodoLength(newLength) {
    document.querySelector("#totalTodos").textContent = newLength;
}

export async function getCachedTodos() {
    let todos = [];
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    } else {
        const data = await getTodos();
        todos = data.todos;
        localStorage.setItem("todos", JSON.stringify(todos))
    }
    return todos
}