# TODOアプリ 作成手順書（初心者向け）

この手順書では、**HTML / CSS / JavaScript** だけを使って、パソコンのブラウザで動くTODOアプリをゼロから作ります。
サーバーやデータベースは使いません。作ったファイルをダブルクリックするだけで動きます。

完成イメージ:

![完成イメージ](screenshot.png)

---

## 0. 3つの言語の役割

| 言語 | 役割 | たとえると |
|---|---|---|
| HTML | 画面に何を置くか（入力欄・ボタン・リスト） | 家の骨組み |
| CSS | どう見せるか（色・大きさ・配置） | 内装・ペンキ |
| JavaScript | どう動くか（追加・削除・保存） | 電気・水道 |

---

## 1. 準備

### 1-1. 必要なもの

- ブラウザ（Chrome / Safari / Edge など）
- テキストエディタ（おすすめ: [Visual Studio Code](https://code.visualstudio.com/)。無料）

### 1-2. フォルダを作る

1. デスクトップなど好きな場所に `todo-app` という名前のフォルダを作ります。
2. VS Code を起動し、メニューの「ファイル」→「フォルダーを開く」で `todo-app` を開きます。

### 1-3. ファイルを3つ作る

VS Code の左側（エクスプローラー）で「新しいファイル」アイコンを押し、次の3つを作ります。

```
todo-app/
├── index.html
├── style.css
└── script.js
```

> ファイル名は**半角英数字**で、拡張子（`.html` など）まで正確に入力してください。

---

## 2. HTML を書く（画面の骨組み）

`index.html` を開いて、以下をそのまま書きます（コピーしてもOKです）。

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TODOアプリ</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <h1>TODOアプリ</h1>

    <!-- 新しいTODOを追加するフォーム -->
    <form id="todo-form" class="todo-form">
      <input id="todo-input" type="text" placeholder="やることを入力..." autocomplete="off" maxlength="100">
      <button type="submit">追加</button>
    </form>

    <!-- 表示切り替えボタン -->
    <div class="filters">
      <button class="filter-btn active" data-filter="all">すべて</button>
      <button class="filter-btn" data-filter="active">未完了</button>
      <button class="filter-btn" data-filter="completed">完了済み</button>
    </div>

    <!-- TODOの一覧（JavaScriptで中身を作る） -->
    <ul id="todo-list" class="todo-list"></ul>

    <p id="empty-message" class="empty-message">TODOはありません</p>

    <footer class="footer">
      <span id="todo-count">残り 0 件</span>
      <button id="clear-completed" class="clear-btn">完了済みを削除</button>
    </footer>

    <p class="hint">ダブルクリックで編集できます</p>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

### ポイント解説

- `<link rel="stylesheet" href="style.css">` … CSSファイルを読み込みます。
- `<form id="todo-form">` … 入力欄と「追加」ボタンをまとめたものです。Enterキーでも送信できます。
- `id="..."` … JavaScript から「この部品」と指定するための名前です。
- `data-filter="all"` … ボタンごとに「どの表示モードか」をメモしておくための独自の属性です。
- `<ul id="todo-list">` … 中身は空です。TODOは JavaScript が後から追加します。
- `<script src="script.js"></script>` … JavaScript を読み込みます。**画面の部品がそろった後**に読み込むため、`</body>` の直前に書きます。

### 確認してみよう

`index.html` をダブルクリックしてブラウザで開いてみましょう。
デザインはまだですが、入力欄やボタンが表示されればOKです。

---

## 3. CSS を書く（見た目）

`style.css` を開いて、以下を書きます。

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 48px 16px;
  background: #f0f4f8;
  font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Noto Sans JP", sans-serif;
  color: #333;
}

.app {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

h1 {
  margin: 0 0 20px;
  text-align: center;
  color: #3b82f6;
}

/* 入力フォーム */
.todo-form {
  display: flex;
  gap: 8px;
}

.todo-form input {
  flex: 1;
  padding: 10px 12px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.todo-form input:focus {
  outline: none;
  border-color: #3b82f6;
}

.todo-form button {
  padding: 10px 16px;
  font-size: 16px;
  color: #fff;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.todo-form button:hover {
  background: #2563eb;
}

/* 表示切り替えボタン */
.filters {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 16px 0;
}

.filter-btn {
  padding: 6px 12px;
  font-size: 14px;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 999px;
  cursor: pointer;
}

.filter-btn.active {
  color: #fff;
  background: #3b82f6;
  border-color: #3b82f6;
}

/* TODO一覧 */
.todo-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 4px;
  border-bottom: 1px solid #eee;
}

.todo-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  word-break: break-all;
}

.todo-item.completed .todo-text {
  color: #aaa;
  text-decoration: line-through;
}

.edit-input {
  flex: 1;
  padding: 4px 8px;
  font-size: 16px;
  border: 1px solid #3b82f6;
  border-radius: 6px;
}

.delete-btn {
  padding: 4px 8px;
  font-size: 14px;
  color: #ef4444;
  background: none;
  border: none;
  cursor: pointer;
}

.delete-btn:hover {
  color: #b91c1c;
}

.empty-message {
  text-align: center;
  color: #aaa;
}

/* フッター */
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  font-size: 14px;
  color: #666;
}

.clear-btn {
  font-size: 14px;
  color: #666;
  background: none;
  border: none;
  cursor: pointer;
}

.clear-btn:hover {
  color: #ef4444;
  text-decoration: underline;
}

.hint {
  margin: 16px 0 0;
  text-align: center;
  font-size: 12px;
  color: #aaa;
}
```

### ポイント解説

- `* { box-sizing: border-box; }` … 幅の計算をわかりやすくするおまじないです。
- `.app` … 白いカードを画面中央に置いています（`margin: 48px auto`）。
- `display: flex` … 中の部品を横に並べます。入力欄とボタン、フッターなどで使っています。
- `.todo-item.completed .todo-text` … 完了したTODOに灰色の取り消し線を付けます。
- `.filter-btn.active` … 今選ばれている表示切り替えボタンを青くします。
- `:hover` … マウスを乗せたときの見た目です。

### 確認してみよう

ブラウザを再読み込み（Mac: `Cmd + R` / Windows: `Ctrl + R`）すると、デザインが反映されます。
ただし、まだ「追加」を押しても何も起きません。次で動きを付けます。

---

## 4. JavaScript を書く（動き）

`script.js` を開いて、以下を書きます。

```javascript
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
```

### ポイント解説

#### データの持ち方

TODOは次のような「オブジェクト」の配列（リスト）で管理します。

```javascript
[
  { id: 1700000000000, text: "牛乳を買う", completed: true },
  { id: 1700000000001, text: "部屋の掃除", completed: false }
]
```

- `id` … TODOを見分けるための番号。`Date.now()`（今の時刻をミリ秒で表した数字）を使っています。
- `text` … TODOの内容
- `completed` … 完了したら `true`、まだなら `false`

#### 基本の流れ

どの操作も、次の3ステップで動いています。

1. **データ（`todos`）を変更する**（追加・削除・書き換え）
2. **保存する**（`saveTodos()`）
3. **画面を描き直す**（`render()`）

画面を直接いじるのではなく、「データを変えて → 画面を作り直す」という考え方にすると、プログラムがシンプルになります。

#### localStorage（ローカルストレージ）

- ブラウザの中にデータを保存できる仕組みです。ブラウザを閉じても消えません。
- 保存できるのは文字だけなので、`JSON.stringify()` で配列を文字に変換して保存し、
  `JSON.parse()` で文字から配列に戻して読み込みます。
- 同じアプリを2つのタブで開いていると、片方の古いデータで上書きしてしまうことがあります。
  そこで `storage` イベント（別のタブで保存されたときに届く合図）を受け取り、データを読み込み直しています。

#### よく使っているもの

| 書き方 | 意味 |
|---|---|
| `document.getElementById("id名")` | HTMLの部品を取得する |
| `addEventListener("click", 関数)` | クリックされたら関数を実行する |
| `todos.push(...)` | 配列の最後に追加する |
| `todos.filter(...)` | 条件に合うものだけを残した新しい配列を作る |
| `todos.find(...)` | 条件に合う最初の1つを探す |
| `document.createElement("li")` | 新しいHTMLの部品を作る |
| `textContent` | 部品に文字を入れる（HTMLとして解釈されないので安全） |
| `e.preventDefault()` | フォーム送信でページが再読み込みされるのを止める |
| `e.isComposing` | 日本語の変換中（確定前）の Enter を無視するために使う |

---

## 5. 動かしてみる

1. `index.html` をダブルクリックしてブラウザで開きます（すでに開いている場合は再読み込み）。
2. 次の操作を試してみましょう。

| 操作 | 結果 |
|---|---|
| 文字を入力して Enter（または「追加」） | 一覧に追加される |
| チェックボックスをクリック | 取り消し線が付き「残り◯件」が減る |
| 文字をダブルクリック → 書き換えて Enter | 内容が変わる（Esc でキャンセル） |
| 「削除」をクリック | そのTODOが消える |
| 「未完了」「完了済み」ボタン | 表示が絞り込まれる |
| 「完了済みを削除」 | 完了したTODOがまとめて消える |
| ブラウザを閉じてもう一度開く | TODOが残っている |

---

## 6. うまく動かないとき

1. **ブラウザの開発者ツールを開く**
   - Chrome: Mac `Cmd + Option + I` / Windows `F12`
   - Safari: 「設定」→「詳細」→「メニューバーに"開発"メニューを表示」をオンにしてから `Cmd + Option + I`
2. 「Console（コンソール）」タブに赤い文字のエラーが出ていないか確認します。
3. よくある原因
   - ファイル名のつづり間違い（`style.css` と `styles.css` など）
   - 3つのファイルが同じフォルダに入っていない
   - `id` の名前が HTML と JavaScript で一致していない
   - カッコ `{ }` `( )` やクォート `" "` の閉じ忘れ
   - 全角スペースが混ざっている
4. **データを全部消したいとき**: コンソールに `localStorage.clear()` と入力して Enter → 再読み込み

---

## 7. GitHub にアップロードする（任意）

ターミナル（Mac は「ターミナル」アプリ）で次を実行します。
事前に GitHub で空のリポジトリ（例: `todo-app`）を作っておいてください。

```bash
cd ~/Desktop/todo-app
git init
git add .
git commit -m "TODOアプリを作成"
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/todo-app.git
git push -u origin main
```

---

## 8. 発展課題（チャレンジしてみよう）

- 期限（日付）を付けられるようにする（`<input type="date">`）
- 優先度（高・中・低）で色分けする
- ドラッグ＆ドロップで並び替える
- ダークモードに対応する
- 「すべて完了にする」ボタンを付ける

お疲れさまでした！
