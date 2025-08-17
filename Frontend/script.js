const inputBox = document.getElementById("add-section");
const addBtn = document.getElementById("add-btn");
const readBtn = document.getElementById("read-btn");
const deleteBtn = document.getElementById("delete-btn");
const updateBtn = document.getElementById("update-btn");
const contentContainer = document.getElementById("content-container");

// Function for adding the task--
const add = async () => {
    const searchValue = inputBox.value;
    // console.log(searchValue);

    if (!searchValue) {
        alert("Please enter the task!")
        return;
    }

    // Create the data object (field name must match the DB field name)
    let data = {
        task : searchValue
    };

    try {
        let response = await fetch("http://127.0.0.1:8000/add-task/" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"             // sending JSON data
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        // console.log("POST response:", result);
        alert("Task added successfully!");

        readTask([{ id:result.id, task:result.task}]);
        inputBox.value ="";
        // return;
    
    
    }  catch (error) {
        console.error("Error:", error);
        alert("Failed to add task.");
    }

};

// adding eventlistener on the add button
addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    add();
});

function readTask(tasks) {
    // Loop tasks
    tasks.forEach(taskItem => {
        // Creating wrapper for task and checkbox
        let taskWrapper = document.createElement("div");       // element created.
        taskWrapper.classList.add("task-row");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");               // .classList.add("classname") =  this adds the class name to an element...
        checkbox.setAttribute("data-id", taskItem.id);
            
        // task text
        let p = document.createElement("p");                   // element created.
        p.classList.add("task");                               // .classList.add("classname") =  this adds the class name to an element...
        p.textContent = taskItem.task;                         // giving text to that element.

        // Adding task + checkbox in taskWrapper(div)
        taskWrapper.appendChild(checkbox);                     // element added to the div.
        taskWrapper.appendChild(p);                            // element added to the div.
            
        //Adding wrapper div in contentContainer div
        contentContainer.appendChild(taskWrapper);
        contentContainer.style.display = "block";
    })
}


// Function for reading the task--
const read = async () => {
    try {
        let response = await fetch("http://127.0.0.1:8000/add-task/");
        if (!response.ok) throw new Error(`HTTP error! Status : ${response.status}`);
        // console.log(response);
        let data = await response.json();                    // array of objects
        // console.log(data);
        if (data.length > 0 ) {
            readTask(data);
        } else {
            alert("No tasks found!");
        }

        // console.log(data);
    } catch(error) {
        console.error("Error :",error);
        alert("Failed to fetch the task.");
    }
}

// adding eventlistener on the read button
readBtn.addEventListener("click", (e) => {
    e.preventDefault();
    read();
});


// Function for deleting the task--
const deleteItem = async () => {
    try {
        // 1.Selecting every selected checkbox--
        const selectedCheckboxes = document.querySelectorAll('.task-checkbox:checked');

        if (selectedCheckboxes.length === 0) {
            alert("Please select atleast one task to delete");
            return;
        }

        // 2. Looping through all the selected checkboxes--
        for(let checkbox of selectedCheckboxes) {
            const id = checkbox.dataset.id            // backend id

            // 3. API call for deleting--
            const response = await fetch(`http://127.0.0.1:8000/deleteupdate-task/${id}/`, {
                method: "DELETE"
            });

            if (!response.ok) {
                alert(`Failed to delete task with id: ${id}`);
                continue;    // skip this task
            }

            // 4. Removing task from UI--
            checkbox.parentElement.remove();
        }

        alert("Selected task deleted successfully!");
    } catch (error) {
        console.log("Error deleting task : ", error);
        alert("Something went wrong with deleting task!");
    }
};

// adding eventlistener on the delete button
deleteBtn.addEventListener("click", (e) => {
    e.preventDefault();
    deleteItem();
});




// Function for updating the task--

let currentEditId = null;    // store selected task id.

const updateItem = async () => {
    const selected = document.querySelectorAll('.task-checkbox:checked');

    // 1. Checking only one checkbox is selected--
    if (selected.length !== 1) {
        alert("Please select exactly one task to update!");
        return;
    }

    const checkbox = selected[0];
    const taskTextEl = checkbox.parentElement.querySelector(".task");

    // 2. If no edit is in progress, start editing--
    if (!currentEditId) {
        currentEditId = checkbox.dataset.id   // store backend id
        inputBox.value = taskTextEl.textContent;   // pre-fill input
        inputBox.focus();
        return; 
    }

    // 3. If alredy editing, send update request--
    const newText = inputBox.value.trim();
    if (!newText) {
        alert("Please enter updated task text!");
        return;
    }

    try {
        const res = await fetch(`http://127.0.0.1:8000/deleteupdate-task/${currentEditId}/`, {
            method: "PUT",
            headers: { "Content-Type" : "application/json" },
            body: JSON.stringify({ task: newText })
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Update task in UI--
        taskTextEl.textContent = newText;

        // Reset edit mode--
        currentEditId = null;
        inputBox.value = "";
        checkbox.checked = false;

        alert("Task updated successfully");
    } catch (err) {
        console.error(err);
        alert("Failed to update task");
    }
}

// adding eventlistener on the update button
updateBtn.addEventListener("click", (e) => {
    e.preventDefault();
    updateItem();
});