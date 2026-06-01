<!-- Which responsibilities does TaskManager currently have? -->
    create constructor for tasks array
    adds tasks to the task array
    creates dom elements
    appends created elements to the dom
    creates local storage functionality
    logs out message to the console
 
<!-- Why does this violate SRP? -->
    in single responsibility each class/object /module should only have a single responsibility but here one class has many unrelated responsibilities

<!-- If you wanted to replace localStorage with a database API, what would have to change? -->
    the constructor in the TaskManager class and the localstorage in the addTask function
<!-- If you wanted to change the UI, what would have to change? -->
    dom elements and log message in the  addTask function
<!-- Identify at least 3 ways this class is tightly coupled. -->
    taskManager directly depends on addTask
    localStorage directly relies on the tasks array
    UI directly depends on the dom elements created in addTask