let state = {
  todos: [],
  filter: "all",
};

function getVisibleTodos(todos, filter) {
  if (filter === "active") {
    return todos.filter((item) => !item.completed);
  }

  if (filter === "done") {
    return todos.filter((item) => item.completed);
  }

  return todos;
}

function addTodo(state, text) {
  if (text === "") {
    return state;
  }

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  return {
    ...state,
    todos: [...state.todos, newTodo],
  };
}

function toggleTodo(state, id) {
  const updatedtodos = state.todos.map((item) => {
    if (item.id === id) {
      return {
        ...item,
        completed: !item.completed,
      };
    }

    return item;
  });

  return {
    ...state,
    todos: updatedtodos,
  };
}

function deleteTodo(state, id) {
  return {
    ...state,
    todos: state.todos.filter((item) => item.id !== id),
  };
}

const setFilter = (state, filter) => ({
  ...state,
  filter,
});

function render(state) {
  list.innerHTML = "";

  const visibleTodos = getVisibleTodos(state.todos, state.filter);

  visibleTodos.forEach((item) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const doneBtn = document.createElement("button");
    const delBtn = document.createElement("button");
    const action = document.createElement("div");
    action.classList.add("action");
    doneBtn.classList.add("doneBtn");
    delBtn.classList.add("delBtn");

    action.appendChild(doneBtn);
    action.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(action);

    span.textContent = item.text;
    li.dataset.id = item.id;
    doneBtn.textContent = "✅";
    delBtn.textContent = "❌";

    if (item.completed) {
      li.classList.add("done");
    }

    list.appendChild(li);
  });
  const total = state.todos.length;
  const done = state.todos.filter((item) => item.completed).length;
  const active = total - done;
  stats.textContent = `Total: ${total} | Done: ${done} | Active: ${active}`;
}

const list = document.getElementById("todoList");
const stats = document.getElementById("stats");

const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");

const filterButtons = document.getElementById("filterButtons");

addBtn.addEventListener("click", function () {
  state = addTodo(state, input.value);
  input.value = "";
  render(state);
});

list.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.matches(".doneBtn")) {
    state = toggleTodo(state, id);
  }

  if (e.target.matches(".delBtn")) {
    state = deleteTodo(state, id);
  }

  render(state);
});

filterButtons.addEventListener("click", function (e) {
  if (!e.target.matches("button")) return;

  const selectedFilter = e.target.dataset.filter;

  state = setFilter(state, selectedFilter);
  render(state);
});
