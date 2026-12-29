# Harry Winston demo API specification

## Target files
- harry-winston/backend/src/server.js
- harry-winston/backend/src/data.js

## Data
- Public navigation structure, campaign slides, collection cards and product examples.
- Salon sample records for local city filtering.
- All records are demonstration content and stored in memory.

## Routes
- GET /api/health
- GET /api/navigation
- GET /api/campaigns
- GET /api/collections?segment=
- GET /api/products?segment=&q=
- GET /api/products/:slug
- GET /api/salons?city=
- POST /api/appointments (validate name, email, city and request type; acknowledge locally)
- POST /api/newsletter (validate email and acknowledge locally)

## Safety and behavior
- Do not contact Harry Winston or submit customer data externally.
- Do not implement payment, checkout or real appointment booking.
- Return JSON, sensible 400/404 status codes and CORS for the Vite dev origin.
