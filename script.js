const taskInput = document.getElementById("taskInput")
const addTaskBtn = document.getElementById("addTaskBtn")
const allTasks = document.getElementById("allTasks")
const error = document.getElementById("error")
const alltaskHeader = document.getElementById("alltaskHeader")
const dltAllTaskBtn = document.getElementById("dltAllTaskBtn")
const completedtasks = document.getElementById("completedtasks")
const pendingTasks = document.getElementById("pendingTasks")

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTaskBtn.click();
    }
});

//localstorage
function createTask(taskText, isCompleted = false) {

    let li = document.createElement("li")

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.checked = isCompleted

    const button = document.createElement("button")
    button.textContent = "Delete Task"
    button.id = "dltTaskBtn"

    li.textContent = taskText
    li.prepend(checkbox)
    li.appendChild(button)
    allTasks.appendChild(li)

    checkbox.addEventListener("change", () => {
        updateUI()
        saveTasks()
    })
    button.addEventListener("click", () => {
        li.remove()
        updateUI()
        saveTasks()
    })
}

function saveTasks() {
    const tasks = []

    allTasks.querySelectorAll("li").forEach((li) => {
        tasks.push({
            text: li.childNodes[1].textContent,
            completed: li.querySelector("input").checked
        })
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || []

    tasks.forEach((task) => {
        createTask(task.text, task.completed)
    })

    updateUI()
}

//UI

function updateUI() {

    if (allTasks.children.length === 0) {

        alltaskHeader.textContent = ""
        dltAllTaskBtn.style.display = "none"

        completedtasks.textContent = ""
        pendingTasks.textContent = ""
    }
    else {

        alltaskHeader.textContent = "All Tasks"
        dltAllTaskBtn.style.display = ""

        const checkboxes = allTasks.querySelectorAll("input[type='checkbox']")

        let completed = 0

        checkboxes.forEach((checkbox) => {
            if (checkbox.checked) {
                completed++
            }
        })

        const pending = checkboxes.length - completed

        completedtasks.textContent = `No. of tasks completed: ${completed}`
        pendingTasks.textContent = `No. of tasks pending: ${pending}`
    }
}

loadTasks()

//add task

addTaskBtn.addEventListener("click", () => {

    error.textContent = ""

    if (taskInput.value.trim() === "") {

        error.textContent = "Please add some task!"

    } else {

        createTask(taskInput.value.trim())

        taskInput.value = ""

        updateUI()
        saveTasks()
    }
})

//delete task
dltAllTaskBtn.addEventListener("click", () => {

    allTasks.replaceChildren()

    localStorage.removeItem("tasks")

    updateUI()
})

