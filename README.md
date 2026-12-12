# #007 Real Estate — Intermediate

A homes explorer with filtering, sorting, favourites, listing details, and a home-loan EMI estimator. **All 12 listings are fictional SAMPLE DATA** — not real properties for sale.

## Features
- Sample listings across Bengaluru, Hyderabad, Chennai, Pune, Mumbai, Anantapur, Coimbatore
- Search by title/area/city; filter by city, type (Apartment/Villa/Plot/Independent House), minimum bedrooms, max price
- Sort by price, area, or bedrooms; live result count; empty state when nothing matches
- Favourite listings (persisted in `localStorage`) with a favourites-only view
- Detail dialog per listing with description, price/area, and an EMI calculator (loan amount, interest %, years) with validation
- Inline SVG illustration generated per listing — no external images

## How to run
Open `index.html` in any browser (double-click). No server, install, or internet needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript. No external fonts, images, libraries, or APIs.

## Honest limits
- Listings and prices are invented sample data for demonstration; there is no real inventory, agent contact, booking, or map.
- EMI output is a standard amortisation estimate, not a loan offer or financial advice.

Built by MITHAIGHAR TOUFIQ
