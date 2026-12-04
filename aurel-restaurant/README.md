# AUREL — Restaurant Ordering & Management UI

A React + Vite frontend prototype for a modern casual dining restaurant.

## Included
- Customer-facing restaurant website and menu
- Cart and demo order placement
- Table selector to simulate QR table identity
- Demo order tracking
- Reservation form (front-end demo only)
- Kitchen display dashboard with order status controls
- Waiter floor plan and manual order modal
- Admin dashboard, sample analytics and menu add-item interaction
- Responsive layouts

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `aurel-restaurant` folder in VS Code.
4. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Important: frontend prototype
This version uses sample data and React state in the browser. Orders, reservations, menu edits and status changes are not persisted to a server and will reset on refresh. There is no Supabase/backend connection, real QR generation, payment processing, staff authentication or real-time multi-device sync yet. Those are the next development stage.

## Preview the different interfaces
A dark role switcher at the very top lets you preview:
- Customer
- Kitchen
- Waiter
- Admin

The customer table selector simulates opening the website from a table-specific QR code. The actual QR URL and secure table identification will be connected in the backend stage.

## Screenshots
- [Customer homepage](./screenshots/customer-homepage.png)
- [Customer menu](./screenshots/customer-menu.png)
- [Kitchen dashboard](./screenshots/kitchen-dashboard.png)
- [Waiter floor plan](./screenshots/waiter-floor-plan.png)
- [Waiter floor plan with reservation](./screenshots/waiter-reservation-view.png)
