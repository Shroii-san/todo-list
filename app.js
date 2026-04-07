let state = {
  todos: [],
  filter: "all",
};

function getVisibleTodos(todos, filter) {
  if (filter === "active") return todos.filter((item) => !item.completed);
  if (filter === "done") return todos.filter((item) => item.completed);
  return todos;
}

function addTodo(state, text) {
  // BUG FIX: trim() agar input spasi-saja tidak bisa ditambahkan
  const trimmed = text.trim();
  if (trimmed === "") return state;

  const newTodo = {
    id: Date.now(),
    text: trimmed, // BUG FIX: simpan teks yang sudah di-trim
    completed: false,
  };

  return { ...state, todos: [...state.todos, newTodo] };
}

function toggleTodo(state, id) {
  const updatedTodos = state.todos.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item,
  );
  return { ...state, todos: updatedTodos };
}

function deleteTodo(state, id) {
  return { ...state, todos: state.todos.filter((item) => item.id !== id) };
}

const setFilter = (state, filter) => ({ ...state, filter });

// Render

function render(state) {
  list.innerHTML = "";

  const visibleTodos = getVisibleTodos(state.todos, state.filter);

  // Tampilkan/sembunyikan empty state
  emptyState.classList.toggle("hidden", visibleTodos.length > 0);

  visibleTodos.forEach((item) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const doneBtn = document.createElement("button");
    const delBtn = document.createElement("button");
    const action = document.createElement("div");

    action.classList.add("action");
    doneBtn.classList.add("doneBtn");
    delBtn.classList.add("delBtn");

    doneBtn.setAttribute(
      "aria-label",
      item.completed ? "Tandai belum selesai" : "Tandai selesai",
    );
    delBtn.setAttribute("aria-label", "Hapus todo");

    action.appendChild(doneBtn);
    action.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(action);

    span.textContent = item.text;
    li.dataset.id = item.id;
    doneBtn.textContent = item.completed ? "⤶" : "✓";
    delBtn.textContent = "⌫";

    if (item.completed) li.classList.add("done");

    list.appendChild(li);
  });

  // Update stats
  const total = state.todos.length;
  const done = state.todos.filter((item) => item.completed).length;
  const active = total - done;

  statsTotal.innerHTML = `Total: <strong>${total}</strong>`;
  statsDone.innerHTML = `Selesai: <strong>${done}</strong>`;
  statsActive.innerHTML = `Aktif: <strong>${active}</strong>`;

  // BUG FIX: sinkronisasi visual active pada tombol filter
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });
}

// DOM

const list = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const statsTotal = document.getElementById("statsTotal");
const statsDone = document.getElementById("statsDone");
const statsActive = document.getElementById("statsActive");
const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const filterButtonsContainer = document.getElementById("filterButtons");
const filterBtns = filterButtonsContainer.querySelectorAll(".filter");

// Event listeners

addBtn.addEventListener("click", function () {
  state = addTodo(state, input.value);
  input.value = "";
  render(state);
});

// BUG FIX: support tombol Enter untuk menambah todo
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    state = addTodo(state, input.value);
    input.value = "";
    render(state);
  }
});

list.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.matches(".doneBtn")) state = toggleTodo(state, id);
  if (e.target.matches(".delBtn")) state = deleteTodo(state, id);

  render(state);
});

filterButtonsContainer.addEventListener("click", function (e) {
  if (!e.target.matches(".filter")) return;
  state = setFilter(state, e.target.dataset.filter);
  render(state);
});

render(state);
