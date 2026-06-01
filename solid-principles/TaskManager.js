let tasks = []

function addTask(task){
    tasks.push(task);
    console.log("Task added",task);
}


function removeTask(title){
    tasks =tasks.filter(task=>task.title !== title)
    console.log("Task removed")
}

function getTasks(){
    console.log(tasks)
    return tasks    
}
export{
    addTask,
    removeTask,
    getTasks
}
// test calls
// addTask({title : "swim"})
// getTasks()
// removeTask("swim")
// getTasks()