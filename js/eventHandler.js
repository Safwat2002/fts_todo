import { createTodo, deleteTodo, markAsDone } from "./api.js";
import { showError, showSuccess, showTodos } from "./components.js";

export default class TodoAction {

    constructor(element) {
        this._element = element;
        element.onclick = this.onClick.bind(this);
    }

    showError

    async delete(event) {
        const todoId = event.target.closest("tr").dataset.todoid
        const deleteConfirm = document.querySelector("#deleteConfirm")

        deleteConfirm.style.display = "flex"
        deleteConfirm.dataset.todoid = todoId
    }

    async cancel() {
        document.querySelector("#deleteConfirm").style.display = "none"
    }

    async confirmdelete(event) {
        const dialog = event.target.closest("#deleteConfirm")
        const todoid = dialog.dataset.todoid

        if (!todoid) return

        event.target.setAttribute("disabled", "");

        await deleteTodo(todoid)
        const todos = JSON.parse(localStorage.getItem("todos"))
        const newList = todos.filter(todo => todo.id != todoid)

        localStorage.setItem("todos", JSON.stringify(newList))
        dialog.style.display = "none"
        event.target.removeAttribute("disabled");
        showTodos()
    }

    async done(event) {
        const todoId = event.target.closest("tr").dataset.todoid
        const target = event.target;

        if (!todoId) return;

        try {
            target.setAttribute("disabled","")
            await markAsDone();
            
            const todos = JSON.parse(localStorage.getItem("todos"))
            const newList = todos.map(todo => todo.id == todoId ? {...todo, completed: true} : todo)
            
            localStorage.setItem("todos", JSON.stringify(newList))
            showTodos()
            
        } catch (err) {
            console.log("HERE WE HAVE ERROR")
            console.log(JSON.stringify(err))
            showError(err.status , err.message)
            target.removeAttribute("disabled")
        }
    }


    async addTodo(){
        const title = document.querySelector('#todoTitle');

        const newTodo = {
            todo:title.value,
            completed:false,
            userId:13,
        }
        
        const todos = localStorage.getItem("todos");
        const todosArr = JSON.parse(todos);
        newTodo.id = todosArr.length + 1

        try{
            await createTodo(newTodo)
            todosArr.push(newTodo)
            localStorage.setItem("todos", JSON.stringify(todosArr))
            showTodos()
            showSuccess("Succssfull", "Todo Has Been Created Successfully")
        }catch(err){
            showError()
        }finally{
            title.value = ""
        }
    }

    syncData(){
        localStorage.removeItem("todos")
        showTodos()
    }

    hideDialog(event){
        event.target.closest("#dialog").style.display = "none"
    }

    onClick(event) {
        const action = event.target.dataset.action;
        if (action) this[action](event)
    }

}