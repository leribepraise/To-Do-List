// const input = document.getElementById("todoInput")
// const addBtn = document.getElementById("addItem")
// const list = document.getElementById("itemList")

// addBtn.addEventListener("click", () => {
//     const task = input.value.trim()
//     if (task === "") {
//         alert("Please enter a task")
//         return;
//     }

// const newLi = document.createElement("li")
// newLi.className = "w-full h-14 bg-[#C7B5FF] hover:bg-[#6034E5] rounded-lg my-5 px-5  flex item-center"
// newLi.innerHTML = `<span class="">${task}<button class = "removeBtn">X</button></span>`
// list.appendChild(newLi)
// input.value = "";

// list.addEventListener("click", () => {
//     if (event.target.classList.contains("removeBtn")) {
//         const listItem = event.target.parentElement;
//         listItem.remove()
//         alert("Item removed")
//     }
// })
// })


// const input = document.getElementById("todoInput");
// const addBtn = document.getElementById("addItem");
// const list = document.getElementById("itemList");

// addBtn.addEventListener("click", () => {
//     const task = input.value.trim();

//     if (task === "") {
//         alert("Please enter a task");
//         return;
//     }

//     const newLi = document.createElement("li");

//     newLi.className =
//         "w-full h-14 bg-[#C7B5FF] hover:bg-[#6034E5] rounded-lg my-5 px-5 flex items-center justify-between";

//     newLi.innerHTML = `
//         <span class="text-white">${task}</span>
//         <button class="text-white font-bold"><i class="ri-delete-bin-line cursor-pointer removeBtn"></i></button>
//     `;

//     list.appendChild(newLi);
//     input.value = "";
// });

// list.addEventListener("click", (event) => {
//     if (event.target.classList.contains("removeBtn")) {
//         event.target.closest("li").remove();
//         alert("item removed")
//     }
// });


const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addItem");
const list = document.getElementById("itemList");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display all tasks
const displayTasks = () => {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const newLi = document.createElement("li");

        newLi.className =
            "w-full h-14 bg-[#C7B5FF] hover:bg-[#6034E5] rounded-lg my-5 px-5 flex items-center justify-between";

        newLi.innerHTML = `
            <span class="text-white">${task}</span>
            <button class="text-white font-bold">
                <i class="ri-delete-bin-line cursor-pointer removeBtn" data-index="${index}"></i>
            </button>
        `;

        list.appendChild(newLi);
    });
}

// Add task
addBtn.addEventListener("click", () => {
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);      // Add to array
    saveTasks();           // Save to localStorage
    displayTasks();        // Refresh list

    input.value = "";
});

// Delete task
list.addEventListener("click", (event) => {
    if (event.target.classList.contains("removeBtn")) {
        const index = event.target.dataset.index;

        tasks.splice(index, 1); // Remove from array
        saveTasks();            // Update localStorage
        displayTasks();         // Refresh list

        alert("Item removed");
    }
});

// Display saved tasks when page loads
displayTasks();