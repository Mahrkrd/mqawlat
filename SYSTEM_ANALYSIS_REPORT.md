# DILWAR MANAGEMENT SYSTEM — FULL SYSTEM ANALYSIS REPORT

> **Purpose:** This report is a complete blueprint of the existing Laravel 8 management system ("Gomerk MS"). It is intended to be consumed by an AI tool to recreate the project from scratch using **Laravel 13+ with Inertia.js and React** as the frontend, with modern architecture and advanced features.

---

## TABLE OF CONTENTS

1. [System Overview](#1-system-overview)
2. [Technology Stack (Current)](#2-technology-stack-current)
3. [Database Schema & Models](#3-database-schema--models)
4. [Seeders](#4-seeders)
5. [Authentication & Authorization](#5-authentication--authorization)
6. [Routes](#6-routes)
7. [Controllers](#7-controllers)
8. [Livewire Components (Business Logic)](#8-livewire-components-business-logic)
9. [Views & UI Structure](#9-views--ui-structure)
10. [Middleware](#10-middleware)
11. [Mail & Scheduled Tasks](#11-mail--scheduled-tasks)
12. [Exports](#12-exports)
13. [Configuration](#13-configuration)
14. [Dependencies](#14-dependencies)
15. [Known Issues & Technical Debt](#15-known-issues--technical-debt)
16. [Upgrade Recommendations](#16-upgrade-recommendations)

---

## 1. SYSTEM OVERVIEW

**Application Name:** Gomerk Management System (Dilwar Management System)
**Domain:** Customs Clearance & Export Services Management
**Language:** Arabic (RTL interface), English backend
**Timezone:** Asia/Baghdad

### Core Business Features

| Feature                    | Description                                                             |
| -------------------------- | ----------------------------------------------------------------------- |
| **Multi-Client System**    | Multiple clients (companies) with separate logins and data isolation    |
| **Customer Management**    | CRUD for customers linked to clients, with balances and representatives |
| **Invoice Management**     | Detailed customs clearance invoices with 11+ fee categories             |
| **Expense Tracking**       | Expense management with categories and multi-currency support           |
| **Transaction Management** | Financial transactions (deposits/withdrawals) with multi-currency       |
| **Customer Portal**        | Separate read-only portal for customers to view their data              |
| **Financial Reporting**    | Dashboard with date-range filtered financial summaries (USD & IQD)      |
| **PDF Generation**         | Invoice and transaction PDF printing with custom headers/stamps         |
| **Excel Export**           | Export expenses and transactions to Excel with Arabic headers           |
| **Weekly Email Reports**   | Automated weekly email with expense and transaction Excel attachments   |
| **User Management**        | Admin users with permission levels and avatar uploads                   |
| **Client Settings**        | Customizable invoice headers, stamps, and login credentials             |

### Two Portals

1. **Admin Portal** (`/`) — Full CRUD for all entities, reporting, settings
2. **Customer Portal** (`/customer/dashboard`) — Read-only view of invoices, expenses, transactions for logged-in customers

---

## 2. TECHNOLOGY STACK (CURRENT)

| Layer            | Technology                                                                                                                        | Version            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| **Framework**    | Laravel                                                                                                                           | 8.75               |
| **PHP**          | PHP                                                                                                                               | ^7.3 / ^8.0        |
| **Frontend**     | Blade Templates + Livewire                                                                                                        | Livewire 2.12      |
| **CSS**          | Bootstrap 5 (RTL)                                                                                                                 | —                  |
| **JS Libraries** | jQuery, Alpine.js (via Livewire), Select2, FilePond, SweetAlert2, Toastr, jQuery Confirm, MetisMenu, SimpleBaR, Perfect ScrollBar |
| **Database**     | MySQL                                                                                                                             | utf8mb4_unicode_ci |
| **PDF**          | DomPDF                                                                                                                            | —                  |
| **Excel**        | rap2hpoutre/fast-excel                                                                                                            | 5.6                |
| **API Auth**     | Laravel Sanctum                                                                                                                   | 2.11               |
| **Build Tool**   | Laravel Mix                                                                                                                       | 6.0                |
| **Mail**         | SMTP (configurable)                                                                                                               | —                  |

---

## 3. DATABASE SCHEMA & MODELS

### 3.1 Entity-Relationship Diagram

```
┌──────────┐     ┌────────────┐     ┌──────────────────────┐
│  clients │────<│  customers │────<│      invoices        │
│          │     │            │     │ (customs clearance)  │
│          │     │            │     └──────────┬───────────┘
│          │     │            │────<│      transactions     │
│          │     │            │     └──────────────────────┘
│          │     │            │────<│      expensives       │
│          │     └────────────┘     └──────────┬───────────┘
│          │                                    │
│          │────<│  expensive_categories │───────┘
│          │     └──────────────────────┘
└──────────┘
      │
      └────<│  currencies │────< invoices, expensives, transactions
             └────────────┘

┌──────────────────┐
│ transaction_types │────< transactions
└──────────────────┘

┌───────┐
│ users │  (admin users, independent)
└───────┘
```

### 3.2 Table Definitions

#### `users` — Admin Users

| Column            | Type         | Constraints        | Notes             |
| ----------------- | ------------ | ------------------ | ----------------- |
| id                | BIGINT       | PK, Auto Increment |                   |
| name              | VARCHAR(255) | NOT NULL           |                   |
| email             | VARCHAR(255) | UNIQUE             |                   |
| email_verified_at | TIMESTAMP    | NULLABLE           |                   |
| password          | VARCHAR(255) | NULLABLE           |                   |
| remember_token    | VARCHAR(100) | NULLABLE           |                   |
| api_token         | VARCHAR(100) | NULLABLE           | Sanctum           |
| img               | VARCHAR(120) | NULLABLE           | Avatar image path |
| permesion         | VARCHAR(30)  | NULLABLE           | "admin" or "user" |
| created_at        | TIMESTAMP    |                    |                   |
| updated_at        | TIMESTAMP    |                    |                   |

**Model:** `App\Models\User`

- **Fillable:** name, email, password, img, permesion
- **Hidden:** password, remember_token
- **Casts:** email_verified_at → datetime
- **Traits:** HasApiTokens, HasFactory, Notifiable
- **Relationships:** None

---

#### `clients` — Client Companies

| Column           | Type         | Constraints        | Notes                               |
| ---------------- | ------------ | ------------------ | ----------------------------------- |
| id               | BIGINT       | PK, Auto Increment |                                     |
| name             | VARCHAR(120) | NOT NULL           |                                     |
| phone            | VARCHAR(60)  | NULLABLE           |                                     |
| email            | VARCHAR(60)  | NULLABLE           |                                     |
| address          | VARCHAR(220) | NULLABLE           |                                     |
| login_email      | VARCHAR(60)  | NULLABLE           | Client login email                  |
| login_password   | VARCHAR(60)  | NULLABLE           | Client login password (PLAIN TEXT!) |
| report_header_bg | VARCHAR(120) | NULLABLE           | Invoice header background image     |
| report_stamp     | VARCHAR(220) | NULLABLE           | Invoice stamp image                 |
| created_at       | TIMESTAMP    |                    |                                     |
| updated_at       | TIMESTAMP    |                    |                                     |
| deleted_at       | TIMESTAMP    | NULLABLE           | Soft delete                         |

**Model:** `App\Models\Client`

- **Fillable:** name, phone, address, email, login_email, login_password, report_header_bg, report_stamp, updated_at, deleted_at
- **Relationships:** None explicitly defined (should have hasMany for customers, invoices, expenses, transactions)
- **Note:** Passwords stored in plain text — MUST be hashed in new system

---

#### `currencies` — Currency Types

| Column     | Type        | Constraints        | Notes              |
| ---------- | ----------- | ------------------ | ------------------ |
| id         | BIGINT      | PK, Auto Increment |                    |
| name       | VARCHAR(30) | NOT NULL           | e.g., "IQD", "USD" |
| rate       | FLOAT       |                    | Exchange rate      |
| created_at | TIMESTAMP   |                    |                    |
| updated_at | TIMESTAMP   |                    |                    |
| deleted_at | TIMESTAMP   | NULLABLE           | Soft delete        |

**Model:** `App\Models\Currency`

- **Fillable:** name, rate, created_by, updated_at
- **Relationships:** None defined

---

#### `customers` — Client's Customers

| Column         | Type          | Constraints        | Notes                                  |
| -------------- | ------------- | ------------------ | -------------------------------------- |
| id             | BIGINT        | PK, Auto Increment |                                        |
| name           | VARCHAR(120)  | NOT NULL           |                                        |
| phone          | VARCHAR(60)   | NULLABLE           |                                        |
| address        | VARCHAR(60)   | NULLABLE           |                                        |
| rep            | VARCHAR(120)  | NULLABLE           | Representative name                    |
| client_id      | BIGINT        | FK → clients(id)   | Owner client                           |
| balance        | DECIMAL(10,0) | NULLABLE           | Current balance                        |
| login_email    | VARCHAR(60)   | NULLABLE           | Customer portal login                  |
| login_password | VARCHAR(60)   | NULLABLE           | Customer portal password (PLAIN TEXT!) |
| created_at     | TIMESTAMP     |                    |                                        |
| updated_at     | TIMESTAMP     |                    |                                        |
| deleted_at     | TIMESTAMP     | NULLABLE           | Soft delete                            |

**Model:** `App\Models\Customer`

- **Extends:** Authenticatable (for customer portal auth guard)
- **Fillable:** name, phone, address, rep, client_id, balance, login_email, login_password, updated_at, deleted_at
- **Relationships:**
  - `invoices()` → hasMany(Invoice::class, 'client_id', 'id')

---

#### `expensive_categories` — Expense Categories

| Column     | Type         | Constraints                | Notes         |
| ---------- | ------------ | -------------------------- | ------------- |
| id         | BIGINT       | PK, Auto Increment         |               |
| client_id  | BIGINT       | FK → clients(id), NULLABLE |               |
| name       | VARCHAR(200) | NOT NULL                   | Category name |
| created_at | TIMESTAMP    |                            |               |
| updated_at | TIMESTAMP    |                            |               |
| deleted_at | TIMESTAMP    | NULLABLE                   | Soft delete   |

**Model:** `App\Models\ExpensiveCategorie`

- **Fillable:** name, client_id, updated_at, deleted_at
- **Relationships:** None explicitly defined

---

#### `expensives` — Expenses

| Column        | Type          | Constraints                   | Notes               |
| ------------- | ------------- | ----------------------------- | ------------------- |
| id            | BIGINT        | PK, Auto Increment            |                     |
| title         | VARCHAR(200)  | NULLABLE                      | Expense description |
| cat_id        | BIGINT        | FK → expensive_categories(id) |                     |
| amount        | DECIMAL(10,0) | NOT NULL                      |                     |
| date          | DATE          | NULLABLE                      |                     |
| note          | VARCHAR(200)  | NULLABLE                      |                     |
| client_id     | BIGINT        | FK → clients(id)              |                     |
| currencies_id | BIGINT        | FK → currencies(id)           |                     |
| customer_id   | BIGINT        | FK → customers(id)            |                     |
| created_at    | TIMESTAMP     |                               |                     |
| updated_at    | TIMESTAMP     |                               |                     |
| deleted_at    | TIMESTAMP     | NULLABLE                      | Soft delete         |

**Model:** `App\Models\Expensive`

- **Fillable:** cat_id, title, currencies_id, amount, date, note, client_id, customer_id, updated_at, deleted_at
- **Relationships:**
  - `Categorie()` → belongsTo(ExpensiveCategorie::class, 'cat_id', 'id')
  - `currency()` → belongsTo(Currency::class, 'currencies_id', 'id')
  - `customer()` → belongsTo(Customer::class, 'customer_id', 'id')

---

#### `invoices` — Customs Clearance Invoices

| Column                    | Type          | Constraints                   | Notes                             |
| ------------------------- | ------------- | ----------------------------- | --------------------------------- |
| id                        | BIGINT        | PK, Auto Increment            |                                   |
| client_id                 | BIGINT        | FK → clients(id)              |                                   |
| company_id                | BIGINT        | UNSIGNED, NULLABLE            | FK → customers(id)                |
| ref                       | VARCHAR(120)  |                               | Reference number (auto-generated) |
| date                      | DATE          | NULLABLE                      |                                   |
| company_rep               | VARCHAR(120)  | NULLABLE                      | Company representative            |
| driver_name               | VARCHAR(120)  | NULLABLE                      |                                   |
| car_plate                 | VARCHAR(60)   | NULLABLE                      | Car plate number                  |
| manifest_number           | VARCHAR(60)   | NULLABLE                      |                                   |
| product_type              | VARCHAR(120)  | NULLABLE                      |                                   |
| details_customs_fee       | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_export_price      | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_declaration_fee   | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_cost_of_worker    | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_sgs               | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_discovery_cost    | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_name_change       | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_discovery_tasreha | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_other_expense     | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_customs_penalty   | DECIMAL(10,0) | NULLABLE                      |                                   |
| details_dp                | DECIMAL(10,0) | NULLABLE                      |                                   |
| total_price               | DECIMAL(10,0) | NULLABLE                      | Sum of all detail fees            |
| currencies_id             | BIGINT        | FK → currencies(id), NULLABLE |                                   |
| payment_status            | VARCHAR(30)   | NOT NULL                      | "Paid" or "Unpaid"                |
| created_at                | TIMESTAMP     |                               |                                   |
| updated_at                | TIMESTAMP     |                               |                                   |
| deleted_at                | TIMESTAMP     | NULLABLE                      | Soft delete                       |

**Model:** `App\Models\Invoice`

- **Fillable:** client_id, company_id, ref, date, company_rep, driver_name, car_plate, manifest_number, product_type, details_customs_fee, details_export_price, details_declaration_fee, details_cost_of_worker, details_sgs, details_discovery_cost, details_name_change, details_discovery_tasreha, details_other_expense, details_customs_penalty, details_dp, total_price, payment_status, updated_at, deleted_at, currencies_id
- **Relationships:**
  - `Customer()` → belongsTo(Customer::class, 'company_id', 'id') with select(['id', 'name', 'phone', 'address'])

---

#### `transaction_types` — Transaction Type Definitions

| Column     | Type        | Constraints        | Notes                         |
| ---------- | ----------- | ------------------ | ----------------------------- |
| id         | BIGINT      | PK, Auto Increment |                               |
| name       | VARCHAR(60) | NOT NULL           | e.g., "Deposit", "Withdrawal" |
| operation  | VARCHAR(10) | NULLABLE           | "+" or "-"                    |
| created_at | TIMESTAMP   |                    |                               |
| updated_at | TIMESTAMP   |                    |                               |
| deleted_at | TIMESTAMP   | NULLABLE           | Soft delete                   |

**Model:** `App\Models\TransactionType`

- **Fillable:** name, operation, updated_at, deleted_at
- **Relationships:** None defined

---

#### `transactions` — Financial Transactions

| Column              | Type          | Constraints                  | Notes                    |
| ------------------- | ------------- | ---------------------------- | ------------------------ |
| id                  | BIGINT        | PK, Auto Increment           |                          |
| ref                 | VARCHAR(60)   |                              | Auto-generated reference |
| client_id           | BIGINT        | FK → clients(id)             |                          |
| cus_id              | BIGINT        | FK → customers(id), NULLABLE |                          |
| invoice_id          | BIGINT        | FK → invoices(id), NULLABLE  |                          |
| transaction_date    | DATE          | NULLABLE                     |                          |
| transaction_type_id | BIGINT        | FK → transaction_types(id)   |                          |
| currencies_id       | BIGINT        | FK → currencies(id)          |                          |
| amount              | DECIMAL(10,0) | NOT NULL                     |                          |
| created_at          | TIMESTAMP     |                              |                          |
| updated_at          | TIMESTAMP     |                              |                          |
| deleted_at          | TIMESTAMP     | NULLABLE                     | Soft delete              |

**Model:** `App\Models\Transaction`

- **Fillable:** ref, client_id, cus_id, invoice_id, currencies_id, transaction_date, transaction_type_id, amount, updated_at, deleted_at
- **Relationships:**
  - `type()` → belongsTo(TransactionType::class, 'transaction_type_id', 'id')
  - `currency()` → belongsTo(Currency::class, 'currencies_id', 'id')
  - `customer()` → belongsTo(Customer::class, 'cus_id', 'id')

---

### 3.3 Relationships Summary

```
clients (1) ──→ (many) customers
clients (1) ──→ (many) invoices
clients (1) ──→ (many) expensives
clients (1) ──→ (many) transactions
clients (1) ──→ (many) expensive_categories

customers (1) ──→ (many) invoices (via company_id)
customers (1) ──→ (many) expensives (via customer_id)
customers (1) ──→ (many) transactions (via cus_id)

invoices (1) ──→ (many) transactions (via invoice_id)

expensive_categories (1) ──→ (many) expensives (via cat_id)

currencies (1) ──→ (many) invoices (via currencies_id)
currencies (1) ──→ (many) expensives (via currencies_id)
currencies (1) ──→ (many) transactions (via currencies_id)

transaction_types (1) ──→ (many) transactions (via transaction_type_id)
```

---

## 4. SEEDERS

### Current State: **EMPTY**

The `DatabaseSeeder.php` contains no active seeding logic (factory call is commented out).

### Required Seed Data (from SQL dump and migrations)

| Table               | Seed Data                                                          |
| ------------------- | ------------------------------------------------------------------ |
| `clients`           | 1 record: name="dilwar", login_email/login_password set            |
| `currencies`        | 2 records: "IQD" (rate=0), "USD" (rate=0)                          |
| `transaction_types` | 2 records: "Deposit" (operation="+"), "Withdrawal" (operation="-") |
| `users`             | At least 1 admin user needed                                       |

### Recommended Seeders for New Project

```
ClientSeeder        → Default client
CurrencySeeder      → IQD, USD (and more)
TransactionTypeSeeder → Deposit, Withdrawal
UserSeeder          → Default admin user
ExpenseCategorySeeder → Common expense categories
```

---

## 5. AUTHENTICATION & AUTHORIZATION

### Auth Guards

| Guard      | Driver  | Provider | Model               | Usage                                                                       |
| ---------- | ------- | -------- | ------------------- | --------------------------------------------------------------------------- |
| `web`      | session | users    | App\Models\User     | Admin panel (NOT ACTUALLY USED — session-based custom auth is used instead) |
| `customer` | session | customer | App\Models\Customer | Customer portal                                                             |

### Current Auth Flow (Admin):

1. User visits `/login`
2. POST to `/UserLogin` → `UserController@login`
3. Controller queries `Client` model by `login_email` and `login_password` (PLAIN TEXT comparison)
4. Sets session: `userID`, `userName`
5. `isLogged` middleware checks `session('userID')` on protected routes

### Current Auth Flow (Customer):

1. Customer visits `/customer/Login`
2. POST to `/customer/Login` → `CustomerController@login`
3. Controller queries `Customer` model by `login_email` and `login_password` (PLAIN TEXT comparison)
4. Also uses `Auth::guard('customer')` for session authentication
5. Sets session: `CustomerID`, `CustomerName`

### Authorization:

- `isAdmin` middleware checks `session('userPermesion') == 'admin'`
- No role-based access control or policies defined
- Data isolation by `client_id` in session

### CRITICAL SECURITY ISSUES:

1. **Passwords stored in plain text** in both `clients` and `customers` tables
2. **No password hashing** — comparison is raw string match
3. **Session-based custom auth** instead of Laravel's built-in auth system
4. **No RBAC** — only simple "admin"/"user" permission string

---

## 6. ROUTES

### 6.1 Public Routes (No Auth)

| Method | URI               | Handler                                | Name                     |
| ------ | ----------------- | -------------------------------------- | ------------------------ |
| GET    | `/login`          | Closure → view('login')                | `Login`                  |
| POST   | `/UserLogin`      | UserController@login                   | `UserLogin`              |
| GET    | `/Login`          | Closure → view('login')                | `login`                  |
| GET    | `/customer/Login` | Closure → view('CustomerPortal.login') | `customer.login`         |
| POST   | `/customer/Login` | CustomerController@login               | `customer.customerlogin` |

### 6.2 Admin Protected Routes (Middleware: `isLogged`)

| Method | URI                      | Handler                            | Name               |
| ------ | ------------------------ | ---------------------------------- | ------------------ |
| GET    | `/`                      | DashboardController@index          | `Dashboard`        |
| GET    | `/UserLogout`            | UserController@logout              | `UserLogout`       |
| GET    | `/Invoices`              | Closure → view                     | `Invoices`         |
| GET    | `/InvoiceCreate`         | InvoiceController@create           | `InvoiceCreate`    |
| POST   | `/InvoiceStore`          | InvoiceController@store            | `InvoiceStore`     |
| GET    | `/InvoiceEdit/{id}`      | InvoiceController@edit             | `InvoiceEdit`      |
| POST   | `/InvoiceUpdate/{id}`    | InvoiceController@update           | `InvoiceUpdate`    |
| GET    | `/Invoice/{id}`          | InvoiceController@show             | `InvoiceView`      |
| GET    | `/InvoicesPrint/{id}`    | InvoiceController@print            | `InvoicesPrint`    |
| GET    | `/TransactionPrint/{id}` | InvoiceController@transactionPrint | `TransactionPrint` |
| GET    | `/Customers`             | Closure → view                     | `Customers`        |
| GET    | `/Customer/{id}`         | Closure → view with cusId          | `CustomerShow`     |
| GET    | `/getCustomer`           | Closure → JSON customers           | `getCustomer`      |
| GET    | `/ExpCategories`         | Closure → view                     | `ExpCategories`    |
| GET    | `/Expensive`             | Closure → view                     | `Expensive`        |
| GET    | `/Report`                | Closure → view                     | `Report`           |
| GET    | `/Settings`              | Closure → view                     | `Settings`         |

### 6.3 Customer Portal Routes (Middleware: `auth:customer`)

| Method | URI                   | Handler                  | Name             |
| ------ | --------------------- | ------------------------ | ---------------- |
| GET    | `/customer/dashboard` | CustomerController@index | `customer.index` |

### 6.4 API Routes (Middleware: `auth:sanctum`)

| Method | URI         | Handler             | Name |
| ------ | ----------- | ------------------- | ---- |
| GET    | `/api/user` | Closure → auth user | —    |

---

## 7. CONTROLLERS

### 7.1 UserController

**File:** `app/Http/Controllers/UserController.php`

| Method                | Purpose      | Details                                                                         |
| --------------------- | ------------ | ------------------------------------------------------------------------------- |
| `login(Request $req)` | Admin login  | Validates email+password, queries Client model, sets session (userID, userName) |
| `logout()`            | Admin logout | Clears session, redirects to Dashboard                                          |

**Validation:**

- email: required, email, max:60
- password: required

---

### 7.2 DashboardController

**File:** `app/Http/Controllers/DashboardController.php`

| Method                    | Purpose        | Details                                              |
| ------------------------- | -------------- | ---------------------------------------------------- |
| `index(Request $request)` | Main dashboard | Date-range financial summary with USD/IQD breakdowns |

**Query Parameters:** `from` (start date), `to` (end date)

**Calculates:**

- Total expenses (USD & IQD)
- Total withdrawals (USD & IQD)
- Total deposits/paid (USD & IQD)

**Filters:** All queries filtered by `client_id = session('userID')` and `whereNull('deleted_at')`

---

### 7.3 InvoiceController

**File:** `app/Http/Controllers/InvoiceController.php`

| Method                            | Purpose                | Details                                                                                |
| --------------------------------- | ---------------------- | -------------------------------------------------------------------------------------- |
| `create()`                        | Show create form       | Returns view with customer list                                                        |
| `store(Request $req)`             | Save new invoice       | Validates companyId, auto-generates ref number, calculates total from 11 detail fields |
| `edit($id)`                       | Show edit form         | Loads invoice with auth check (client_id match)                                        |
| `update(Request $req, $id)`       | Update invoice         | Same validation and calculation as store                                               |
| `show($id)`                       | View invoice           | Read-only display                                                                      |
| `print($id)`                      | Generate PDF           | Uses DomPDF, zero margins, streams with timestamp filename                             |
| `transactionPrint($id)`           | Transaction PDF        | Similar PDF generation for transactions                                                |
| `getNumberOrder($table, $prefix)` | (Private) Generate ref | Creates sequential reference numbers like "INV-0001"                                   |

**Invoice Detail Fields (11 fee components):**

1. customs_fee
2. export_price
3. declaration_fee
4. cost_of_worker
5. sgs
6. discovery_cost
7. name_change
8. discovery_tasreha
9. other_expense
10. customs_penalty
11. dp

**Total Price:** Sum of all 11 detail fields

---

### 7.4 CustomerController

**File:** `app/Http/Controllers/CustomerController.php`

| Method                | Purpose                   | Details                                                      |
| --------------------- | ------------------------- | ------------------------------------------------------------ |
| `index()`             | Customer portal dashboard | Shows invoices, transactions, totals for logged-in customer  |
| `login(Request $req)` | Customer login            | Validates, authenticates via guard('customer'), sets session |
| `logout()`            | Customer logout           | Clears session, redirects                                    |

---

### 7.5 ExportController

**File:** `app/Http/Controllers/ExportController.php`

| Method                  | Purpose                      | Details                                   |
| ----------------------- | ---------------------------- | ----------------------------------------- |
| `expensive()`           | Export expenses to Excel     | Arabic headers, FastExcel library         |
| `transaction()`         | Export transactions to Excel | Arabic headers, FastExcel library         |
| `sendEmailWithReport()` | Email weekly reports         | Generates both exports, attaches to email |

---

## 8. LIVEWIRE COMPONENTS (BUSINESS LOGIC)

### 8.1 Customer/Index — Customer CRUD

**File:** `app/Http/Livewire/Customer/Index.php`

| Method      | Purpose          | Validation                                            |
| ----------- | ---------------- | ----------------------------------------------------- |
| `create()`  | Create customer  | name (required), phone (required)                     |
| `edit($id)` | Load for editing | —                                                     |
| `update()`  | Update customer  | name (required), phone (required)                     |
| `delete()`  | Soft delete      | Sets deleted_at                                       |
| `render()`  | Paginated list   | Search by name/phone, sortable, filtered by client_id |

**Features:** Pagination (10/25/50), search, sort toggle, toast notifications, modal events

---

### 8.2 Customer/Show — Customer Detail (Expenses + Transactions)

**File:** `app/Http/Livewire/Customer/Show.php`

| Method                | Purpose                           | Validation                                |
| --------------------- | --------------------------------- | ----------------------------------------- |
| `create()`            | Create expense                    | title, catId, currency, amount (required) |
| `edit($id)`           | Load expense for editing          | —                                         |
| `update()`            | Update expense                    | title, catId, currency, amount (required) |
| `delete()`            | Soft delete expense               | —                                         |
| `editStatus($id)`     | Load invoice status               | —                                         |
| `updateStatus()`      | Update invoice payment status     | —                                         |
| `transaction()`       | Create deposit/withdrawal         | trAmount, trAction (required)             |
| `deleteTransaction()` | Soft delete transaction           | —                                         |
| `exportExpensive()`   | Export expenses to Excel          | —                                         |
| `exportTransaction()` | Export transactions to Excel      | —                                         |
| `setView($val)`       | Toggle expenses/transactions view | —                                         |
| `render()`            | Paginated data + financial totals | USD & IQD breakdowns                      |

**Financial Calculations:**

- Total Expenses (USD/IQD)
- Total Withdrawals (USD/IQD)
- Total Paid/Deposits (USD/IQD)
- Total Unpaid = TotalPrice - TotalPaid

---

### 8.3 Customer/Settings — Client Profile Settings

**File:** `app/Http/Livewire/Customer/Settings.php`

| Method     | Purpose              | Features                                                              |
| ---------- | -------------------- | --------------------------------------------------------------------- |
| `mount()`  | Load client settings | Populates all form fields                                             |
| `update()` | Save settings        | Handles file uploads (invoice header BG + stamp), updates credentials |

**File Upload:** Stores to `public/images/clients/{userID}/` with timestamped unique names

---

### 8.4 CustomerPortal/Show — Customer Portal View (Read-Only)

**File:** `app/Http/Livewire/CustomerPortal/Show.php`

| Method                | Purpose                           |
| --------------------- | --------------------------------- |
| `mount()`             | Sets customer ID from session     |
| `setView($val)`       | Toggle expenses/transactions view |
| `exportExpensive()`   | Export expenses to Excel          |
| `exportTransaction()` | Export transactions to Excel      |
| `render()`            | Paginated data + financial totals |

**Key Difference:** READ-ONLY — no create/edit/delete methods. Customers cannot modify data.

---

### 8.5 Expensive/Category — Expense Category CRUD

**File:** `app/Http/Livewire/Expensive/Category.php`

| Method      | Purpose          | Validation                        |
| ----------- | ---------------- | --------------------------------- |
| `create()`  | Create category  | name (required)                   |
| `edit($id)` | Load for editing | —                                 |
| `update()`  | Update category  | name (required)                   |
| `delete()`  | Soft delete      | —                                 |
| `render()`  | Paginated list   | Filtered by client_id, searchable |

---

### 8.6 Expensive/Index — Company Expenses CRUD

**File:** `app/Http/Livewire/Expensive/Index.php`

| Method              | Purpose          | Validation                         |
| ------------------- | ---------------- | ---------------------------------- |
| `create()`          | Create expense   | catId, currency, amount (required) |
| `edit($id)`         | Load for editing | —                                  |
| `update()`          | Update expense   | catId, currency, amount (required) |
| `delete()`          | Soft delete      | —                                  |
| `exportExpensive()` | Export to Excel  | —                                  |
| `render()`          | Paginated list   | Search by category, amount, date   |

---

### 8.7 Invoices/Index — Invoice List with CRUD

**File:** `app/Http/Livewire/Invoices/Index.php`

| Method            | Purpose                                     | Validation                         |
| ----------------- | ------------------------------------------- | ---------------------------------- |
| `create()`        | Create invoice (with optional new customer) | custId, totalPrice, qty (required) |
| `edit($id)`       | Load for editing                            | —                                  |
| `update()`        | Update invoice                              | custId, totalPrice, qty (required) |
| `editStatus($id)` | Load payment status                         | —                                  |
| `updateStatus()`  | Update payment status                       | —                                  |
| `delete()`        | Soft delete                                 | —                                  |
| `editUSD()`       | Load USD exchange rate                      | —                                  |
| `saveUSD()`       | Update USD rate                             | usd (required)                     |
| `render()`        | Paginated list                              | Search by customer/ref/status      |

**Special Feature:** Inline customer creation (custId = "New")

---

### 8.8 Report/Index — Financial Reporting

**File:** `app/Http/Livewire/Report/Index.php`

| Method     | Purpose                     |
| ---------- | --------------------------- |
| `mount()`  | Sets dates to today         |
| `render()` | Date-range financial totals |

**Report Metrics:** Total Orders, Total Price, Total Cost, Total Expenses

---

### 8.9 Users/Index — User Management

**File:** `app/Http/Livewire/Users/Index.php`

| Method      | Purpose          | Validation                                  |
| ----------- | ---------------- | ------------------------------------------- |
| `create()`  | Create user      | name, email, password, permesion (required) |
| `edit($id)` | Load for editing | —                                           |
| `update()`  | Update user      | name, email, password, permesion (required) |
| `delete()`  | HARD delete user | ⚠️ Not soft delete                          |
| `render()`  | List all users   | —                                           |

**Image Upload:** Avatar stored to `public/images/User/`, default: "default.png"

---

## 9. VIEWS & UI STRUCTURE

### 9.1 Layout System

| Layout          | Path                                                      | Purpose                       |
| --------------- | --------------------------------------------------------- | ----------------------------- |
| Admin Layout    | `resources/views/layouts/app.blade.php`                   | Master layout for admin panel |
| Admin Header    | `resources/views/layouts/header.blade.php`                | Top navigation bar            |
| Admin Sidebar   | `resources/views/layouts/nav.blade.php`                   | Sidebar navigation (Arabic)   |
| Customer Layout | `resources/views/CustomerPortal/layouts/app.blade.php`    | Customer portal master layout |
| Customer Header | `resources/views/CustomerPortal/layouts/header.blade.php` | Customer portal header        |
| Customer Nav    | `resources/views/CustomerPortal/layouts/nav.blade.php`    | Customer portal sidebar       |

### 9.2 Admin Panel Pages

| Page               | View File                                             | Livewire Component      |
| ------------------ | ----------------------------------------------------- | ----------------------- |
| Login              | `resources/views/login.blade.php`                     | None (plain Blade)      |
| Dashboard          | `resources/views/index.blade.php`                     | None (controller data)  |
| Customers List     | `resources/views/Customers/index.blade.php`           | `customer.index`        |
| Customer Detail    | `resources/views/Customers/show.blade.php`            | `customer.show`         |
| Settings           | `resources/views/Customers/settings.blade.php`        | `customer.settings`     |
| Expenses List      | `resources/views/Expensive/index.blade.php`           | `expensive.index`       |
| Expense Categories | `resources/views/Expensive/category.blade.php`        | `expensive.category`    |
| Invoices List      | `resources/views/Invoices/index.blade.php`            | `invoices.index`        |
| Invoice Create     | `resources/views/Invoices/create.blade.php`           | None (plain Blade form) |
| Invoice Edit       | `resources/views/Invoices/edit.blade.php`             | None (plain Blade form) |
| Invoice View       | `resources/views/Invoices/view.blade.php`             | None (plain Blade)      |
| Invoice Print      | `resources/views/Invoices/print.blade.php`            | None (PDF template)     |
| Transaction Print  | `resources/views/Invoices/transactionPrint.blade.php` | None (PDF template)     |
| Report             | `resources/views/report.blade.php`                    | `report.index`          |
| Users              | `resources/views/Users/index.blade.php`               | `users.index`           |

### 9.3 Customer Portal Pages

| Page      | View File                                                  | Livewire Component     |
| --------- | ---------------------------------------------------------- | ---------------------- |
| Login     | `resources/views/CustomerPortal/login.blade.php`           | None                   |
| Dashboard | `resources/views/CustomerPortal/customerProfile.blade.php` | `customer-portal.show` |

### 9.4 Email Templates

| Template      | Path                                             | Purpose                       |
| ------------- | ------------------------------------------------ | ----------------------------- |
| Weekly Report | `resources/views/emails/weekly_report.blade.php` | Weekly financial report email |

### 9.5 Admin Sidebar Navigation (Arabic RTL)

```
├── لوحة التحكم (Dashboard)          → route('Dashboard')
├── مصروفات (Expenses)               → route('Expensive')
├── العملاء (Customers)               → route('Customers')
└── اعدادات (Settings) [dropdown]
    ├── الإعدادات العامة (General Settings) → route('Settings')
    └── فئات المصاريف (Expense Categories)  → route('ExpCategories')
```

### 9.6 UI Components & Patterns

| Component            | Library                      | Usage                                  |
| -------------------- | ---------------------------- | -------------------------------------- |
| Data Tables          | Custom Livewire              | Paginated, searchable, sortable tables |
| Modals               | Bootstrap 5                  | Create/Edit/Delete confirmations       |
| File Uploads         | FilePond                     | User avatars, invoice images, stamps   |
| Toast Notifications  | Toastr                       | Success/error messages                 |
| Confirmation Dialogs | jQuery Confirm / SweetAlert2 | Delete confirmations                   |
| Dropdowns            | Select2                      | Customer selection in invoice forms    |
| Sidebar              | MetisMenu + SimpleBaR        | Collapsible navigation                 |
| Scrollbar            | Perfect ScrollBar            | Custom scrollbars                      |
| Loading              | Pace.js                      | Page loading indicator                 |

---

## 10. MIDDLEWARE

### Custom Middleware

| Name       | Class                          | Logic                                                                       |
| ---------- | ------------------------------ | --------------------------------------------------------------------------- |
| `isLogged` | `App\Http\Middleware\IsLogged` | Checks `session('userID')` exists, redirects to Login if not                |
| `isAdmin`  | `App\Http\Middleware\IsAdmin`  | Checks `session('userPermesion') == 'admin'`, redirects to Dashboard if not |

### Standard Laravel Middleware (registered in Kernel.php)

| Middleware                       | Purpose                   |
| -------------------------------- | ------------------------- |
| TrustProxies                     | Proxy header handling     |
| HandleCors                       | CORS (Fruitcake)          |
| PreventRequestsDuringMaintenance | Maintenance mode          |
| ValidatePostSize                 | POST size limit           |
| TrimStrings                      | Input whitespace trimming |
| ConvertEmptyStringsToNull        | Empty→null conversion     |
| EncryptCookies                   | Cookie encryption         |
| VerifyCsrfToken                  | CSRF protection           |

### Middleware Groups

| Group | Middlewares                                                                                      |
| ----- | ------------------------------------------------------------------------------------------------ |
| `web` | EncryptCookies, AddQueuedCookies, StartSession, ShareErrors, VerifyCsrfToken, SubstituteBindings |
| `api` | throttle:api, SubstituteBindings                                                                 |

---

## 11. MAIL & SCHEDULED TASKS

### WeeklyReportMail

**File:** `app/Mail/WeeklyReportMail.php`

| Property    | Details                                  |
| ----------- | ---------------------------------------- |
| Subject     | "Weekly Report"                          |
| Template    | `emails.weekly_report`                   |
| Attachments | 2 Excel files (expenses + transactions)  |
| Recipient   | Hardcoded: `mohammad.ehssan46@gmail.com` |

### Scheduled Commands

**File:** `app/Console/Kernel.php`

| Command         | Schedule                  | Purpose                                |
| --------------- | ------------------------- | -------------------------------------- |
| `report:weekly` | Weekly, Thursday at 16:00 | Generates and emails financial reports |

### SendWeeklyReport Command

**File:** `app/Console/Commands/SendWeeklyReport.php`

| Step | Action                                                                       |
| ---- | ---------------------------------------------------------------------------- |
| 1    | Query all non-deleted expenses with joins to categories, currencies, clients |
| 2    | Export to Excel with Arabic column headers                                   |
| 3    | Query all non-deleted transactions with joins to currencies, clients         |
| 4    | Export to Excel with Arabic column headers                                   |
| 5    | Save files to `storage/app/public/export/` with timestamped names            |
| 6    | Send email with both files attached using WeeklyReportMail                   |

---

## 12. EXPORTS

### Excel Export (FastExcel)

**Export Columns — Expenses:**
| Arabic Header | English Meaning | Source |
|--------------|-----------------|--------|
| معرف | ID | expense.id |
| عميل | Customer | client.name (via customer) |
| مصروفات | Expenses | expense.title |
| الفئة | Category | category.name |
| عملة | Currency | currency.name |
| المبلغ | Amount | expense.amount |
| التاريخ | Date | expense.date |
| تم الإنشاء في | Created At | expense.created_at |
| ملاحظة | Note | expense.note |

**Export Columns — Transactions:**
| Arabic Header | English Meaning | Source |
|--------------|-----------------|--------|
| رقم المعاملة | Transaction Ref | transaction.ref |
| عميل | Customer | client.name (via customer) |
| المبلغ | Amount | transaction.amount |
| عملة | Currency | currency.name |
| العملیة | Operation | "Deposit" or "Withdraw" |
| تم الإنشاء في | Created At | transaction.created_at |

### PDF Export (DomPDF)

**Invoice PDF:**

- Custom header background image from client settings
- Table with all 11 fee detail fields
- Total price calculation
- Custom stamp from client settings
- Signature area

**Transaction PDF:**

- Same structure as invoice PDF
- Transaction-specific data

---

## 13. CONFIGURATION

### Key Config Values

| Config                 | Value                           | Notes                              |
| ---------------------- | ------------------------------- | ---------------------------------- |
| **Timezone**           | Asia/Baghdad                    |                                    |
| **Locale**             | en                              | UI is Arabic but locale is English |
| **Database**           | MySQL                           | utf8mb4_unicode_ci, strict mode    |
| **Auth Guards**        | web (User), customer (Customer) | Dual auth system                   |
| **Livewire Layout**    | layouts.app                     |                                    |
| **Livewire Namespace** | App\Http\Livewire               |                                    |
| **PDF Mode**           | utf-8                           | A4 format, fullpage display        |
| **Mail**               | SMTP                            | Configurable via .env              |
| **CORS**               | fruitcake/laravel-cors          |                                    |
| **API Auth**           | Sanctum                         | Token-based for API routes         |
| **Rate Limit**         | 60/min per user                 | API only                           |

---

## 14. DEPENDENCIES

### PHP/Composer (Production)

| Package                | Version | Purpose                  |
| ---------------------- | ------- | ------------------------ |
| laravel/framework      | ^8.75   | Core framework           |
| laravel/sanctum        | ^2.11   | API token authentication |
| laravel/tinker         | ^2.5    | Interactive REPL         |
| livewire/livewire      | ^2.12   | Reactive UI components   |
| fruitcake/laravel-cors | ^2.0    | CORS handling            |
| guzzlehttp/guzzle      | ^7.5    | HTTP client              |
| rap2hpoutre/fast-excel | ^5.6    | Excel exports            |

### PHP/Composer (Dev)

| Package              | Version | Purpose              |
| -------------------- | ------- | -------------------- |
| facade/ignition      | ^2.5    | Error page           |
| fakerphp/faker       | ^1.9.1  | Test data            |
| laravel/sail         | ^1.0.1  | Docker               |
| mockery/mockery      | ^1.4.4  | Mocking              |
| nunomaduro/collision | ^5.10   | CLI error formatting |
| phpunit/phpunit      | ^9.5.10 | Testing              |

### NPM (Frontend)

| Package     | Version  | Purpose        |
| ----------- | -------- | -------------- |
| laravel-mix | ^6.0.6   | Build tool     |
| axios       | ^0.21    | HTTP requests  |
| lodash      | ^4.17.19 | Utilities      |
| postcss     | ^8.1.14  | CSS processing |

---

## 15. KNOWN ISSUES & TECHNICAL DEBT

### Critical Security Issues

| Issue                     | Severity    | Details                                                                 |
| ------------------------- | ----------- | ----------------------------------------------------------------------- |
| **Plain text passwords**  | 🔴 CRITICAL | `clients.login_password` and `customers.login_password` stored unhashed |
| **No password hashing**   | 🔴 CRITICAL | Login compares raw strings instead of using bcrypt/Hash                 |
| **Custom session auth**   | 🟡 HIGH     | Uses raw session instead of Laravel's built-in auth for admin portal    |
| **No input sanitization** | 🟡 HIGH     | Some controller methods lack proper validation                          |
| **Hardcoded email**       | 🟡 MEDIUM   | Weekly report recipient hardcoded in controller                         |

### Architectural Issues

| Issue                          | Details                                                               |
| ------------------------------ | --------------------------------------------------------------------- |
| **Class naming**               | `ExpensiveExport.php` contains class `UsersExport` (mismatch)         |
| **Naming convention**          | "Expensive" should be "Expense" throughout the codebase               |
| **Inconsistent relationships** | Some models missing inverse relationships                             |
| **No model events**            | Balance calculations done manually, not via observers                 |
| **No form requests**           | Validation done inline in controllers/components                      |
| **Mixed auth patterns**        | Admin uses raw session, Customer uses Laravel guard                   |
| **No API**                     | All routes are web-based, no proper REST API                          |
| **DECIMAL(10,0)**              | Financial amounts stored as integers (no decimal places)              |
| **Soft delete manual**         | Uses `whereNull('deleted_at')` instead of Laravel's SoftDeletes trait |
| **No tests**                   | No unit or feature tests written                                      |
| **No authorization policies**  | Only simple admin/user permission                                     |

### UI/UX Issues

| Issue                    | Details                                           |
| ------------------------ | ------------------------------------------------- |
| **Mixed languages**      | Arabic UI labels with English code/data           |
| **No i18n**              | Hardcoded Arabic strings, no translation files    |
| **Bootstrap 5**          | No CSS framework consistency (inline styles used) |
| **jQuery dependency**    | Heavy jQuery usage alongside Livewire/Alpine      |
| **No responsive design** | Desktop-first, limited mobile support             |

---

## 16. UPGRADE RECOMMENDATIONS

### Target Stack

| Layer         | Current            | Target                                  |
| ------------- | ------------------ | --------------------------------------- |
| **Framework** | Laravel 8          | **Laravel 11+**                         |
| **PHP**       | 7.3/8.0            | **PHP 8.2+**                            |
| **Frontend**  | Blade + Livewire 2 | **Inertia.js + React 18**               |
| **CSS**       | Bootstrap 5        | **Tailwind CSS 3**                      |
| **Build**     | Laravel Mix        | **Vite**                                |
| **Auth**      | Custom session     | **Laravel Breeze/Fortify with Inertia** |
| **Types**     | JavaScript         | **TypeScript**                          |

### Architecture Improvements

1. **Authentication:** Use Laravel Breeze with Inertia scaffold, implement proper password hashing (bcrypt), add 2FA
2. **Authorization:** Add Spatie Laravel Permission for role-based access control
3. **API:** Build proper REST API with Laravel API Resources for any mobile/external integration
4. **Validation:** Use Form Request classes instead of inline validation
5. **Models:** Add proper SoftDeletes trait, define all inverse relationships, add Observers for balance calculations
6. **Database:** Use DECIMAL(15,2) for financial amounts, add proper indexes
7. **i18n:** Implement Laravel localization with Arabic + English + Kurdish support
8. **Testing:** Add comprehensive PHPUnit + Pest tests, feature tests for all CRUD operations
9. **Naming:** Rename "Expensive" to "Expense", fix all class/table naming inconsistencies
10. **Seeders:** Create proper seeder classes for all reference data
11. **Multi-tenancy:** Consider Spatie Laravel Multitenancy for proper client data isolation
12. **File Storage:** Use Laravel Storage (S3-compatible) instead of direct public uploads
13. **PDF:** Consider Laravel Snappy or Browsershot for better PDF rendering
14. **Excel:** Use Maatwebsite/Laravel-Excel v3 for more advanced exports
15. **Queues:** Queue email sending and export generation for better performance
16. **Notifications:** Use Laravel Notifications instead of direct Mail for weekly reports
17. **Real-time:** Add Laravel Echo + WebSockets for real-time dashboard updates
18. **React Components:** Build reusable components for DataTable, Modal, Form, Charts
19. **State Management:** Use React Context or Zustand for client-side state
20. **Charts:** Add Chart.js or Recharts for financial dashboards

### Inertia.js + React Page Structure

```
resources/js/
├── app.tsx                          # Inertia app entry point
├── types/                           # TypeScript interfaces
│   ├── index.d.ts
│   ├── models.ts                    # Client, Customer, Invoice, etc.
│   └── global.d.ts
├── Layouts/
│   ├── AdminLayout.tsx              # Admin panel layout (RTL)
│   ├── CustomerPortalLayout.tsx     # Customer portal layout
│   └── GuestLayout.tsx              # Login pages
├── Components/
│   ├── DataTable.tsx                # Reusable paginated table
│   ├── Modal.tsx                    # Reusable modal
│   ├── SearchInput.tsx              # Search with debounce
│   ├── CurrencyDisplay.tsx          # Format USD/IQD amounts
│   ├── FileUpload.tsx               # File upload component
│   ├── ConfirmDialog.tsx            # Delete confirmations
│   ├── StatCard.tsx                 # Dashboard stat cards
│   ├── DateRangePicker.tsx          # Date range selector
│   └── Toast.tsx                    # Toast notifications
├── Pages/
│   ├── Auth/
│   │   ├── Login.tsx                # Admin login
│   │   └── CustomerLogin.tsx        # Customer portal login
│   ├── Dashboard/
│   │   └── Index.tsx                # Main dashboard with financials
│   ├── Customers/
│   │   ├── Index.tsx                # Customer list (CRUD)
│   │   └── Show.tsx                 # Customer detail (expenses + transactions)
│   ├── Invoices/
│   │   ├── Index.tsx                # Invoice list
│   │   ├── Create.tsx               # Create invoice form
│   │   ├── Edit.tsx                 # Edit invoice form
│   │   └── Show.tsx                 # View invoice
│   ├── Expenses/
│   │   ├── Index.tsx                # Expense list (CRUD)
│   │   └── Categories/
│   │       └── Index.tsx            # Expense category CRUD
│   ├── Reports/
│   │   └── Index.tsx                # Financial reporting
│   ├── Settings/
│   │   └── Index.tsx                # Client settings
│   ├── Users/
│   │   └── Index.tsx                # User management
│   └── CustomerPortal/
│       └── Dashboard.tsx            # Customer read-only portal
└── Hooks/
    ├── useDataTable.ts              # Table state management
    ├── useCurrency.ts               # Currency formatting
    └── useConfirm.ts                # Confirmation dialogs
```

### Recommended Laravel Controller Structure (Inertia)

```
app/Http/Controllers/
├── Auth/
│   ├── LoginController.php
│   └── CustomerLoginController.php
├── DashboardController.php
├── CustomerController.php
├── InvoiceController.php
├── ExpenseController.php              # Renamed from "Expensive"
├── ExpenseCategoryController.php
├── TransactionController.php
├── ReportController.php
├── SettingsController.php
├── UserController.php
└── CustomerPortal/
    └── DashboardController.php
```

### Recommended Route Structure (Laravel 11)

```php
// Auth routes
Route::get('login', [LoginController::class, 'create'])->name('login');
Route::post('login', [LoginController::class, 'store']);
Route::post('logout', [LoginController::class, 'destroy'])->name('logout');

// Admin routes (auth middleware)
Route::middleware(['auth'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('customers', CustomerController::class);
    Route::resource('invoices', InvoiceController::class);
    Route::resource('expenses', ExpenseController::class);
    Route::resource('expense-categories', ExpenseCategoryController::class);
    Route::resource('transactions', TransactionController::class);
    Route::resource('users', UserController::class)->middleware('admin');

    Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
    Route::get('settings', [SettingsController::class, 'edit'])->name('settings.edit');
    Route::put('settings', [SettingsController::class, 'update'])->name('settings.update');

    // PDF/Export routes
    Route::get('invoices/{invoice}/print', [InvoiceController::class, 'print'])->name('invoices.print');
    Route::get('invoices/{invoice}/transaction-print', [InvoiceController::class, 'transactionPrint'])->name('invoices.transaction-print');
    Route::get('expenses/export', [ExpenseController::class, 'export'])->name('expenses.export');
    Route::get('transactions/export', [TransactionController::class, 'export'])->name('transactions.export');
});

// Customer portal routes
Route::prefix('portal')->name('portal.')->group(function () {
    Route::get('login', [CustomerLoginController::class, 'create'])->name('login');
    Route::post('login', [CustomerLoginController::class, 'store']);
    Route::post('logout', [CustomerLoginController::class, 'destroy'])->name('logout');

    Route::middleware(['auth:customer'])->group(function () {
        Route::get('dashboard', [PortalDashboardController::class, 'index'])->name('dashboard');
    });
});
```

---

## END OF REPORT

This report contains the complete analysis of the Dilwar Management System. Every model, controller, view, route, middleware, and configuration has been documented. Use this as the definitive blueprint to rebuild the system with Laravel 11+ / Inertia.js / React.
