console.log("Continue work.....");
const usersList = document.getElementById("usersList");
const todosList = document.getElementById("todosList");
const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

fetch(USERS_URL)
    .then(response => response.json())
    .then(users => {
        for (const user of users) {
            const li = document.createElement("li");
            li.textContent = user.name;
            li.className = "user";
            li.onclick = () => loadTodos(user.id);
            usersList.appendChild(li);
        }
    })
    .catch(error => console.log(error));

function loadTodos(userId) {
    todosList.innerHTML = "";
    fetch(`${TODOS_URL}?userId=${userId}`)
        .then(response => response.json())
        .then(todos => {
            for (const todo of todos) {
                const li = document.createElement("li");
                li.textContent = todo.title;
                li.className = todo.completed ? "done" : "not-done";
                todosList.appendChild(li);
            }
        })
        .catch(error => console.log(error));
}