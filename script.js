const form = document.getElementById("form");
const title1 = document.getElementById("title");
const amount1 = document.getElementById("amount");
const select = document.getElementById("tran_type");
const date = document.getElementById("date");
const tran_Btn = document.getElementById("tran_Btn");
const cancelEdit = document.getElementById("cancelEdit");

const tran_container = document.getElementById("tran_history");
const total_expenses = document.getElementById("total_expenses");
const total_income = document.getElementById("total_income");
const balance = document.getElementById("Balance");

const search = document.getElementById("search");
const fil_tran = document.getElementById("fil_type");
const canvas = document.getElementById("incomeExpenseChart");

let transactions = [];
let editingId = null;
let mychart = null;


// Currency formatting
function formatCurrency(value) {
    return new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        minimumFractionDigits: 2
    }).format(value);
}


// Escape user input before inserting it into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// Combined search and type filtering
function applyFilters() {
    const search_input = search.value.trim().toLowerCase();
    const tr_type = fil_tran.value;

    const filtered = transactions.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(search_input);
        const matchesType = tr_type === "all" || item.type === tr_type;

        return matchesSearch && matchesType;
    });

    displayTransactions(filtered);
}

search.addEventListener("input", applyFilters);
fil_tran.addEventListener("change", applyFilters);


// Add or update transaction
form.addEventListener("submit", event => {
    event.preventDefault();

    const transactionData = {
        title: title1.value.trim(),
        amount: Number(amount1.value),
        type: select.value,
        date: date.value
    };

    if (!transactionData.title || transactionData.amount <= 0 ||
        !Number.isFinite(transactionData.amount) ||
        !transactionData.type || !transactionData.date) {
        return;
    }

    if (editingId === null) {
        transactions.push({
            id: crypto.randomUUID(),
            ...transactionData
        });
    } else {
        const existing = transactions.find(item => item.id === editingId);

        if (existing) {
            Object.assign(existing, transactionData);
        }
    }

    finishEditing();
    form.reset();

    saveTransactions();
    refreshUI();
});


// Render transaction history
function displayTransactions(data) {

    if (data.length === 0) {
        tran_container.innerHTML = `
            <div class="py-14 px-4 text-center">
                <div class="mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                    <svg class="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 5h16v14H4zM8 9h8m-8 4h5"/>
                    </svg>
                </div>
                <h3 class="font-semibold text-slate-700">No transactions found</h3>
                <p class="text-sm text-slate-400 mt-1">Add a transaction or adjust your search.</p>
            </div>
        `;
        return;
    }

    let html = "";

    for (let i = 0; i < data.length; i++) {

        const item = data[i];
        const isIncome = item.type === "income";

        const safeTitle = escapeHTML(item.title);
        const safeDate = escapeHTML(item.date);
        const safeId = escapeHTML(item.id);

        const dateFormatted = item.date
            ? new Date(item.date + "T00:00:00").toLocaleDateString("en-NP", {
                year: "numeric",
                month: "short",
                day: "numeric"
            })
            : "";

        html += `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 hover:bg-slate-50 transition-colors">

                <div class="flex items-center gap-4 min-w-0">

                    <div class="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center
                        ${isIncome ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}">

                        ${isIncome
                            ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m-7 7 7-7 7 7"/>
                               </svg>`
                            : `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14m7-7-7 7-7-7"/>
                               </svg>`
                        }

                    </div>

                    <div class="min-w-0">
                        <h3 class="font-semibold text-slate-800 truncate">${safeTitle}</h3>
                        <div class="flex flex-wrap items-center gap-2 mt-1">
                            <span class="text-xs text-slate-400">${dateFormatted}</span>
                            <span class="text-slate-300">·</span>
                            <span class="text-xs font-medium rounded-full px-2 py-0.5
                                ${isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}">
                                ${isIncome ? "Income" : "Expense"}
                            </span>
                        </div>
                    </div>

                </div>

                <div class="flex items-center justify-between sm:justify-end gap-5">

                    <p class="font-bold text-sm sm:text-base whitespace-nowrap
                        ${isIncome ? "text-emerald-600" : "text-rose-600"}">
                        ${isIncome ? "+" : "-"}${formatCurrency(item.amount)}
                    </p>

                    <div class="flex items-center gap-2">

                        <button type="button"
                            class="edit-btn p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                            data-id="${safeId}" aria-label="Edit transaction" title="Edit">

                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m16 4 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>
                            </svg>

                        </button>

                        <button type="button"
                            class="delete-btn p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            data-id="${safeId}" aria-label="Delete transaction" title="Delete">

                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18m-2 0-1 14H6L5 6m4 0V4h6v2m-5 4v6m4-6v6"/>
                            </svg>

                        </button>

                    </div>
                </div>
            </div>
        `;
    }

    tran_container.innerHTML = html;
}


// One event listener for edit and delete buttons
tran_container.addEventListener("click", event => {

    const editingBtn = event.target.closest(".edit-btn");

    if (editingBtn) {
        const id = editingBtn.dataset.id;

        const user_value = transactions.find(item => item.id === id);

        if (!user_value) return;

        editingId = id;

        title1.value = user_value.title;
        amount1.value = user_value.amount;
        select.value = user_value.type;
        date.value = user_value.date;

        tran_Btn.textContent = "Update Transaction";
        cancelEdit.classList.remove("hidden");

        document.getElementById("form_div").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }

    const deleteBtn = event.target.closest(".delete-btn");

    if (deleteBtn) {
        deleteTransaction(deleteBtn.dataset.id);
    }

});


// Cancel editing
cancelEdit.addEventListener("click", () => {
    finishEditing();
    form.reset();
});

function finishEditing() {
    editingId = null;
    tran_Btn.textContent = "Add Transaction";
    cancelEdit.classList.add("hidden");
}


// Dashboard calculations
function updateDashboard() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((acc, item) => acc + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((acc, item) => acc + item.amount, 0);

    const remaining = income - expenses;

    total_income.textContent = formatCurrency(income);
    total_expenses.textContent = formatCurrency(expenses);
    balance.textContent = formatCurrency(remaining);

    balance.classList.toggle("text-rose-400", remaining < 0);
    balance.classList.toggle("text-white", remaining >= 0);
}


// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(item => item.id !== id);

    if (editingId === id) {
        finishEditing();
        form.reset();
    }

    saveTransactions();
    refreshUI();
}


// Save transactions
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}


// Load transactions
function loadTransactions() {

    try {
        const saved_data = JSON.parse(localStorage.getItem("transactions"));

        transactions = Array.isArray(saved_data) ? saved_data : [];

    } catch (error) {
        console.error("Could not load transactions:", error);
        transactions = [];
    }

}


// Update Chart.js
function updateChart() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((acc, item) => acc + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((acc, item) => acc + item.amount, 0);

    const data = {
        labels: ["Income", "Expenses"],
        datasets: [{
            label: "Income and Expenses",
            data: [income, expenses],
            backgroundColor: [
                "rgb(16, 185, 129)",
                "rgb(244, 63, 94)"
            ],
            borderWidth: 0,
            borderRadius: 6,
            barThickness: 55
        }]
    };

    if (mychart) {

        mychart.data = data;
        mychart.update();

    } else {

        mychart = new Chart(canvas, {
            type: "bar",
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        },
                        grid: {
                            color: "#f1f5f9"
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

    }
}


// Refresh all UI components
function refreshUI() {
    applyFilters();
    updateDashboard();
    updateChart();
}


// Initialize application
loadTransactions();
refreshUI();
