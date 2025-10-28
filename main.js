document.querySelectorAll('.task_list li').forEach(li => {
    const dateInput = li.querySelector('.date');
    const dateDisplay = li.querySelector('h4');
    const select = li.querySelector('.priority_select');

    const today = new Date().toISOString().split('T')[0];
    if (!dateInput.value) {
        dateInput.value = today;
    }

    if (dateInput && dateDisplay) {
        dateDisplay.textContent = dateInput.value;
        dateInput.addEventListener('change', () =>{
            dateDisplay.textContent = dateInput.value;
        });
    }

    if (select) {
        select.addEventListener('change', () => {
            li.className = '';
            li.className = `task ${select.value}`;
        });
    }
});

// remove by checkbox
document.querySelectorAll('.task_check').forEach(checkbox => {
    checkbox.addEventListener('click', () => {
        if (checkbox.checked) {
            checkbox.closest('li').remove();
        }
    });
});

// add task
const addBtn = document.getElementById('add-btn');
const taskList = document.querySelector('.task_list');
let taskCounter = 5;

addBtn.addEventListener('click', () => {
    const newTask = document.createElement('li');
    newTask.id = `task_${taskCounter++}`;

    const defaultPriority = 'mid';
    newTask.classList.add(defaultPriority);

    const defaultDate = new Date().toISOString().split('T')[0];

    newTask.innerHTML = `
        <input type="checkbox" class="task_check">
        <div class="task_details">
            <input type="text" class="task_title" placeholder="What is your task?">
            <input type="text" class="task_description" placeholder="Write your task here.">
            <div class="date-priority">
                <input type="date" class="date" value=${defaultDate}>
                <select class="priority_select">
                    <option value="high">High</option>
                    <option value="mid">Medium</option>
                    <option value="low" selected>Low</option>
                </select>
            </div>
            <h4>${defaultDate}</h4>
        </div>
    `;

    const date = newTask.querySelector('.date');
    const dateDisplay = newTask.querySelector('h4');
    date.addEventListener('change', () => {
        dateDisplay.textContent = date.value;
    });

    const select = newTask.querySelector('.priority_select');
    select.addEventListener('change', () => {
        newTask.className = '';
        newTask.className = `task ${select.value}`;
    });

    taskList.appendChild(newTask);
});
