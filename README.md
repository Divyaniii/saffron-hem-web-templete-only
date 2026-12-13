# Saffron Hem

Restaurant and café website built with React, Vite, plain CSS and Lucide icons.

## Run it
    npm install
    npm run dev          # local development
    npm run build        # production files in dist/
    npm run preview:file # single HTML file you can double-click

## Connect the forms
Copy `.env.example` to `.env` and set the endpoint URLs. Each form sends a JSON POST.
- Without an endpoint, the site says the booking or message was **not** sent.
- A 2xx response shows "Request received".
- "Booking confirmed" appears only if the response body is `{"status":"confirmed"}`.

Check availability and validate input on your server too.

## Replace before launch
| What | Where |
|---|---|
| Address, phone, email, hours, map, social links | `src/data/site.js` |
| Dishes, prices, specials | `src/data/menu.js` |
| Photos (Unsplash links) | `src/data/images.js`, `src/data/menu.js`, `Gallery.jsx` |
| Sample statistics | `src/components/About.jsx` |
| Sample reviews | `src/components/Reviews.jsx` |
| Page title, description, share image | `index.html` |

Booking hours are also written in the validation message in `Reservation.jsx` and in `Hero.jsx`.
The page renders in the browser; for stronger SEO, consider pre-rendering it.
