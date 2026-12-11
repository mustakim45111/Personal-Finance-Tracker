
const form = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Current date
document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-BD", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Currency formatter
function formatMoney(amount) {
    return new Intl.NumberFormat("en-BD", {
        style: "currency",
        currency: "BDT"
    }).format(amount);
}

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update Dashboard
function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;

    balanceElement.textContent = formatMoney(balance);
    incomeElement.textContent = formatMoney(income);
    expenseElement.textContent = formatMoney(expense);

    renderTransactions();
}

// Display Transactions
function renderTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet.</p>';
        return;
    }

    transactions.forEach(transaction => {

        const item = document.createElement("div");
        item.className = "transaction";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("p");
        title.textContent = transaction.description;

        const date = document.createElement("small");
        date.textContent = transaction.date;

        info.appendChild(title);
        info.appendChild(date);

        const right = document.createElement("div");

        const amount = document.createElement("span");
        amount.className = `amount ${transaction.type}`;

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = sign + formatMoney(transaction.amount);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        right.appendChild(amount);
        right.appendChild(deleteButton);

        item.appendChild(info);
        item.appendChild(right);

        transactionList.appendChild(item);

    });
}

// Add Transaction
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: crypto.randomUUID(),
        description: description,
        amount: amount,
        type: type,
        date: new Date().toLocaleDateString("en-BD")
    };

    transactions.unshift(transaction);

    saveTransactions();
    updateDashboard();

    form.reset();

});

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    updateDashboard();

}

// Initial Dashboard
updateDashboard();
