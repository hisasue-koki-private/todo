const STORAGE_KEY = 'todos';

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const todos = loadTodos();
  todos.push({ id: Date.now(), text: trimmed, completed: false });
  saveTodos(todos);
  render();
}

function toggleTodo(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos(todos);
    render();
  }
}

function deleteTodo(id) {
  const todos = loadTodos().filter(t => t.id !== id);
  saveTodos(todos);
  render();
}

function render() {
  const list = document.getElementById('todo-list');
  const todos = loadTodos();

  if (todos.length === 0) {
    list.innerHTML = '<p class="empty-message">タスクがありません</p>';
    return;
  }

  list.innerHTML = todos.map(todo => `
    <li class="todo-item${todo.completed ? ' completed' : ''}" data-id="${todo.id}">
      <input type="checkbox" ${todo.completed ? 'checked' : ''} aria-label="完了">
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <button class="delete-btn" aria-label="削除">削除</button>
    </li>
  `).join('');

  list.querySelectorAll('.todo-item').forEach(item => {
    const id = Number(item.dataset.id);
    item.querySelector('input[type="checkbox"]').addEventListener('change', () => toggleTodo(id));
    item.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(id));
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// イベント設定
document.getElementById('add-btn').addEventListener('click', () => {
  const input = document.getElementById('todo-input');
  addTodo(input.value);
  input.value = '';
  input.focus();
});

document.getElementById('todo-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    addTodo(e.target.value);
    e.target.value = '';
  }
});

// 初期描画
render();
