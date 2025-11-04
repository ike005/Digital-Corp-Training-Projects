let newItemCounter = 1;
let ourList = document.getElementById('our-list');
let listItems = document.getElementById('our-list').getElementsByTagName("li");
let ourHeader = document.getElementById('our-header');
let ourButton = document.getElementById('our-button');

ourList.addEventListener("click", activateItem);

function activateItem(e){
    if(e.target.nodeName === "LI"){
        ourHeader.innerText = e.target.innerText;
        for (let i = 0; i < e.target.parentNode.children.length; i++) {
            e.target.parentNode.children[i].classList.remove("active");
        }
        e.target.classList.add("active");
    }
}

ourButton.addEventListener('click', createNewItem);

function createNewItem(){
    let newItem = document.createElement('li');
    newItem.innerText = 'New Item ' + newItemCounter;
    ourList.appendChild(newItem);
    newItemCounter++;
}