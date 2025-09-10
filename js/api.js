const BaseURL = "https://dummyjson.com"

function handleResponse(res) {
    if (!res.ok) {
        const error = new Error();
        error.status = res.status;

        let message = ""

        switch (res.status) {
            case 400: message = "Bad Request"
                break
            case 403: message = "Not Authenticated"
                break
            case 404: message = "The Resources You Are Requesting Is not Found"
                break
            default: message = "Unkown Error"
        }

        error.message = message
        throw error
    }
    return res.json()
}


export async function getTodos() {
    return fetch(`${BaseURL}/todos`).then(res => handleResponse(res)).catch(err=>console.log("Error"))
}

export async function deleteTodo(id) {
    return fetch(`${BaseURL}/todos/${id}`, {
        method: "DELETE",
    }).then(res => handleResponse(res))
}

export async function markAsDone(id) {
    return fetch(`${BaseURL}/todos/${id}`, {
        method: "PATCH",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ completed: true })
    }).then(res => handleResponse(res) )
}


export async function createTodo(info) {

    return fetch(`${BaseURL}/todos/add`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(info)
    }).then(res => handleResponse(res))
}