const STORAGE_KEY = 'todos';

let todos = load();
let filter = 'all';

const form      = document.getElementById('inputForm');
const input     = document.getElementById('todoInput');
const list      = document.getElementById('todoList');
const empty     = document.getElementById('emptyState');
const countEl   = document.getElementById('count');
const btnClear  = document.getElementById('btnClear');
const filterBtns = document.querySelectorAll('.filter-btn');

/* ── 저장/불러오기 ── */
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/* ── CRUD ── */
function addTodo(text) {
  todos.unshift({ id: Date.now(), text, completed: false });
  save();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) { todo.completed = !todo.completed; save(); render(); }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
  render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  save();
  render();
}

/* ── 렌더링 ── */
function filtered() {
  if (filter === 'active')    return todos.filter(t => !t.completed);
  if (filter === 'completed') return todos.filter(t => t.completed);
  return todos;
}

function render() {
  const items = filtered();
  list.innerHTML = '';

  items.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'todo-check';
    check.checked = todo.completed;
    check.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const del = document.createElement('button');
    del.className = 'btn-delete';
    del.textContent = '×';
    del.title = '삭제';
    del.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });

  const activeCount = todos.filter(t => !t.completed).length;
  countEl.textContent = `${activeCount}개 남음`;

  const hasCompleted = todos.some(t => t.completed);
  btnClear.style.visibility = hasCompleted ? 'visible' : 'hidden';

  const showEmpty = items.length === 0;
  empty.classList.toggle('visible', showEmpty);
}

/* ── 이벤트 ── */
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = '';
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

btnClear.addEventListener('click', clearCompleted);

/* ── 초기 렌더 ── */
render();
