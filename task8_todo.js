let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const list = document.getElementById("taskList");
  const li = document.createElement("li");
  li.textContent = taskText;

  // Mark complete on click
  li.onclick = () => {
    li.classList.toggle("completed");
  };

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");
  delBtn.onclick = () => list.removeChild(li);

  li.appendChild(delBtn);
  list.appendChild(li);

  tasks.push(taskText);
  input.value = "";
}
