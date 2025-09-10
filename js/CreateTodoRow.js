/**
 * the output of this function
 * 
    <tr>
        <td>1</td>
        <td>this is simple descriptoin</td>
        <td>10</td>
        <td class="pending"><span class="status pending">Pending</span></td>
        <td class="btns">
            <button class="btn danger">Delete</button>
            <button class="btn success">Done</button>
        </td>
    </tr>

*/

export default function createTodoRow({ id, todo, userId, completed }) {
    const row = document.createElement("tr");
    row.setAttribute("data-todoId", id);

    const idCell = document.createElement("td");
    const idContent = document.createTextNode(id);
    idCell.appendChild(idContent);
    row.appendChild(idCell);

    const todoCell = document.createElement("td");
    const todoContent = document.createTextNode(todo);
    todoCell.appendChild(todoContent);
    row.appendChild(todoCell);


    const useridCell = document.createElement("td");
    const useridContent = document.createTextNode(userId);
    useridCell.appendChild(useridContent);
    row.appendChild(useridCell);


    const completedCell = document.createElement("td");
    const span = document.createElement("span")
    span.classList.add("status", completed ? "completed" : "pending")
    const completedContent = document.createTextNode(completed ? "Completed" : "Pending");

    span.appendChild(completedContent);
    completedCell.appendChild(span);
    row.appendChild(completedCell);


    const cell = document.createElement("td");
    cell.classList.add("btns")

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("action", "btn", "danger")
    deleteBtn.setAttribute("data-action", "delete")
    const delContent = document.createTextNode("Delete")
    deleteBtn.appendChild(delContent)
    
    const doneBtn = document.createElement("button");
    doneBtn.classList.add("action", "btn", "success")
    doneBtn.setAttribute("data-action", "done")
    completed ? doneBtn.setAttribute("disabled","") : ""
    const doneContent = document.createTextNode("Done")
    doneBtn.appendChild(doneContent)


    cell.appendChild(deleteBtn);
    cell.appendChild(doneBtn);
    row.appendChild(cell);

    return row;
}
