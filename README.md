# WearJe — Sportswear Store Admin Dashboard

WearJe is a responsive, frontend-only sportswear administration prototype. The interface uses a calm grey, white, charcoal and sage-green palette.

## Project files

- `index.html` — Admin login and account registration.
- `dashboard.html` — Store overview, inventory health, annual sales chart, monthly report and recent orders.
- `products.html` — Product inventory with add, edit, delete, search, category filter and CSV export.
- `orders.html` — Customer orders with create order, status updates, search, filtering and CSV export.
- `style.css` — Shared responsive styling.
- `script.js` — Login simulation, sample data, browser storage, reports and page interactions.

## How to run

1. Download and extract the `WearJe` project folder.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in Chrome, or use the VS Code Live Server extension.
4. Sign in with the demo account below, or use **Create account** to register another local admin account.

## Demo login

- Username: `admin`
- Password: `12345`

## Admin features

### Dashboard

- Live summary cards for total products, total orders, completed revenue and pending orders.
- Inventory health summary showing available units, low-stock products and out-of-stock products.
- Full-year 2026 mixed chart showing monthly completed sales (RM) and the number of orders received.
- A January–December monthly report showing orders received, completed orders and completed sales revenue.
- Export the annual report to CSV for spreadsheet analysis.
- Recent orders preview.

### Products

- 20 sample sportswear products across windbreakers, jackets, hoodies, shirts, ponchos, pants, shorts, sweaters and other activewear.
- Product sizes and colours, prices and stock quantities.
- Add, edit and delete products.
- Search products, filter by category and export the inventory to CSV.
- Automatic stock labels: In stock, Low stock and Out of stock.

### Orders

- 72 sample orders spread across all 12 months of 2026.
- Create a new order by selecting a product, entering the customer name and quantity, and choosing an order date.
- New orders are created with Pending status and reserve the selected quantity from available inventory.
- Cancelling a manually created order restores its reserved quantity; reopening a cancelled order checks stock availability.
- Update order status to Pending, Processing, Completed or Cancelled.
- Search orders, filter by status and export the order list to CSV.

## How the annual report is calculated

- **Orders received** counts every order with an order date in that month, regardless of status.
- **Completed orders** counts only orders marked Completed.
- **Sales revenue** is the sum of the totals for Completed orders only. Pending, Processing and Cancelled orders are excluded from sales revenue.
- The chart uses two scales: sales in RM and order count. This makes both measures readable in the same chart.

The supplied dataset is fictional sample data for demonstration and assignment purposes. Editing an order's status to Completed will update the dashboard revenue and monthly report automatically.

## Technologies

HTML5, CSS3, JavaScript, Bootstrap 5, Chart.js and browser `localStorage`.

## Important limitations

This is a **frontend-only demonstration**. It does not connect to a database, payment gateway, or real customer checkout. Product, order and demo account data are stored in the current browser using `localStorage`.

The login is simulated client-side authentication, not production security. Anyone with access to browser developer tools can inspect or modify local data, and the admin pages are not protected by a server. Do not use real passwords or confidential customer information. A production store would require a backend, database, server-side authentication and proper access controls.

## Reset sample data

To restore the original sample products and orders, clear this project's site data/local storage in the browser and reload `index.html`. The default demo data will be generated again.
