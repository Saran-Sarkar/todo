const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filters = document.querySelectorAll('.filters button');
const clearCompletedBtn = document.getElementById('clearCompleted');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// Add new todo
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', function(e){
    if(e.key === 'Enter') addTodo();
});

function addTodo() {
    const text = todoInput.value.trim();
    if(text) {
        todos.push({ text, completed: false });
        updateTodos();
        todoInput.value = '';
    }
}

// Update and render todos
function updateTodos() {
    filterTodos(currentFilter);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function filterTodos(filter) {
    todoList.innerHTML = '';
    let filtered = todos;
    if(filter === 'active') filtered = todos.filter(t => !t.completed);
    if(filter === 'completed') filtered = todos.filter(t => t.completed);

    filtered.forEach((todo, index) => {
        const li = document.createElement('li');
        if(todo.completed) li.classList.add('completed');

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleComplete(index));

        const delBtn = document.createElement('button');
        delBtn.textContent = 'X';
        delBtn.addEventListener('click', () => deleteTodo(index));

        li.appendChild(span);
        li.appendChild(delBtn);
        todoList.appendChild(li);
    });
}

// Toggle completed
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    updateTodos();
}

// Delete todo
function deleteTodo(index) {
    todos.splice(index, 1);
    updateTodos();
}

// Filter buttons
filters.forEach(btn => {
    btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        updateTodos();
    });
});

// Clear completed
clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    updateTodos();
});

// Initial render
updateTodos();
