const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-checkbox';
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(checkbox);
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

function onListChange(e) {
  if (!e.target.classList.contains('todo-checkbox')) return;
  const item = e.target.closest('.todo-item');
  if (!item || !list.contains(item)) return;
  item.classList.toggle('completed', e.target.checked);
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask();
});
addBtn.addEventListener('click', addTask);

// Toggle complete when checkbox changes
list.addEventListener('change', onListChange);
