// let userInput = document.getElementById("userInput");
// let toDoList = document.getElementById("listItem");
// let listButton = document.getElementById("button");
//
// listButton.addEventListener("click", addInputToToDoList);
//
// function addInputToToDoList() {
//     let inputValue = userInput.value;
//     let listItem = document.createElement("li")
//     listItem.innerHTML = inputValue;
//     toDoList.appendChild(listItem);
// }
//
// function createDeleteButton() {
//     let deleteButton = document.createElement("button");
//     deleteButton.innerHTML = "Delete";
//
//     deleteButton.addEventListener("click", deleteItem);
// }
//
// function deleteItem() {
//     for (let i = 0; i < toDoList.children.length; i++) {
//
//     }
// }
//

let ourForm = document.getElementById("ourForm");
let ourField = document.getElementById("ourField");
let ourList = document.getElementById("ourList");

ourForm.addEventListener("submit", (e) => {
    e.preventDefault();
    createItem(ourField.value);
})

function createItem(x){
    let ourHTML = `<li>${x} <button onclick="deleteItem(this)">Delete</button></li>`;
    ourList.insertAdjacentHTML("beforeend", ourHTML);
    ourField.value = "";
    ourField.focus(); //focus method is used to remove your input when submitted.
}

function deleteItem(elementToDelete){
    elementToDelete.parentElement.remove();
}