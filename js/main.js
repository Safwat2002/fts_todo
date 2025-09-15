import TodoAction from "./eventHandler.js";
import { showTodos } from "./components.js";

showTodos();

const todoContainer = document.querySelector("#todoBody")
const confirmDialog = document.querySelector("#deleteConfirm")
const addTodoBtn = document.querySelector('#addTodo')
const dialogOkBtn = document.querySelector("#hideDialog")
const syncDataBtn = document.querySelector("#syncData")


/** handle Delete or Done Actions on Todo Item using the following instance */
new TodoAction(todoContainer)

/** Handle Delete confirmation or canceling when the dialog appears after delete clicking on todo item */
new TodoAction(confirmDialog)

/** Handle Create New to do button */
new TodoAction(addTodoBtn)

/** Handle Ok Button on dialog that appear when error or successful operation occurs */
new TodoAction(dialogOkBtn)

/** Handle Sync Data Button to refetch data from server */
new TodoAction(syncDataBtn)


let debounceTimer;

document.querySelector("#searchInput").addEventListener('input', (e) => {
    const searchKey = e.target.value;
    clearTimeout(debounceTimer); // clear previous timeout

    debounceTimer = setTimeout(() => {
        const todos = localStorage.getItem("todos")
        const todosArr = JSON.parse(todos)

        const regex = new RegExp(searchKey, 'gi')

        const result = todosArr.filter(item => item.todo.match(regex))
        showTodos(searchKey ? result : todosArr)
    }, 1000);
});

