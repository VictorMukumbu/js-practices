import { addTask, removeTask, getTasks } from "./TaskManager.js";
import { save } from "./TaskStorage.js";
import { render } from "./TaskRenderer.js";

addTask({ title: "sleep" });
addTask({ title: "study" });

console.log("After adding:");
console.log(getTasks());

removeTask("sleep");

console.log("After removing:");
console.log(getTasks());

save(getTasks());

render(getTasks());