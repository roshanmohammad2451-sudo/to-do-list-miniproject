let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let completed = 0;

  tasks.forEach((task, index)=>{
    if(task.done) completed++;

    let li = document.createElement("li");
    li.className = task.done ? "completed" : "";

    li.innerHTML = `
      <span onclick="toggle(${index})">${task.text}</span>
      <button onclick="removeTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("stats").innerText =
    `Total: ${tasks.length} | Completed: ${completed}`;
}

function addTask(){
  let input = document.getElementById("taskInput");

  if(input.value.trim() === "") return;

  tasks.push({text:input.value, done:false});
  input.value = "";
  save();
  render();
}

function toggle(index){
  tasks[index].done = !tasks[index].done;
  save();
  render();
}

function removeTask(index){
  tasks.splice(index,1);
  save();
  render();
}

render();