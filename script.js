const input = document.querySelector("input");

const createdButton = document.querySelector(".add-btn");
console.log(input, createdButton);
const ul = document.querySelector("ul");
createdButton.addEventListener("click", function() {
    const groceryName = input.value;
    // create  li


    console.log(input.value);

    const li = document.createElement("li");


    li.textContent = groceryName;
    ul.appendChild(li) 
    input.value = " ";
    
})



