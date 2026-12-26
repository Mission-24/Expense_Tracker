# Expense Tracker

A responsive personal finance dashboard built using **HTML, JavaScript, and Tailwind CSS**. This application helps users track their income and expenses, monitor their balance, and visualize their financial activity through interactive charts.

## Features

- **Add Transactions:** Add income and expense records with a title, amount, type, and date.
- **Edit Transactions:** Update existing transaction details.
- **Delete Transactions:** Remove transactions from the history.
- **Dashboard Overview:** View total income, total expenses, and current balance.
- **Search Transactions:** Find transactions by title.
- **Filter Transactions:** Filter records by income, expenses, or view all transactions.
- **Interactive Charts:** Visualize income and expenses using Chart.js.
- **Local Storage:** Automatically save transactions in the browser so data remains available after refreshing or reopening the application.
- **Responsive Design:** Access the dashboard on desktop, tablet, and mobile devices.

## Technologies Used

- **HTML5** – Application structure.
- **JavaScript (ES6+)** – Application logic and dynamic functionality.
- **Tailwind CSS** – Responsive user interface and styling.
- **Chart.js** – Interactive financial charts.
- **Local Storage API** – Persistent browser-based data storage.

## How to Run Locally

1. Clone the repository:

   ```bash
   git clone    https://github.com/Mission-24/Expense_Tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd expense-tracker
   ```

3. Open the project using VS Code or another code editor.

4. Run the application using a local development server, such as the VS Code Live Server extension.

   Alternatively, if Python is installed:

   ```bash
   python3 -m http.server 8000
   ```

5. Open your browser and visit:

   ```text
   http://localhost:8000
   ```

## Project Structure

```text
Expense-Tracker/
│
├── index.html
├── script.js
└── README.md
```

## Data Storage

The application uses the browser's **Local Storage API** to save transaction records.

- Data persists after refreshing or reopening the browser.
- Data is stored locally in the browser.
- Transactions are not synchronized across different devices or browsers.
- Clearing browser storage may remove saved transactions.

## Future Improvements

- Export transaction history to CSV or PDF.
- Add monthly and yearly financial summaries.
- Introduce category-based transaction filtering.
- Add user authentication and cloud-based data synchronization.
- Include more detailed financial analytics.

## Learning Outcomes

This project helped me practice and improve my understanding of:

- DOM manipulation and event handling.
- Event delegation.
- JavaScript array methods such as `filter()`, `reduce()`, and `map()`.
- CRUD (Create, Read, Update, Delete) operations.
- Search and filtering logic.
- Local Storage and JSON data handling.
- Dynamic UI rendering.
- Chart.js integration.
- Responsive web design with Tailwind CSS.

---

**Author:** Mission-24

**Project:** Expense Tracker
