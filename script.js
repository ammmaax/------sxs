const taskList = document.querySelector("#task-list");
const doneCount = document.querySelector("#done-count");
const totalCount = document.querySelector("#total-count");
const progressBar = document.querySelector("#progress-bar");
const progressCaption = document.querySelector("#progress-caption");

function updateProgress() {
  const tasks = [...taskList.querySelectorAll(".task-row")];
  const done = tasks.filter((task) => task.querySelector("input").checked).length;
  doneCount.textContent = String(done);
  totalCount.textContent = String(tasks.length);
  progressBar.style.width = `${tasks.length ? (done / tasks.length) * 100 : 0}%`;
  progressCaption.textContent = done === tasks.length && tasks.length
    ? "Усі справи на сьогодні виконані. Гарна робота!"
    : done > 0
      ? "Хороший темп. Не забудь про паузу."
      : "Почни з однієї справи. Решта зачекає.";
}

taskList.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    event.target.closest(".task-row").classList.toggle("completed", event.target.checked);
    updateProgress();
  }
});

document.querySelector("#quick-add").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#new-task");
  const title = input.value.trim();
  if (!title) {
    input.focus();
    return;
  }
  const row = document.createElement("label");
  row.className = "task-row";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const check = document.createElement("span");
  check.className = "task-check";
  const time = document.createElement("span");
  time.className = "task-time";
  time.textContent = "ДАЛІ";
  const info = document.createElement("span");
  info.className = "task-info";
  const taskTitle = document.createElement("b");
  taskTitle.textContent = title;
  const detail = document.createElement("small");
  detail.textContent = "Додано до плану";
  info.append(taskTitle, detail);
  const more = document.createElement("span");
  more.className = "task-more";
  more.textContent = "↗";
  row.append(checkbox, check, time, info, more);
  taskList.append(row);
  input.value = "";
  updateProgress();
  checkbox.focus();
});

document.querySelector("#tip-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const message = button.closest(".ai-tip").querySelector("p");
  const accepted = button.dataset.accepted === "true";
  button.dataset.accepted = String(!accepted);
  button.textContent = accepted ? "Залишити" : "Домовились ✓";
  message.textContent = accepted
    ? "Між двома справами є 30 хвилин. Залишимо час на відпочинок?"
    : "Час на відпочинок залишено у вашому концептуальному плані.";
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  navigation.classList.toggle("open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Відкрити меню");
    navigation.classList.remove("open");
  }
});

updateProgress();
