const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const todos = JSON.parse(localStorage.getItem('todos')) || [];

const saveToLocalStorage = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
        <p class="todo-text">${todo.text}</p>
        <div class="actions">
            <button class="btn-check">done</button>
            <button class="btn-delete">delete</button>
        </div>
        `;

        li.querySelector('.btn-check').addEventListener('click', () => {
            todo.completed = !todo.completed;
            saveToLocalStorage();
            renderTodos();
        });

        li.querySelector('.btn-delete').addEventListener('click', () => {
            const index = todos.findIndex(t => t.id === todo.id);
            todos.splice(index, 1);
            saveToLocalStorage();
            renderTodos();
        });

        todoList.appendChild(li);
    });
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === '') return;

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
    };

    todos.push(newTodo);
    saveToLocalStorage();
    renderTodos();

    todoInput.value = '';
});

renderTodos();