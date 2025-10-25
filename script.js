const input = document.querySelector('.input-text');
const add = document.querySelector('.add-btn');
const todoList = document.querySelector('.todo-list');
const modal = document.querySelector('.modal');
const modalOK = document.querySelector('.modal .delete');
const modalCANCEL = document.querySelector('.modal .cancel');


const data = JSON.parse(localStorage.getItem('todos'));
let current_id;

document.addEventListener('DOMContentLoaded', renderTodoList);
add.addEventListener('click', addTodoFunc);
modalOK.addEventListener('click', removeTodo);
modalCANCEL.addEventListener('click', closeModal);


function renderTodoList() {
    todoList.innerHTML = '';

    data.forEach(elem => {
        const todo = document.createElement('div');
        todo.className = `todo ${elem.done ? 'active' : ''}`;

        const text = document.createElement('p');
        text.textContent = elem.title;
        todo.appendChild(text);

        const icons = document.createElement('div');
        icons.className = 'icons';
        icons.innerHTML = `
            <i class="fa-solid fa-check"></i>
            <i class="fa-solid fa-trash"></i>
        `;
        todo.appendChild(icons);

        todoList.appendChild(todo);

        todo.addEventListener('click', function (event) {
            checkTodo(event, elem.id)
        })
    });
}


function addTodoFunc(event) {
    event.preventDefault();

    if (!input.value.trim()) {
        return;
    }

    const todo = {
        id: data.length + 1,
        title: input.value,
        done: false,
    };

    data.push(todo);
    input.value = '';
    renderTodoList();
    localStorage.setItem('todos', JSON.stringify(data));
}


function checkTodo(event, id) {
    if (event.target.className === 'fa-solid fa-check') {
        data.forEach(elem => {
            if (elem.id === id) {
                elem.done = !elem.done;
            }
        })
    }

    if (event.target.className === 'fa-solid fa-trash') {
        modal.style.display = 'block';
        current_id = id;
    }

    localStorage.setItem('todos', JSON.stringify(data));
    renderTodoList();
}

function removeTodo() {
    data.forEach(elem => {
        if (elem.id === current_id) {
            data.splice(data.indexOf(elem), 1);
        }
    });
    localStorage.setItem('todos', JSON.stringify(data));
    renderTodoList();
    closeModal();
}

function closeModal() {
    modal.style.display = 'none';
}
