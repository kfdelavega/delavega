let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let currentEditIndex = null;
let showLimit = 5;
let budget = parseFloat(localStorage.getItem("budget")) || 0;

const tips = [
  "Track your expenses daily.",
  "Avoid impulse buying.",
  "Set a monthly budget and stick to it.",
  "Use cash instead of credit.",
  "List your needs vs wants.",
  "Cook at home instead of eating out.",
  "Review subscriptions you don’t use.",
  "Compare prices before buying.",
  "Avoid shopping when hungry.",
  "Save coins in a jar.",
  "Always shop with a list.",
  "Wait 24 hours before big purchases.",
  "Use reusable items instead of disposables.",
  "Set savings goals each month.",
  "Avoid online shopping when bored.",
  "Cancel unused memberships.",
  "Check for discounts or coupons.",
  "Avoid late fees by paying bills on time.",
  "Limit eating out to special occasions.",
  "Sell unused items for extra cash."
];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("budget").value = budget;
  document.getElementById("show-budget").innerText = budget.toFixed(2);
  showTip();
  renderExpenses();
  updateTotals();
});

function showTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  document.getElementById("daily-tip").innerText = tips[randomIndex];
}

function setBudget() {
  budget = parseFloat(document.getElementById("budget").value) || 0;
  localStorage.setItem("budget", budget);
  document.getElementById("show-budget").innerText = budget.toFixed(2);
  updateTotals();
}

function addExpense() {
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!date || !category || !desc || isNaN(amount)) {
    alert("Please fill all fields correctly.");
    return;
  }

  if (currentEditIndex !== null) {
    expenses[currentEditIndex] = { date, category, desc, amount };
    currentEditIndex = null;
  } else {
    expenses.push({ date, category, desc, amount });
  }

  saveToLocal();
  sortExpenses();
  clearInputs();
  renderExpenses();
  updateTotals();
}

function renderExpenses(filtered = expenses) {
  const list = document.getElementById("expense-list");
  list.innerHTML = "";

  const toShow = filtered.slice(0, showLimit);
  toShow.forEach((exp, index) => {
    const item = document.createElement("li");
    item.className = "expense-item";
    item.innerHTML = `
      <div>${exp.date}</div>
      <div>${exp.category}</div>
      <div>${exp.desc}</div>
      <div>₱${exp.amount.toFixed(2)}</div>
      <div>
        <button onclick="editExpense(${expenses.indexOf(exp)})">Edit</button>
        <button onclick="deleteExpense(${expenses.indexOf(exp)})">Delete</button>
      </div>
    `;
    list.appendChild(item);
  });

  document.getElementById("show-more").style.display = filtered.length > showLimit ? "block" : "none";
}

function editExpense(index) {
  const exp = expenses[index];
  const list = document.getElementById("expense-list");
  const item = document.createElement("li");
  item.className = "expense-item";
  item.innerHTML = `
    <input type="date" id="edit-date" value="${exp.date}" />
    <select id="edit-category">
      <option value="Food" ${exp.category === "Food" ? "selected" : ""}>Food</option>
      <option value="Transport" ${exp.category === "Transport" ? "selected" : ""}>Transport</option>
      <option value="Shopping" ${exp.category === "Shopping" ? "selected" : ""}>Shopping</option>
      <option value="Bills" ${exp.category === "Bills" ? "selected" : ""}>Bills</option>
      <option value="Others" ${exp.category === "Others" ? "selected" : ""}>Others</option>
    </select>
    <input type="text" id="edit-desc" value="${exp.desc}" />
    <input type="number" id="edit-amount" value="${exp.amount}" />
    <div>
      <button onclick="saveEdit(${index})">Save</button>
      <button onclick="renderExpenses()">Cancel</button>
    </div>
  `;
  const items = list.querySelectorAll("li");
  list.replaceChild(item, items[index]);
}

function saveEdit(index) {
  const date = document.getElementById("edit-date").value;
  const category = document.getElementById("edit-category").value;
  const desc = document.getElementById("edit-desc").value;
  const amount = parseFloat(document.getElementById("edit-amount").value);

  if (!date || !category || !desc || isNaN(amount)) {
    alert("Please fill all fields correctly.");
    return;
  }

  expenses[index] = { date, category, desc, amount };
  saveToLocal();
  sortExpenses();
  renderExpenses();
  updateTotals();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveToLocal();
  renderExpenses();
  updateTotals();
}

function clearInputs() {
  document.getElementById("date").value = "";
  document.getElementById("category").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
}

function updateTotals() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - total;

  document.getElementById("total").innerText = total.toFixed(2);
  document.getElementById("remaining").innerText = remaining.toFixed(2);
}

function filterExpenses(category) {
  const filterDate = document.getElementById("filter-date").value;

  let filtered = expenses;

  if (filterDate) {
    filtered = filtered.filter(e => e.date === filterDate);
  }

  if (category !== "All") {
    filtered = filtered.filter(e => e.category === category);
  }

  renderExpenses(filtered);
}

function filterByDate() {
  const selectedCategory = document.getElementById("filter-category").value;
  filterExpenses(selectedCategory);
}

function showMoreExpenses() {
  showLimit += 5;
  renderExpenses();
}

function sortExpenses() {
  expenses.sort((a, b) => new Date(a.date) - new Date(b.date));
}

function saveToLocal() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}
