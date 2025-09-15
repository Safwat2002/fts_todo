import { changeTodoLength, getCachedTodos } from './utils.js'
import createTodoRow from "./CreateTodoRow.js"

export async function showTodos(todos) {


    
    const todoContainer = document.querySelector("#todoBody")
    todoContainer.innerHTML = `
        <div class="loading-spinner-container">
            <div class="loading-spinner"></div>
        </div>
    `
    
    if(!todos){
        todos = await getCachedTodos()
    }

    todoContainer.innerHTML = "";

    todos.forEach(todo => {
        todoContainer.appendChild(createTodoRow(todo))
    })

    changeTodoLength(todos.length)
}


export function showError(code = "Unkown", message = "Something went wrong"){
    const errorBox = document.querySelector("#dialog")
    errorBox.querySelector(".title").textContent = "Error " + code
    errorBox.querySelector(".message").textContent = message
    errorBox.style.display = 'flex'
}


export function showSuccess(code = "Successfull", message = "The Operation Performed Successfully"){
    const errorBox = document.querySelector("#dialog")
    errorBox.querySelector(".title").textContent = code
    errorBox.querySelector(".message").textContent = message
    errorBox.style.display = 'flex'
}