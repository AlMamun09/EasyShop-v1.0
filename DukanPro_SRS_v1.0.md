**DukanPro** | Software Requirements Specification 

**DukanPro** দো��কা�নম্যা��নেনজনেম্যান্টসি�নে�ম্যা 

## **Software Requirements Specification (SRS)** 

_Smart Shop Management for Bangladeshi SME Retailers_ 

|**Document Version**|1.0 — Initial Release|
|---|---|
|**Status**|Draft for Review|
|**Date**|June 2025|
|**Platform**|Web (PWA) → Android / iOS|
|**Database**|SQLite (local) + Google Drive backup|
|**Language**|Bengali + English (switchable)|
|**Target Market**|Bangladesh SME Retail<br>Shopkeepers|



## **CONFIDENTIAL — Internal Use Only** 

Confidential  |  v1.0  |  Page _1_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **Table of Contents** 

Confidential  |  v1.0  |  Page _2_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **1. Introduction** 

## **1.1 Purpose** 

This Software Requirements Specification (SRS) defines the complete functional and nonfunctional requirements for DukanPro — a shop management application designed for small and medium retail businesses in Bangladesh. The document serves as the authoritative reference for product development, QA testing, and stakeholder alignment. 

## **1.2 Project Overview** 

DukanPro is a fully offline-capable, Progressive Web App (PWA) that runs entirely in the browser using SQLite via WebAssembly (WASM). It requires no internet connection for daily operations. Data is persisted locally on the shopkeeper's device and backed up automatically and/or manually to their personal Google Drive. A native Android and iOS app will follow the web release as Phase 2. 

## **1.3 Product Vision** 

Replace paper notebooks, disconnected Excel sheets, and limited POS systems with a single, fast, beautiful, offline-first shop management tool that every **Vision** Bangladeshi shopkeeper — regardless of technical literacy — can use confidently every day. 

## **1.4 Scope** 

DukanPro v1.0 (MVP) covers the following functional domains: 

- Sales & Invoice Management 

- Inventory Management 

- Customer Management (including Baki/credit tracking) 

- Supplier Management 

- Accounting & Cash Book 

- Employee Management 

- Reports & Analytics 

- Multi-Store Support 

- Google Drive Backup (auto + manual) 

- WhatsApp Invoice Sharing 

- Bengali / English language switching 

## **1.5 Out of Scope (v1.0)** 

- Real-time bKash / Nagad / Rocket API integration (payment label tracking only) 

Confidential  |  v1.0  |  Page _3_ of _23_ 

**DukanPro** | Software Requirements Specification 

- Facebook Commerce integration (Phase 2) 

- AI/ML demand forecasting (Phase 2) 

- Voice-based entry in Bangla (Phase 2) 

- Full cloud database / server backend 

- iOS native app (Phase 2) 

## **1.6 Definitions & Abbreviations** 

|**Term / Acronym**|**Definition**|
|---|---|
|**Baki /ব�ক�**|Credit sale — goods given without immediate payment; customer owes the<br>amount|
|**PWA**|Progressive Web App — a web app installable on phone/desktop, works<br>offline|
|**WASM**|WebAssembly — allows SQLite to run natively inside the browser|
|**SQLite**|Lightweight embedded relational database stored as a single file on device|
|**MFS**|Mobile Financial Service (bKash, Nagad, Rocket)|
|**SKU**|Stock Keeping Unit — unique product identifier|
|**POS**|Point of Sale — the interface used to complete a sales transaction|
|**SRS**|Software Requirements Specification — this document|
|**MVP**|Minimum Viable Product — first production-ready release|
|**RBAC**|Role-Based Access Control — different permissions for<br>owner/manager/cashier|



Confidential  |  v1.0  |  Page _4_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **2. Overall Description** 

## **2.1 Target Users** 

|**User Role**|**Description**|**Primary Responsibilities**|
|---|---|---|
|**Owner /ম�ল��**|Shop owner, full access|Full system access, reports, settings,<br>multi-store management|
|Manager|Senior employee|Invoicing, inventory, customer/supplier<br>management|
|Cashier|Counter staff|Sales only — create invoices, view<br>products, collect payment|
|Viewer|Read-only access|View reports and stock levels; no<br>modifications|



## **2.2 Target Store Types** 

DukanPro uses a modular design. Features can be enabled or disabled per store type. Supported store types in v1.0: 

|**Retail**|**Specialty**|**Wholesale**|
|---|---|---|
|Grocery (<br>মস�দ��ক�ন)|Pharmacy (ফ�নমস�) — expiry<br>tracking enabled|Wholesale /আডত|
|Electronics shop|Cosmetics / Beauty|Hardware /সনমণ|
|Mobile / accessories|Fashion / Clothing|Multi-category general store|



## **2.3 Architecture Overview** 

DukanPro follows an offline-first, local-database architecture: 

|**Layer**|**Technology / Decision**|
|---|---|
|**Frontend**|Flutter Web (compiles to PWA); later Flutter Android/iOS from same<br>codebase|
|**Database**|SQLite via sqlite_wasm (WebAssembly) in browser; OPFS (Origin Private<br>File System) for persistence|
|**State Management**|Riverpod / Provider; local reactive state — no network calls required for<br>operations|
|**Backup**|Google Drive API v3 — OAuth2 login, upload/download .db file to user's own<br>Drive|
|**PDF Generation**|pdf package (Flutter) — invoice generation on-device|
|**WhatsApp Share**|Deep-link to wa.me with PDF attachment or pre-filled message text|



Confidential  |  v1.0  |  Page _5_ of _23_ 

**DukanPro** | Software Requirements Specification 

|**Barcode Scan**|flutter_barcode_scanner / mobile_scanner library|
|---|---|
|**Authentication**|Phone OTP (Firebase Auth) — for multi-device unlock; not required for solo<br>offline use|
|**Thermal Printer**|ESC/POS over Bluetooth (esc_pos_bluetooth) and USB (esc_pos_usb)|
|**No cloud DB**|No PostgreSQL, no Firebase Firestore, no server. All data lives on device.|



Confidential  |  v1.0  |  Page _6_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **3. Functional Requirements** 

Requirements are tagged with MoSCoW priority: MUST (critical for v1.0), SHOULD (high value, v1.0 if possible), COULD (nice to have). 

## **3.1 Sales & Invoice Management** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|S-01|Create a new invoice by searching / scanning<br>products|**MUST**|v1.0|
|S-02|Add multiple line items with quantity, unit price, and<br>discount per line|**MUST**|v1.0|
|S-03|Apply invoice-level discount (flat or percentage)|**MUST**|v1.0|
|S-04|Select payment method: Cash / bKash / Nagad /<br>Rocket / Card / Credit (Baki)|**MUST**|v1.0|
|S-05|Print invoice to Bluetooth/USB thermal printer<br>(58mm and 80mm)|**MUST**|v1.0|
|S-06|Generate PDF invoice and share via WhatsApp<br>deep-link|**MUST**|v1.0|
|S-07|Barcode scanning to add product to invoice<br>(camera or USB scanner)|**MUST**|v1.0|
|S-08|View complete sales history with<br>date/customer/amount filters|**MUST**|v1.0|
|S-09|Process returns and refunds; automatically restock<br>returned items|**MUST**|v1.0|
|S-10|Hold / park a sale and resume later (multiple open<br>carts)|**SHOULD**|v1.0|
|S-11|Duplicate a previous invoice as a new draft|**SHOULD**|v1.0|
|S-12|Apply VAT / tax per product or invoice-wide<br>(configurable rate)|**SHOULD**|v1.0|
|S-13|Offline barcode lookup (full product database<br>cached locally)|**MUST**|v1.0|
|S-14|Quick-sale mode: large tile grid of favourite<br>products for fast tap-to-add|**SHOULD**|v1.0|
|S-15|Invoice number auto-generation with custom prefix<br>(e.g., DP-2025-0001)|**MUST**|v1.0|



Confidential  |  v1.0  |  Page _7_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **3.2 Inventory Management** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|I-01|Add products with: name (BN+EN), SKU, barcode,<br>category, brand, unit, cost price, selling price,<br>images|**MUST**|v1.0|
|I-02|Real-time stock quantity tracking; deduct on sale,<br>add on purchase entry|**MUST**|v1.0|
|I-03|Low stock alert: configurable threshold per product;<br>badge on dashboard|**MUST**|v1.0|
|I-04|Out-of-stock warning when adding to invoice|**MUST**|v1.0|
|I-05|Record purchase from supplier (Purchase Order<br>entry)|**MUST**|v1.0|
|I-06|Stock adjustment with reason (damage, loss,<br>opening stock, correction)|**MUST**|v1.0|
|I-07|Expiry date tracking per batch (critical for<br>Pharmacy, Grocery modules)|**MUST**|v1.0|
|I-08|Expiry alerts: notify N days before expiry<br>(configurable)|**MUST**|v1.0|
|I-09|Product categories and subcategories (unlimited<br>depth)|**MUST**|v1.0|
|I-10|Bulk product import via CSV file|**SHOULD**|v1.0|
|I-11|Product variants: size, colour, weight, etc.|**SHOULD**|v1.0|
|I-12|Multiple price tiers: retail, wholesale, VIP customer|**SHOULD**|v1.0|
|I-13|Inventory valuation report (cost vs. selling value of<br>current stock)|**MUST**|v1.0|
|I-14|Barcode label printing (generate barcode image for<br>printing)|**COULD**|v1.0|



## **3.3 Customer Management & Baki (Credit) System** 

Baki (বা�সিকা) — selling on credit — is extremely common in Bangladeshi retail. This is **Bangladesh** one of the most critical features for local shopkeepers. The system must make due **Context** tracking clear, fast, and reliable. 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|C-01|Customer database with: name, phone, address,<br>NID (optional), photo|**MUST**|v1.0|
|C-02|Customer due / Baki ledger — running balance of<br>all credits and payments|**MUST**|v1.0|



Confidential  |  v1.0  |  Page _8_ of _23_ 

**DukanPro** | Software Requirements Specification 

|C-03|Record partial or full Baki payment; update ledger in<br>real-time|**MUST**|v1.0|
|---|---|---|---|
|C-04|Full payment history per customer (invoice-wise<br>breakdown)|**MUST**|v1.0|
|C-05|Due collection report — all customers with<br>outstanding balance, sortable|**MUST**|v1.0|
|C-06|Send WhatsApp reminder message with due<br>amount to customer|**MUST**|v1.0|
|C-07|Credit limit per customer — warn / block when limit<br>exceeded|**SHOULD**|v1.0|
|C-08|Loyalty points: earn on purchase, redeem as<br>discount|**COULD**|v1.0|
|C-09|Customer analytics: total spend, visit frequency, top<br>products bought|**SHOULD**|v1.0|
|C-10|Customer groups (e.g., VIP, Wholesale, Regular)<br>with group pricing|**SHOULD**|v1.0|
|C-11|Share customer statement (PDF) via WhatsApp|**MUST**|v1.0|



## **3.4 Supplier Management** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|SP-01|Supplier records: name, company, phone, address,<br>product categories supplied|**MUST**|v1.0|
|SP-02|Record purchase invoices from suppliers with line<br>items and total cost|**MUST**|v1.0|
|SP-03|Supplier due ledger — amount owed to each<br>supplier|**MUST**|v1.0|
|SP-04|Record supplier payments; track outstanding<br>balance|**MUST**|v1.0|
|SP-05|Supplier payment history with date, amount, and<br>payment method|**MUST**|v1.0|
|SP-06|Supplier due report — all suppliers with outstanding<br>balance|**MUST**|v1.0|
|SP-07|Link products to primary and secondary suppliers|**SHOULD**|v1.0|



## **3.5 Accounting & Cash Book** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|A-01|Daily cash book: automatic entry on each sale,<br>expense, payment received/made|**MUST**|v1.0|



Confidential  |  v1.0  |  Page _9_ of _23_ 

**DukanPro** | Software Requirements Specification 

|A-02|Manual expense entry with category (rent, salary,<br>utilities, miscellaneous)|**MUST**|v1.0|
|---|---|---|---|
|A-03|Daily opening and closing cash balance with<br>summary|**MUST**|v1.0|
|A-04|Profit & Loss report: gross profit, expenses, net<br>profit per period|**MUST**|v1.0|
|A-05|Income breakdown by payment method (Cash,<br>bKash, Nagad, Rocket, Card, Baki)|**MUST**|v1.0|
|A-06|VAT / Tax report: taxable sales, collected tax,<br>period summary|**SHOULD**|v1.0|
|A-07|Export financial reports as PDF or CSV|**SHOULD**|v1.0|
|A-08|Bank account tracking (optional ledger for shop's<br>bank accounts)|**COULD**|v1.0|



## **3.6 Employee Management** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|E-01|Employee records: name, phone, NID, address,<br>role, join date, salary|**MUST**|v1.0|
|E-02|Role-based access control (RBAC): Owner /<br>Manager / Cashier / Viewer|**MUST**|v1.0|
|E-03|Daily attendance marking (present / absent / half-<br>day / leave)|**MUST**|v1.0|
|E-04|Monthly salary calculation based on attendance and<br>base salary|**MUST**|v1.0|
|E-05|Salary payment record with date and method|**MUST**|v1.0|
|E-06|Employee activity log — which employee created<br>which invoice|**SHOULD**|v1.0|
|E-07|Advance salary tracking (deducted from monthly<br>payout)|**SHOULD**|v1.0|



## **3.7 Reports & Analytics** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|R-01|Daily sales summary: total sales, transactions, top<br>products, cash breakdown|**MUST**|v1.0|
|R-02|Monthly / yearly sales comparison with trend chart|**MUST**|v1.0|
|R-03|Best-selling products report (by quantity and by<br>revenue)|**MUST**|v1.0|



Confidential  |  v1.0  |  Page _10_ of _23_ 

**DukanPro** | Software Requirements Specification 

|R-04|Slow-moving / dead stock report (no movement in N<br>days)|**SHOULD**|v1.0|
|---|---|---|---|
|R-05|Inventory valuation report (current stock cost vs<br>retail value)|**MUST**|v1.0|
|R-06|Customer due collection report with ageing (0-30,<br>31-60, 60+ days)|**MUST**|v1.0|
|R-07|Supplier outstanding payable report|**MUST**|v1.0|
|R-08|Profit analysis by product category|**SHOULD**|v1.0|
|R-09|Branch-wise sales and profit comparison (multi-<br>store)|**MUST**|v1.0|
|R-10|All reports exportable as PDF (shareable) and CSV<br>(for Excel)|**SHOULD**|v1.0|
|R-11|Date range filter on all reports (today / this week /<br>this month / custom)|**MUST**|v1.0|



Confidential  |  v1.0  |  Page _11_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **3.8 Multi-Store Management** 

Multi-store in an offline SQLite app means each device holds one branch's **Architecture** database. The owner's device holds all branches' data (synced via Google Drive **Note** backup files). Centralized view is achieved by merging branch .db files during backup restore. 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|MS-01|Create and manage multiple store profiles within the<br>app|**MUST**|v1.0|
|MS-02|Each store has its own isolated SQLite database /<br>data silo|**MUST**|v1.0|
|MS-03|Owner can switch between stores from the<br>dashboard|**MUST**|v1.0|
|MS-04|Each store has independent inventory, customers,<br>suppliers, employees|**MUST**|v1.0|
|MS-05|Branch-wise reports viewable by owner|**MUST**|v1.0|
|MS-06|Transfer stock between branches (recorded as<br>inter-branch transfer)|**SHOULD**|v1.0|
|MS-07|Multi-store consolidated P&L and sales report for<br>owner|**SHOULD**|v1.0|



## **3.9 Google Drive Backup & Restore** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|B-01|Google OAuth2 login to connect user's personal<br>Google Drive|**MUST**|v1.0|
|B-02|Manual backup: one-tap export of SQLite .db file to<br>Google Drive|**MUST**|v1.0|
|B-03|Automatic scheduled backup: daily at configurable<br>time (default: midnight)|**MUST**|v1.0|
|B-04|Backup file naming:<br>DukanPro_[StoreName]_[YYYY-MM-DD_HH-<br>MM].db|**MUST**|v1.0|
|B-05|Retain last N backups on Drive (configurable,<br>default: 30)|**SHOULD**|v1.0|
|B-06|Restore: browse and select a backup file from Drive<br>to restore locally|**MUST**|v1.0|
|B-07|Backup status indicator on dashboard: last backup<br>time + success/fail|**MUST**|v1.0|
|B-08|Backup over WiFi only option (to save mobile data)|**SHOULD**|v1.0|



Confidential  |  v1.0  |  Page _12_ of _23_ 

**DukanPro** | Software Requirements Specification 

|B-09|Export full data as JSON or CSV (non-DB format)<br>for migration / audit|**COULD**|v1.0|
|---|---|---|---|



## **3.10 WhatsApp Integration** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|W-01|Share invoice as PDF via WhatsApp (uses wa.me<br>deep-link with file)|**MUST**|v1.0|
|W-02|Send Baki reminder message via WhatsApp to<br>customer's saved number|**MUST**|v1.0|
|W-03|Pre-formatted due reminder message template<br>(editable by owner)|**MUST**|v1.0|
|W-04|Share daily sales summary to owner's own<br>WhatsApp|**SHOULD**|v1.0|
|W-05|Share customer statement PDF via WhatsApp|**SHOULD**|v1.0|



## **3.11 Language & Localisation** 

|**ID**|**Requirement**|**Priority**|**Phase**|
|---|---|---|---|
|L-01|Full UI in Bengali (ব��ল�) as default language|**MUST**|v1.0|
|L-02|Full UI in English as alternative language|**MUST**|v1.0|
|L-03|Language toggle in Settings — applies immediately<br>without restart|**MUST**|v1.0|
|L-04|Invoices generated in the currently selected<br>language|**MUST**|v1.0|
|L-05|Numbers formatted per Bengali convention<br>(optional:<br>১২৩vs 123)|**SHOULD**|v1.0|
|L-06|Currency symbol:<br>৳(Taka) throughout the UI|**MUST**|v1.0|
|L-07|Date format: DD/MM/YYYY with Bengali month<br>names option|**SHOULD**|v1.0|



Confidential  |  v1.0  |  Page _13_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **4. Non-Functional Requirements** 

## **4.1 Performance** 

|**Requirement**|**Target**|
|---|---|
|**App initial load**|< 3 seconds on Android mid-range device (Taka 10,000–15,000<br>range)|
|**Invoice creation**|0 → saved in < 2 seconds; print in < 5 seconds|
|**Product search**|< 500ms response for up to 50,000 products in local DB|
|**Report generation**|Daily summary < 1s; Monthly report < 3s|
|**DB size support**|Up to 100,000 invoices and 50,000 products without degradation|
|**Backup upload**|A 50MB .db file uploaded to Drive in < 60s on 4G connection|



## **4.2 Reliability & Availability** 

- The app must function 100% offline — no features should require internet except Google Drive backup and WhatsApp share. 

- Data must never be lost due to app crash — SQLite WAL (Write-Ahead Logging) mode must be enabled. 

- Auto-save on every transaction — no manual 'save' button required for core operations. 

- If backup upload fails, the app queues and retries the next time connectivity is available. 

## **4.3 Security** 

|**Area**|**Requirement**|
|---|---|
|**App Lock**|PIN / biometric lock on app open; configurable auto-lock timeout|
|**RBAC**|Cashier cannot access reports, settings, or financial data|
|**DB Encryption**|SQLite database encrypted at rest using SQLCipher (AES-256)|
|**Google OAuth**|Only Drive scope requested — app cannot access any other Drive<br>files|
|**Audit Log**|All data modifications logged with user, timestamp, and change type|
|**No data upload**|Customer / financial data never sent to any third-party server|



## **4.4 Usability** 

- Primary users may have low digital literacy — UI must use icons alongside text labels. 

Confidential  |  v1.0  |  Page _14_ of _23_ 

**DukanPro** | Software Requirements Specification 

- All critical workflows (create invoice, add stock, record payment) completable in 3 taps or less. 

- Undo available on accidental deletions (30-second undo toast). 

- Onboarding wizard for new users: store setup, first product, first invoice. 

- Font size must be minimum 14sp for all body text (readability in shop lighting). 

## **4.5 Scalability** 

- Modular architecture: feature flags per store type (pharmacy module, wholesale module, etc.). 

- Multi-store supports up to 10 branches in v1.0. 

- Premium plan removes all product/invoice/data limits. 

## **4.6 Maintainability** 

- Codebase in Flutter (Dart) with clean architecture: data / domain / presentation layers. 

- All UI strings in ARB localisation files (en.arb, bn.arb) — no hardcoded strings. 

- SQLite schema versioned with migration scripts for future updates. 

- Comprehensive unit and widget test coverage > 70%. 

Confidential  |  v1.0  |  Page _15_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **5. Core Data Model (SQLite Schema Overview)** 

The following tables form the core of the DukanPro SQLite database. All tables include created_at, updated_at, and is_deleted (soft delete) columns. 

## **5.1 Key Tables** 

|**Table**|**Primary Fields**|**Key Relations**|
|---|---|---|
|**stores**|id, name, type, address, phone,<br>currency, tax_rate|Parent of all other tables|
|products|id, sku, barcode, name_bn,<br>name_en, category_id, brand, unit,<br>cost_price, selling_price, stock_qty,<br>low_stock_threshold, expiry_date|→ categories, → store|
|**invoices**|id, invoice_no, customer_id,<br>employee_id, subtotal, discount, tax,<br>total, paid_amount, due_amount,<br>payment_method, status, note|→ customers, → employees|
|invoice_items|id, invoice_id, product_id, quantity,<br>unit_price, discount, total|→ invoices, → products|
|**customers**|id, name, phone, address, total_due,<br>credit_limit, loyalty_points, group_id|→ store|
|customer_payments|id, customer_id, amount,<br>payment_method, note, date|→ customers|
|**suppliers**|id, name, company, phone, address,<br>total_due|→ store|
|purchases|id, supplier_id, invoice_no, total,<br>paid, due, date|→ suppliers|
|**expenses**|id, category, amount, note, date,<br>employee_id|→ store|
|employees|id, name, phone, role, salary,<br>join_date, nid|→ store|
|**attendance**|id, employee_id, date, status<br>(present/absent/half/leave)|→ employees|
|stock_adjustments|id, product_id, qty_change, reason,<br>employee_id, date|→ products, → employees|
|**audit_log**|id, employee_id, action, table_name,<br>record_id, old_value_json,<br>new_value_json, timestamp|→ employees|



Confidential  |  v1.0  |  Page _16_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **6. Business Model & Plan Tiers** 

## **6.1 Plan Comparison** 

|**Feature**|**Free Plan**|**Premium Plan**|
|---|---|---|
|Products|Up to 500|Unlimited|
|Monthly invoices|Up to 300|Unlimited|
|Employees / users|2 (Owner + Cashier)|Unlimited|
|Stores / branches|1 store|Up to 10 stores|
|Google Drive backup|Manual only|Auto + Manual|
|Reports|Basic (daily/monthly)|All reports + export|
|WhatsApp sharing|Included|Included|
|Expiry date tracking|Not included|Included|
|Loyalty points|Not included|Included|
|Priority support|Community only|WhatsApp support|
|**Price**|**Free forever**|**৳300–1,000 / month**|



Confidential  |  v1.0  |  Page _17_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **7. UI/UX Requirements** 

## **7.1 Navigation Structure** 

The app uses a bottom navigation bar on mobile and a side navigation drawer on web/tablet. Primary navigation items: 

|**Nav Item**|**Bengali Label**|**Sub-screens**|
|---|---|---|
|**Dashboard**|ড��শনব�ড||
|**Sales / POS**|সবকয||
|**Inventory**|মজ||
|**Customers**|গ�হক||
|**Suppliers**|�রবর�হক�র#||
|**Accounting**|সহ��ব||
|**Employees**|কমচ�র#||
|**Reports**|সরন%�র||
|**Settings**|দ�ট��||



## **7.2 Dashboard Requirements** 

- Today's sales total (large, prominent number) 

- Total due from customers (Baki amount) — tappable to open due list 

- Low stock alerts badge with count — tappable to open low-stock list 

- Expiry alerts badge (Premium only) 

- Quick action buttons: New Sale, Add Stock, Collect Payment 

- Mini bar chart: sales trend last 7 days 

- Last backup status and timestamp 

## **7.3 Invoice Screen Requirements** 

- Full-screen POS layout optimised for fast data entry 

- Product search by name (Bengali/English), SKU, or barcode 

- Camera barcode scanner accessible with one tap 

- Cart shows: product name, qty stepper, unit price, line total 

- Running total, discount field, and payment method selector always visible 

- Print and WhatsApp share buttons on the confirmation screen 

Confidential  |  v1.0  |  Page _18_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **8. Technical Constraints & Integrations** 

## **8.1 Technology Stack** 

|**Component**|**Decision**|
|---|---|
|**Framework**|Flutter 3.x — web first (PWA), then Android, then iOS|
|**Language**|Dart|
|**Local DB**|sqlite_wasm (for web/PWA) + sqflite (for mobile)|
|**DB Persistence**|OPFS (Origin Private File System) for browser; app documents dir on mobile|
|**DB Encryption**|SQLCipher — AES-256 encryption at rest|
|**State Mgmt**|Riverpod 2.x|
|**PDF**|pdf (pub.dev/packages/pdf) — on-device generation|
|**Barcode**|mobile_scanner (camera) + manual SKU entry|
|**Thermal Print**|esc_pos_bluetooth + esc_pos_usb|
|**Google Drive**|googleapis Dart package + Google Sign-In|
|**WhatsApp**|url_launcher with wa.me deep-link|
|**Charts**|fl_chart or syncfusion_flutter_charts|
|**i18n**|flutter_localizations + intl package (en.arb + bn.arb)|
|**Auth (optional)**|firebase_auth (phone OTP) — only needed for multi-device unlock|
|**CI/CD**|GitHub Actions → Firebase App Distribution (Android beta)|



## **8.2 Supported Devices & Browsers** 

|**Platform**|**Minimum Spec**|
|---|---|
|**Web (Chrome)**|Chrome 94+ (required for OPFS support); Edge 94+|
|**Android**|Android 8.0+ (API 26+); minimum 2GB RAM; 500MB free storage|
|**iOS (Phase 2)**|iOS 14+; iPhone 7 or newer|
|**Desktop Web**|Chrome/Edge on Windows/macOS/Linux — full feature parity|



Confidential  |  v1.0  |  Page _19_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **9. Development Phases & Milestones** 

|**Phase**|**Timeline**|**Deliverables**|
|---|---|---|
|**Phase 0**<br>**Foundation**|Weeks 1–3|Project setup, SQLite WASM integration, SQLCipher, DB<br>schema v1, i18n setup (bn+en), design system, navigation<br>shell|
|**Phase 1**<br>**Core**<br>**Commerce**|Weeks 4–8|Product management, Inventory tracking, Invoice/POS<br>screen, Barcode scanning, Thermal print, WhatsApp PDF<br>share, Customer + Baki management|
|**Phase 2**<br>**Finance &**<br>**People**|Weeks 9–13|Supplier management, Accounting/cashbook, Employee +<br>Attendance + Salary, Expense tracking, Returns & refunds|
|**Phase 3**<br>**Reports &**<br>**Multi-Store**|Weeks 14–17|All reports (daily, monthly, P&L, inventory, due), Multi-store<br>setup and switching, Branch-wise reports, Google Drive<br>backup (auto+manual)|
|**Phase 4**<br>**Polish &**<br>**Launch**|Weeks 18–20|Freemium plan enforcement, RBAC, App lock / PIN /<br>biometric, Onboarding wizard, Performance optimisation, QA<br>& UAT, Play Store submission|
|**Phase 5**<br>**Mobile**<br>**Native**|Month 6+|Android native packaging (same Flutter codebase), iOS app,<br>Facebook commerce, AI features, bKash/Nagad API<br>integration|



Confidential  |  v1.0  |  Page _20_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **10. Acceptance Criteria** 

DukanPro v1.0 is considered ready for release when all of the following criteria are met: 

## **10.1 Functional Acceptance** 

1. All MUST-priority requirements (tagged in Section 3) are implemented and tested. 

2. A complete sale cycle works fully offline: product search → invoice → print → WhatsApp share. 

3. Baki entry, payment, and WhatsApp reminder all complete within 3 taps. 

4. Google Drive backup completes successfully and the restored database is identical to the original. 

5. Switching between Bengali and English updates 100% of visible UI strings immediately. 6. Multi-store: owner can create 2 stores, switch between them, and view separate reports for each. 

7. RBAC: Cashier login cannot access Reports, Settings, or Supplier screens. 

## **10.2 Performance Acceptance** 

8. App loads in under 3 seconds on a mid-range Android device. 

9. Product search returns results in under 500ms with a 10,000-product database. 

10. No data loss occurs when the app is force-closed mid-transaction. 

## **10.3 Quality Acceptance** 

11. Zero P0/P1 bugs in the issue tracker at release. 

12. Unit test coverage > 70% for business logic layer. 

13. Successful UAT with at least 5 real shopkeepers across 3 different store types. 

14. App passes Play Store policy review and is published on Google Play. 

Confidential  |  v1.0  |  Page _21_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **11. Risks & Mitigations** 

|**Risk**|**Severity**|**Mitigation**|
|---|---|---|
|SQLite WASM OPFS not<br>supported in all browsers<br>(Safari < 16.4)|**HIGH**|Detect browser support on load; show upgrade<br>prompt for unsupported browsers; fallback to<br>IndexedDB for web storage if OPFS unavailable|
|Shopkeeper loses phone with<br>no backup|**HIGH**|Aggressive onboarding push to set up Google<br>Drive backup; daily auto-backup on Premium; 30-<br>day backup retention|
|Low digital literacy — users<br>unable to set up the app|**MEDIUM**|Video onboarding in Bengali, WhatsApp-based<br>onboarding support, simple 3-step setup wizard|
|Google Drive API quota or<br>scope changes|**LOW**|Abstract backup layer — design for multiple backup<br>targets (Google Drive v1, local file export); can add<br>Dropbox/email fallback|
|SQLite DB corruption on app<br>crash|**MEDIUM**|Enable WAL mode; integrity check on every app<br>open; auto-restore from last backup if corruption<br>detected|
|Competitors with larger<br>marketing budgets|**MEDIUM**|Strong Bengali-first UX, offline reliability, and Baki<br>management as core differentiators; free tier<br>creates viral adoption|



Confidential  |  v1.0  |  Page _22_ of _23_ 

**DukanPro** | Software Requirements Specification 

## **12. Appendix** 

## **12.1 Revision History** 

|**Version**|**Date**|**Author**|**Changes**|
|---|---|---|---|
|1.0|June 2025|Product Team|Initial draft|



## **12.2 References** 

- flutter.dev — Flutter framework documentation 

- pub.dev/packages/sqlite_wasm — SQLite WASM for Flutter Web 

- developers.google.com/drive — Google Drive API v3 reference 

- esc-pos-utils.github.io — ESC/POS thermal printer protocol 

- Bangladesh Bank — MFS statistics and usage patterns 

## **12.3 Glossary of Bengali Terms Used in UI** 

|**Bengali**|**Transliteration**|**English Meaning**|
|---|---|---|
|**কবকয**|Bikroy||
|**মজদ**|Mojud||
|**গ�হ�**|Grahok||
|**ব�ক�**|Baki||
|**সরবর�হ��র�**|Shorobrahokari||
|**কহস�ব**|Hisab||
|**�মচ�র�**|Kormochari||
|**করপ��র**|Report||
|**সসট�স**|Settings||
|**ড��শপব�ড**|Dashboard||
|**ম�ল��**|Malik||
|**সদ���ন**|Dukan||



## **End of Document — DukanPro SRS v1.0** 

_This document is confidential and intended for the DukanPro product and engineering team only._ 

Confidential  |  v1.0  |  Page _23_ of _23_ 

