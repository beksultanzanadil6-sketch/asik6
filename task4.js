function addItem() {
  let list = document.getElementById("itemList");
  let newItem = document.createElement("li");
  newItem.textContent = "New Item";
  list.appendChild(newItem);
}

function removeItem() {
  let list = document.getElementById("itemList");
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
  }
}
