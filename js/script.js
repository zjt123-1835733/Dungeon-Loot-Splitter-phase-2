"use strict";

// The loot array and party size are the source of truth. Nothing is calculated
// from the screen; the screen is always rebuilt from this array.
const loot = [];

const partySize = document.getElementById("partySize");
const lootName = document.getElementById("lootName");
const lootValue = document.getElementById("lootValue");
const lootQuantity = document.getElementById("lootQuantity");
const addLootBtn = document.getElementById("addLootBtn");
const splitLootBtn = document.getElementById("splitLootBtn");
const lootRows = document.getElementById("lootRows");
const lootTable = document.getElementById("lootTable");
const totalRow = document.getElementById("totalRow");
const totalLoot = document.getElementById("totalLoot");
const splitResults = document.getElementById("splitResults");
const splitTotalLoot = document.getElementById("splitTotalLoot");
const lootPerMember = document.getElementById("lootPerMember");
const noLootMessage = document.getElementById("noLootMessage");
const lootMessage = document.getElementById("lootMessage");
const partyMessage = document.getElementById("partyMessage");

function addLoot() {
  const name = lootName.value.trim();
  const value = Number(lootValue.value);
  const quantity = Number(lootQuantity.value);

  if (name === "") {
    lootMessage.textContent = "Enter a loot name.";
    return;
  }
  if (lootValue.value.trim() === "" || Number.isNaN(value) || value < 0) {
    lootMessage.textContent = "Loot value must be a number of zero or higher.";
    return;
  }
  if (Number.isNaN(quantity) || quantity < 1) {
    lootMessage.textContent = "Quantity must be at least 1.";
    return;
  }

  loot.push({ name: name, value: value, quantity: Math.floor(quantity) });

  lootMessage.textContent = "";
  lootName.value = "";
  lootValue.value = "";
  lootQuantity.value = "1";
  lootName.focus();
  updateUI();
}

function removeLoot(index) {
  loot.splice(index, 1);
  updateUI();
}

// Single place where state is read and the whole interface is rebuilt.
function updateUI() {
  const rawSize = partySize.value.trim();
  const sizeNumber = Number(rawSize);
  const partyValid = rawSize !== "" && !Number.isNaN(sizeNumber) && sizeNumber >= 1;
  const size = partyValid ? Math.floor(sizeNumber) : 0;
  const hasLoot = loot.length > 0;

  let total = 0;
  for (let i = 0; i < loot.length; i++) {
    total += loot[i].value * loot[i].quantity;
  }

  lootRows.innerHTML = "";
  for (let i = 0; i < loot.length; i++) {
    const row = document.createElement("div");
    row.className = "loot-row";

    const nameCell = document.createElement("div");
    nameCell.className = "loot-cell";
    nameCell.textContent = loot[i].name;

    const valueCell = document.createElement("div");
    valueCell.className = "loot-cell";
    valueCell.textContent = loot[i].value.toFixed(2);

    const quantityCell = document.createElement("div");
    quantityCell.className = "loot-cell";
    quantityCell.textContent = loot[i].quantity;

    const actionCell = document.createElement("div");
    actionCell.className = "loot-cell";
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    // let binds i per row, so each button removes its own item.
    removeBtn.addEventListener("click", function () {
      removeLoot(i);
    });
    actionCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(valueCell);
    row.appendChild(quantityCell);
    row.appendChild(actionCell);
    lootRows.appendChild(row);
  }

  totalLoot.textContent = total.toFixed(2);
  splitTotalLoot.textContent = total.toFixed(2);
  lootPerMember.textContent = (partyValid ? total / size : 0).toFixed(2);

  partyMessage.textContent = partyValid ? "" : "Party size must be 1 or greater.";

  noLootMessage.classList.toggle("hidden", hasLoot);
  lootTable.classList.toggle("hidden", !hasLoot);
  totalRow.classList.toggle("hidden", !hasLoot);

  const stateValid = hasLoot && partyValid;
  splitResults.classList.toggle("hidden", !stateValid);
  splitLootBtn.disabled = !stateValid;
}

// The button is kept for instruction only; the math already lives in updateUI.
function splitLoot() {
  updateUI();
}

addLootBtn.addEventListener("click", addLoot);
splitLootBtn.addEventListener("click", splitLoot);
partySize.addEventListener("input", updateUI);

updateUI();
