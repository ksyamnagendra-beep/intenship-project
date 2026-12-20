# Room & Root

A responsive home and room essentials store built with Express, MongoDB, HTML, CSS, and browser JavaScript. Prices are listed in Indian rupees (INR). It includes a searchable product catalog, product detail pages, a persistent browser cart, customer accounts, checkout, inventory updates, order history, and a guide to sample credit-card offers.

## Run locally

1. Make sure MongoDB is running at `mongodb://127.0.0.1:27017`.
2. Copy `.env.example` to `.env` and set a private `JWT_SECRET`.
3. Run `npm install`.
4. Run `npm run seed` to add the room-product catalog.
5. Run `npm start` and open http://127.0.0.1:3000.

Run the API integration tests with `npm test`. The health endpoint is `/api/health`. Orders are saved in MongoDB; payment processing is not configured. Selecting a sample card offer applies a demo discount to an eligible cart and order total, but the app does not verify card ownership or charge a payment.

Order history can be archived and restored without deleting records. Demo return requests are available after an order is marked shipped. Set `SUPPORT_EMAIL` in `.env` or your hosting environment to enable the Contact support action.

## Deploy for a portfolio

This project includes a Render Blueprint in `render.yaml`.

1. Push the project to a GitHub repository. Do not commit `.env` or database credentials.
2. Create a MongoDB Atlas cluster and database user. Copy the Atlas connection URI and replace its password placeholder. Use a strong, unique password.
3. Before deploying, seed the Atlas database: put the Atlas URI in your local `.env` as `MONGODB_URI`, then run `npm run seed`. The seed command adds missing products and preserves existing stock.
4. In Render, choose **New → Blueprint**, connect the GitHub repository, and apply `render.yaml`.
5. When prompted, provide `MONGODB_URI`. Render generates `JWT_SECRET`; keep both values private.
6. After deployment, open the Render service URL and confirm `/api/health` returns `{"status":"ok","database":"connected"}`.

For an Atlas classroom/demo deployment, allow network access from Render in Atlas Network Access. A broad `0.0.0.0/0` rule is convenient for a temporary demo but should only be used with a strong database password and should be removed when no longer needed. Test registration, login, product search, cart, checkout, and order cancellation on the deployed URL before adding it to a resume.
