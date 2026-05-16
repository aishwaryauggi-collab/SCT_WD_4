const taskInput = document.getElementById('taskInput');
const taskCategory = document.getElementById('taskCategory');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        li.innerHTML = `
            <div>
                <strong class="${task.completed ? 'completed' : ''}">${task.text}</strong><br>
                <small>${task.category} | ${task.datetime || 'No Date'}</small>
            </div>
            <div class="task-actions">
                <button class="complete-btn" onclick="toggleComplete(${index})">✔</button>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    const datetime = taskDateTime.value;
    const category = taskCategory.value;

    if (!text) return;

    tasks.push({
        text,
        datetime,
        category,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = '';
    taskDateTime.value = '';
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt('Edit task:', tasks[index].text);
    if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

addTaskBtn.addEventListener('click', addTask);

renderTasks();