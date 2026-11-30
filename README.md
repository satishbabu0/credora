# Credora — INT252 React demonstration

Node 20.19+ or 22+. Run `npm install`, `npm run dev`, then open the URL printed by Vite. `npm run build` creates dist; deploy with Vercel Vite preset. Demo admin: admin@credora.demo; demo student: student@credora.demo; both use Demo@123. Quick-fill buttons are on login. Reset from portal sidebar.

## Architecture
React 19, Vite, React Router, Tailwind 4, Context/useReducer, localStorage, Papa Parse, jsPDF, QRCode and html5-qrcode. src/context/store.jsx contains state and actions; src/data/seedData.js contains demo records and validation; src/App.jsx contains routes; src/components and src/pages contain UI modules; src/styles/style.css contains responsive design.

## Limitations
Academic browser-only prototype, not production security. Passwords are stored locally in plain text; never enter real credentials. Local role guards are not authorization. QR links resolve records only in browsers with matching local data. New records do not synchronize across devices. Audit checksum is noncryptographic and can be rewritten. PDF is explicitly a demonstration, not an official signed document. Camera requires HTTPS or localhost. No external deployment or repository modification performed.

## Manual acceptance checklist (not executed)
- Sign in as admin; issue a credential to student@credora.demo; verify ID publicly.
- Revoke with reason; verify revoked status; restore and check expiry behavior.
- Upload sample CSV, then a CSV with invalid email; check row errors and valid-only issuance.
- Sign out, sign in as student; check only own records; download PDF and scan its QR.
- Test camera permission denial and image upload; check manual fallback.
- Refresh and verify persistence; check audit chain; reset demo data.
- Check 360px and 1440px widths, keyboard navigation and unknown routes.
