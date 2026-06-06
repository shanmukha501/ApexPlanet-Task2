// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    if(name === "" || email === ""){

        alert("Please fill all fields");

        e.preventDefault();

    }
    else{

        alert("Form Submitted Successfully");

    }

});


// To Do List

function addTask(){

    let input =
    document.getElementById("taskInput");

    let task =
    input.value;

    if(task === ""){

        alert("Enter a task");

        return;

    }

    let li =
    document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn"
        onclick="removeTask(this)">
        Delete
        </button>
    `;

    document
    .getElementById("taskList")
    .appendChild(li);

    input.value = "";
}

function removeTask(button){

    button.parentElement.remove();

}