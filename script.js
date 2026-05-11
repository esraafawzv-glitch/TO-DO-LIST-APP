const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAll = document.getElementById("deleteAll");
const darkMode = document.getElementById("darkMode");
const taskCount = document.getElementById("taskCount");

// تحميل المهام
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    const li = document.createElement("li");

    // الجزء الشمال
    const leftSide = document.createElement("div");
    leftSide.classList.add("left-side");

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // النص
    const span = document.createElement("span");
    span.textContent = task.text;

    // لو المهمة مكتملة
    if (task.completed) {
      checkbox.checked = true;
      span.classList.add("completed");
    }

    // تغيير الحالة
    checkbox.addEventListener("change", () => {

      tasks[index].completed = checkbox.checked;

      saveTasks();
      renderTasks();

    });

    leftSide.appendChild(checkbox);
    leftSide.appendChild(span);

    // زر الحذف
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", () => {

      tasks.splice(index, 1);

      saveTasks();
      renderTasks();

    });

    li.appendChild(leftSide);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

  });

  taskCount.textContent = `Tasks: ${tasks.length}`;
}

// حفظ
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// إضافة مهمة
addBtn.addEventListener("click", addTask);

function addTask() {

  const task = taskInput.value.trim();

  if (task === "") return;

  tasks.push({
    text: task,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
}

// Enter
taskInput.addEventListener("keypress", function(e) {

  if (e.key === "Enter") {
    addTask();
  }

});

// حذف الكل
deleteAll.addEventListener("click", () => {

  tasks = [];

  saveTasks();
  renderTasks();

});

// Dark Mode
darkMode.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

// أول تشغيل
renderTasks();
