const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskTotal = document.querySelector("#task-total");
const taskComplete = document.querySelector("#task-complete");
const clearCompletedButton = document.querySelector("#clear-completed");

const tasks = [
  { id: crypto.randomUUID(), title: "GitHub 이슈 만들기", done: true },
  { id: crypto.randomUUID(), title: "기능 브랜치 생성하기", done: false },
  { id: crypto.randomUUID(), title: "PR 열고 리뷰 받기", done: false },
];

function renderTasks() {
  taskList.innerHTML = "";

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderTasks();
    });

    const label = document.createElement("span");
    label.className = "task-label";
    label.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", () => {
      const index = tasks.findIndex((entry) => entry.id === task.id);
      tasks.splice(index, 1);
      renderTasks();
    });

    item.append(checkbox, label, deleteButton);
    taskList.append(item);
  }

  const completedCount = tasks.filter((task) => task.done).length;
  taskTotal.textContent = `총 ${tasks.length}개`;
  taskComplete.textContent = `완료 ${completedCount}개`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: crypto.randomUUID(),
    title,
    done: false,
  });

  taskInput.value = "";
  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  const activeTasks = tasks.filter((task) => !task.done);
  tasks.splice(0, tasks.length, ...activeTasks);
  renderTasks();
});

renderTasks();
