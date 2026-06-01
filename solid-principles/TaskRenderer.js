function renderTask(task){
    const div = document.createElement("div");
    div.textContent = task.title;
    document.body.appendChild(div);
}
function render(tasks){
    console.log("Task added");
    tasks.forEach(renderTask);
}

export{
    render,
    renderTask
}