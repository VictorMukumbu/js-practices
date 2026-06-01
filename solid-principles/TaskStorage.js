function save(tasks){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function load(){
    console.log(JSON.parse(localStorage.getItem("tasks")) || []) 
    return JSON.parse(localStorage.getItem("tasks")) || []
}

export{
    save,
    load
}