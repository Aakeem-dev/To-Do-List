const itemList = document.querySelector(".item-list");
const addItemBtn = document.getElementById("add-item");
const removeItemsBtn = document.getElementById('remove-items');


itemList.addEventListener('click', (event) => {
  const target = event.target;

  if (target.classList.contains('unchecked')) {
    const isChecked = target.classList.toggle("checked");
    target.textContent = isChecked ? "☑️" : "☐";
    return;
  }

  if (target.classList.contains('removal-button')) {
    target.parentElement.remove();
  }
});

function createListItem() {
  const item = document.createElement('li');

  const span = document.createElement("span");
  span.className = "item-text";
  span.textContent = "New Item";
  span.setAttribute("contenteditable", "plaintext-only");

  const checkbox = document.createElement("button");
  checkbox.className = "unchecked checkbox";
  checkbox.textContent = "☐";

  const removeBtn = document.createElement("button");
  removeBtn.className = "removal-button";
  removeBtn.textContent = "☒";

  item.append(span, checkbox, removeBtn);

  return { item, span };
}

addItemBtn.addEventListener('click', () => {
  const {item, span} = createListItem();
  itemList.append(item);
  
  span.focus();

  const range = document.createRange();
  range.selectNodeContents(span);
  const selection = window.getSelection();
  selection.setBaseAndExtent(span, 0, span, span.childNodes.length);
})

removeItemsBtn.addEventListener('click', () => {
  const checkboxBtns = itemList.querySelectorAll('.checkbox');
  const removalBtns = itemList.querySelectorAll('.removal-button');
  const isRemoveMode = removeItemsBtn.classList.toggle("active");
  removeItemsBtn.textContent = isRemoveMode ? "Done" : "Remove Items";
  checkboxBtns.forEach(btn => {
    btn.classList.toggle('hidden');
  });
   removalBtns.forEach(btn => {
    btn.classList.toggle("active-removal-button");
  });
  addItemBtn.classList.toggle('hidden');
})

