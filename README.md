
# Angular 16 E‑Commerce (Full-Stack Starter)

A production-ready starter for an Angular 16 e‑commerce app with a Node/Express API. 
It showcases **standalone components**, **signals** (for cart state), **functional guards**, and an **HTTP interceptor** for JWT auth.

## What you get
- Angular 16 frontend (standalone, no NgModules)
- Auth (login), route guarding, interceptor
- Product catalog + product detail
- Cart (signals + localStorage persistence)
- Checkout and Orders (protected)
- Simple Node/Express backend with JWT, sample data

## Quick start

### 1) Backend (API)
```bash
cd backend
npm install
npm run dev
# API runs at http://localhost:4000
```

Test credentials (seeded):
- **user**: user@example.com / password: `password123`
- **admin**: admin@example.com / password: `admin123`

### 2) Frontend (Angular 16)
You can either create a fresh Angular workspace and replace `src/`, or place these sources into an existing Angular 16 project.

**Option A: Create workspace via CLI, then copy src**
```bash
# ensure Node 18+ and Angular CLI 16+ are installed
npm install -g @angular/cli@16
ng new shop --routing=false --style=scss
cd shop
# remove generated src and replace with this prepared one
rm -rf src
cp -R ../frontend/src ./src

# add dependencies
npm install
npm install jwt-decode

# serve
ng serve -o
```

**Option B: Integrate manually**
- Create an Angular 16 app and copy the `src/` folder contents into your project.
- Ensure you have the following in `package.json`:
  - `"@angular/*": "^16.x"`, `"rxjs": "^7.8"`, `"zone.js": "^0.13"`
  - Also install `jwt-decode`.

### Environment
The API base URL defaults to `http://localhost:4000`. Update it in `src/environments/environment.ts` if needed.

---

## Features overview
- **Routing**: `/` (catalog), `/product/:id`, `/cart`, `/checkout` (protected), `/orders` (protected), `/login`, `/register`
- **Signals**: `CartStore` for items, count, total
- **Auth**: `AuthService` with JWT; `authGuard` functional guard; `authInterceptor` attaches token
- **Persistence**: cart in localStorage, auth token in localStorage
- **Backend**: Express with in-memory JSON (products, users, orders). JWT-based endpoints

## Next steps / extensions
- Add payments (Stripe elements)
- Add search & filters
- Pagination and server-side sorting
- Admin: product CRUD, inventory management
- SSR (Angular Universal) and SEO enhancements

Happy building! 🚀
