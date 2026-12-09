const itemForm = document.querySelector(".item-form");
// console.log("itemForm", itemForm);

const itemInput = document.querySelector("#item-input");
// console.log("#itemInput", itemInput);

const itemCount = document.querySelector(".item-count");
// console.log("itemCount", itemCount);

const shoppingList = document.querySelector(".shopping-list");
// console.log("shoppingList", shoppingList);

const clearButton = document.querySelector(".clear-button");
// console.log("clearButton", clearButton);

itemForm.addEventListener("submit", event => {
    event.preventDefault();
    console.log(itemInput.value);
if (itemInput.value === "") {
    return
}else{
const newLi = document.createElement ("li");
newLi.textContent = itemInput.value;
shoppingList.appendChild(newLi);
itemInput.value = "";
updateCount();
} 

});

function updateCount() {
    const nbArticles = shoppingList.querySelectorAll("li").length;
    console.log(nbArticles);
    itemCount.textContent = nbArticles <= 1 ? nbArticles + " article " : nbArticles + " articles ";
console.log(itemCount);
}

