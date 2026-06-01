class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask(task) {
    this.tasks.push(task);

    const div = document.createElement("div");
    div.textContent = task.title;
    document.body.appendChild(div);

    localStorage.setItem("tasks", JSON.stringify(this.tasks));

    console.log("Task added");
    return task //test adjustment
  }
}
// test adjustments
let manager =new TaskManager()
const swim=manager.addTask({title:"swim"})
console.log (swim)
console.log(swim.title);
const fly=manager.addTask({title:"fly"})
console.log (fly)
console.log(fly.title);