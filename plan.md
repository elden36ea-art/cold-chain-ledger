# Cold Store Management App - 2ET FROZEN FOODS

Building a desktop-friendly web application for "2ET FROZEN FOODS" with inventory tracking, sales processing, invoice generation, and financial analytics.

## Scope Summary
- **Branding:** Company name "2ET FROZEN FOODS" and logo placement.
- **UI/UX:** Primary colors Blue and Orange. Desktop-optimized layout.
- **Inventory Management:** Add/Edit/Delete products with stock level tracking and cost/selling prices.
- **Sales System:** POS interface to create sales, auto-decrement stock, and generate printable invoices/receipts.
- **Reporting:** Automated Profit and Loss (P&L) trend charts using Ghanaian Cedi (GH₵).
- **Persistence:** Client-side local storage (single-device, session persistence).

## Non-Goals
- Multi-user syncing or cloud database (local-only).
- User authentication.
- Native desktop wrapper (will be a PWA/Web App usable on computers).

## Assumptions & Open Questions
- **Automation:** Charts will automatically update based on the `sales` and `products` data in local storage.
- **Logo:** Since a specific logo image wasn't provided in this turn, a high-quality placeholder or SVG logo with the text "2ET" will be used.

## Affected Areas
- **Theming:** `src/index.css` for blue/orange palette.
- **Components:** `src/components/Layout.tsx` (branding), `src/components/Dashboard.tsx` (P&L charts), `src/components/Inventory.tsx` (CRUD), `src/components/Sales.tsx` (POS/Invoicing).
- **Data Model:** `src/types/index.ts` to include cost price for P&L calculations.
- **State:** `src/hooks/useLocalStorage.ts` for GH₵ currency and local data.

## Ordered Phases

### Phase 1: Brand & Theme Update
- Update `src/index.css` to use Blue (`#1E3A8A`) and Orange (`#F97316`) as primary/secondary colors.
- Update `src/components/Layout.tsx` to display "2ET FROZEN FOODS" and a logo.
- Ensure all currency strings use "GH₵".
- **Downstream Specialist:** `frontend_engineer`

### Phase 2: Core Inventory & Logic
- Add `costPrice` to the `Product` type and UI.
- Update `src/components/Inventory.tsx` to handle the new field and GH₵ formatting.
- **Downstream Specialist:** `frontend_engineer`

### Phase 3: Sales & Automated Invoicing
- Refine `src/components/Sales.tsx` to ensure stock levels decrement correctly.
- Implement a professional printable invoice template with "2ET FROZEN FOODS" branding.
- **Downstream Specialist:** `frontend_engineer`

### Phase 4: Financial Analytics (P&L)
- Update `src/components/Dashboard.tsx` with Recharts to show profit trend.
- Profit logic: `SUM((SaleItemPrice - ProductCostPrice) * Quantity)`.
- **Downstream Specialist:** `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Implement branding, theme, and full application logic.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:**
    - Apply Blue and Orange theme to the entire app.
    - Set company name to "2ET FROZEN FOODS" in the sidebar/header.
    - Add a logo placeholder below the company name.
    - Use "GH₵" for all currency values.
    - Implement P&L charts in the Dashboard based on sales data.
    - Ensure Invoice/Receipt generation is printable and branded.
- **Files:**
    - `src/index.css` (Colors)
    - `src/components/Layout.tsx` (Branding)
    - `src/components/Dashboard.tsx` (Charts)
    - `src/components/Sales.tsx` (POS/Invoice)
    - `src/components/Inventory.tsx` (Stock)
    - `src/types/index.ts` (Data models)
- **Acceptance criteria:**
    - App uses Blue/Orange theme.
    - "2ET FROZEN FOODS" is clearly visible.
    - Sales correctly reduce stock.
    - Profit charts display trends in GH₵.
    - Refreshing does not lose data (Local Storage).
