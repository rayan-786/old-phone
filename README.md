# ReCell | Enterprise Smartphone Trade-In & Multi-Portal Platform

A complete, production-grade used smartphone buyback and reverse logistics trading platform inspired by Cashify/Flipkart, featuring a **14-step Cashify-accurate customer journey**, **Super Admin console**, **Operations Admin smart dispatch**, and **Vendor Partner doorstep inspection station**.

---

## 🚀 How to Run the Portals

You can run all portals concurrently or individually on their dedicated ports.

### Option 1: Run All Portals Together (Recommended)
Run a single command in your terminal from the project root (`e:\Phone\old-phone`):

```bash
npm run dev:all
```

This launches all 3 servers simultaneously with labeled colored terminal logs:
* 👑 **Super Admin**: [http://localhost:3000](http://localhost:3000)
* 🏢 🚚 **Admin & Vendor (RBAC Gateway)**: [http://localhost:4000](http://localhost:4000)
* 📱 **Customer Trade-In Portal**: [http://localhost:3005](http://localhost:3005)

---

### Option 2: Run Portals Individually

If you prefer running specific portals in separate terminal windows:

#### 1. 👑 Super Admin Portal (Port 3000)
```bash
npm run dev:super-admin
```
* **URL**: [http://localhost:3000](http://localhost:3000)
* **Access**: Super Admin Root Login Gate

#### 2. 🏢 🚚 Operations Admin & Vendor RBAC (Port 4000)
```bash
npm run dev:admin-vendor
```
* **URL**: [http://localhost:4000](http://localhost:4000)
* **Access**: Unified RBAC Gateway (Auto-detects Admin vs Vendor on login)

#### 3. 📱 Customer Selling Portal (Port 3005)
```bash
npm run dev:user
```
* **URL**: [http://localhost:3005](http://localhost:3005)
* **Access**: Cashify-accurate customer selling experience

> [!TIP]
> **Fix for `EADDRINUSE: address already in use :::3000`:**
> If you see this error, a background node instance is already listening on that port. Run this command in PowerShell to free the ports:
> ```powershell
> Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
> ```

---

## 🔑 Mock Accounts & Login Credentials

All portals come with pre-loaded mock credentials and **1-Click Quick Demo Login buttons** so you can test any role without typing passwords.

### 1. Super Admin (Port 3000)
| Field | Value |
| :--- | :--- |
| **Username** | `superadmin` |
| **Password** | `admin123` |
| **Name** | Rajesh Singhania (Head of Central Operations) |
| **Email** | `superadmin@recell.com` |
| **Capabilities** | Enterprise RBAC user creation, credential copy, competitor pricing scraper margin formulas, franchise commission splits (8.5%), and platform financial settlements audit ledger. |

---

### 2. Operations Admin (Port 4000)
| Admin User | Username | Password | Assigned Coverage |
| :--- | :--- | :--- | :--- |
| **Vikram Malhotra** *(Central Lead)* | `opsadmin` | `admin123` | Delhi NCR & Mumbai (`110001`, `110017`, `400050`) |
| **Neha Deshmukh** *(South/West Lead)* | `nehaadmin` | `admin123` | Bengaluru & Pune (`560038`, `560001`, `411014`) |

* **Role**: `admin`
* **Capabilities**: Pincode-geofenced store matcher, one-click auto-dispatch to local vendor stores, lead queue with status filters, field agent roster, and customer defect dispute approvals.

---

### 3. Vendor Partners (Port 4000)
| Franchise Name | Username | Password | Contact & City | Store Hub |
| :--- | :--- | :--- | :--- | :--- |
| **Northstar Devices Ltd.** | `delhivendor` | `vendor123` | Sunil Goel (Delhi NCR) | Saket Hub (`110017`) |
| **Circuit Care Hub** | `mumbaivendor` | `vendor123` | Imran Qureshi (Mumbai) | Bandra West Hub (`400050`) |
| **Bengaluru TechCity Hub** | `bangalorevendor` | `vendor123` | Karthik Reddy (Bengaluru) | Indiranagar Hub (`560038`) |
| **Reboot Works Pune** | `punevendor` | `vendor123` | Amol Deshmukh (Pune) | Kharadi IT Park (`411014`) |

* **Role**: `vendor`
* **Capabilities**: Doorstep physical inspection workstation (defect checklist: frame dents, screen scratches, battery health; photo upload proof; **live real-time quote recalculation**), store vault inventory, and instant UPI payouts ledger.

---

### 4. Customer Account (Port 3005)
| Field | Value |
| :--- | :--- |
| **Username / Phone** | `customer` or `9876543210` |
| **OTP** | `123456` (or any 6-digit number) |
| **Name** | Amit Sharma |
| **Capabilities** | Access saved device valuation, schedule doorstep pickup, and view real-time 6-milestone order tracking with live defect deduction updates. |

---

## 🧭 How RBAC Works on Port 4000

When accessing `http://localhost:4000`:
1. The **Enterprise RBAC Gateway** screen loads.
2. If you enter an **Operations Admin** account (`opsadmin` or `nehaadmin`), the system logs you in and automatically opens the **Operations Admin Console**.
3. If you enter a **Vendor Partner** account (`delhivendor`, `bangalorevendor`, `mumbaivendor`, or `punevendor`), the system logs you in and automatically opens that vendor's **Vendor Hub Workspace**.
4. To switch roles at any time, click **"Switch Role / Sign Out"** in the top bar or header to return to the gateway.

---

## 📱 14-Step Cashify Customer Selling Flow (Port 3005)

1. **Home / Hero**: Value pillars, popular brands grid, certified trade-in guarantee.
2. **Select Brand**: All 12 top smartphone brands with live instant search.
3. **Select Model**: Model catalog with **Grid View** & **Flex / List View** toggle button.
4. **Select Variant**: Storage & RAM chips, "Popular" tag, and settings path guidance.
5. **Valuation Teaser Card**: *"Up to ₹XX,000 tak ja sakta hai!"* teaser preview.
6. **Screen Condition (1/6)**: Flawless, minor scratches, major cracks, or touch issues.
7. **Body Condition (2/6)**: Flawless body, minor scratches, dents, or bent frame.
8. **Accessories (4/6)**: Original charger, cable, box with IMEI, and purchase invoice checkboxes.
9. **Estimated Value & Market Benchmark**: Real-time calculated quote + **Live competitor comparison table** against Cashify and Flipkart.
10. **Your Details**: Full name, 10-digit mobile number, optional email, and terms & conditions.
11. **Verify OTP**: 6-digit OTP boxes with 30s countdown timer and resend option.
12. **Pickup Address**: Home/Work toggle, full address, and **"Detect Location"** auto-fill.
13. **Schedule Pickup**: Pickup date selector chips and time slot selector chips.
14. **Order Confirmation & Tracking**: Reference ID receipt card + **Live 6-milestone progress timeline**.

---

## 📂 Project Structure

```
old-phone/
├── app/
│   ├── page.tsx                    # PortRouter (serves Port 3000, 4000, or 3005)
│   ├── layout.tsx                  # Global HTML wrapper with AuthProvider & PortalNav
│   ├── super-admin/page.tsx        # Super Admin Portal (Gated by super-admin role)
│   ├── super-admin/login/page.tsx  # Super Admin Root Login Route
│   ├── admin/page.tsx              # Operations Admin Portal (Gated by admin role)
│   ├── vendor/page.tsx             # Vendor Partner Portal (Gated by vendor role)
│   ├── auth/login/page.tsx         # Unified Port 4000 RBAC Gateway Login Route
│   └── login/page.tsx              # Universal multi-role login tab switcher
├── components/
│   ├── auth/
│   │   ├── super-admin-login.tsx   # Dark-emerald Super Admin Login UI
│   │   ├── rbac-gateway-login.tsx  # Port 4000 Operations & Vendor Gateway UI
│   │   └── customer-login-modal.tsx# Mobile OTP Customer Login Modal
│   ├── port-router.tsx             # Smart port detection (3000, 4000, 3005)
│   ├── portal-nav.tsx              # Top sticky bar with port badges & Sign Out
│   ├── selling/                    # Customer 14-screen selling components
│   │   ├── selling-flow.tsx        # Slim state coordinator
│   │   └── steps/                  # 15 individual, cleanly named step files
│   ├── super-admin/                # Super Admin dashboard & 6 modular tab files
│   ├── admin/                      # Operations Admin dashboard & 6 modular tab files
│   └── vendor/                     # Vendor Partner dashboard & 6 modular tab files
├── lib/
│   ├── auth-context.tsx            # Multi-role authentication & session persistence
│   ├── operations.ts               # Enterprise mock data (Users, Vendors, Stores, Leads)
│   ├── catalog.ts                  # 12 Smartphone brands, models, and condition matrix
│   ├── pricing.ts                  # Dynamic valuation formula & defect deduction logic
│   └── market.ts                   # Competitor scraper rates (Cashify & Flipkart)
├── scripts/
│   └── start-all.js                # Concurrently launches Ports 3000, 4000, and 3005
├── next.config.js                  # Dynamic port-isolated distDir configuration
└── package.json                    # Dedicated npm scripts (dev:all, dev:super-admin, etc.)
```

---

## 🧪 Quality & Verification

* **TypeScript Compilation**: `npx tsc --noEmit` $\rightarrow$ **0 Errors (Exit code 0)**.
* **Production Build**: `npm run build` $\rightarrow$ **Clean static prerender for all routes**.
