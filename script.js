// ブラウザに保存するときの名前（キー）
const STORAGE_KEY = "todo-app-items";

// 画面の部品（HTML要素）を取得
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const countText = document.getElementById("todo-count");
const clearButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

// TODOのデータ（例: { id: 123, text: "買い物", completed: false }）
let todos = loadTodos();
// 今の表示モード: "all" / "active" / "completed"
let currentFilter = "all";

// ブラウザ（localStorage）からTODOを読み込む
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

// ブラウザ（localStorage）にTODOを保存する
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// TODOを追加する
function addTodo(text) {
  todos.push({ id: Date.now(), text: text, completed: false });
  saveTodos();
  render();
}

// 完了／未完了を切り替える
function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  todo.completed = !todo.completed;
  saveTodos();
  render();
}

// TODOの文字を書き換える
function updateTodo(id, newText) {
  const todo = todos.find((t) => t.id === id);
  todo.text = newText;
  saveTodos();
  render();
}

// TODOを削除する
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

// 完了済みのTODOをまとめて削除する
function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  render();
}

// 表示モードに合わせてTODOを絞り込む
function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter((t) => !t.completed);
  }
  if (currentFilter === "completed") {
    return todos.filter((t) => t.completed);
  }
  return todos;
}

// 文字をダブルクリックしたときに編集モードにする
function startEdit(li, todo) {
  const textSpan = li.querySelector(".todo-text");
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = todo.text;
  li.replaceChild(editInput, textSpan);
  editInput.focus();

  let finished = false;
  function finish(save) {
    if (finished) return;
    finished = true;
    const newText = editInput.value.trim();
    if (save && newText !== "") {
      updateTodo(todo.id, newText);
    } else {
      render();
    }
  }

  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) finish(true);
    if (e.key === "Escape") finish(false);
  });
  editInput.addEventListener("blur", () => finish(true));
}

// TODO1件分のHTML（<li>）を作る
function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "todo-item";
  if (todo.completed) li.classList.add("completed");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", () => toggleTodo(todo.id));

  const textSpan = document.createElement("span");
  textSpan.className = "todo-text";
  textSpan.textContent = todo.text;
  textSpan.addEventListener("dblclick", () => startEdit(li, todo));

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "削除";
  deleteButton.addEventListener("click", () => deleteTodo(todo.id));

  li.append(checkbox, textSpan, deleteButton);
  return li;
}

// 画面を最新のデータで描き直す
function render() {
  list.innerHTML = "";
  const filtered = getFilteredTodos();
  filtered.forEach((todo) => {
    list.appendChild(createTodoElement(todo));
  });

  emptyMessage.style.display = filtered.length === 0 ? "block" : "none";

  const remaining = todos.filter((t) => !t.completed).length;
  countText.textContent = `残り ${remaining} 件`;

  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });
}

// 「追加」ボタン（またはEnter）が押されたとき
form.addEventListener("submit", (e) => {
  e.preventDefault(); // ページの再読み込みを止める
  const text = input.value.trim();
  if (text === "") return;
  addTodo(text);
  input.value = "";
  input.focus();
});

// 表示切り替えボタンが押されたとき
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

// 「完了済みを削除」ボタンが押されたとき
clearButton.addEventListener("click", clearCompleted);

// 別のタブでTODOが変更されたとき、最新のデータを読み込み直す
window.addEventListener("storage", (e) => {
  if (e.key !== STORAGE_KEY) return;
  todos = loadTodos();
  render();
});

// 最初の表示
render();
