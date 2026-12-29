# Harry Winston shared navigation and footer spec

## Header
- Always visible on homepage and nested pages.
- Airy pale background, centered HARRY WINSTON wordmark, compact uppercase sans-serif navigation.
- Primary nav items: The House, High Jewelry, Fine Jewelry, Engagement and Bridal, Watches, Accessories, Services.
- Utility links: Salon Locator, Schedule an Appointment, Request Assistance, Explore our Catalog.
- Include search toggle and responsive menu button.
- Hover/click on each primary item reveals a wide mega menu with link columns and a campaign image; mobile uses a toggled accordion panel.
- Route links map to /the-house, /high-jewelry, /fine-jewelry, /engagement-bridal, /timepieces, /accessories, /services, /salon-locator, /appointment, /assistance and /catalogs.

## Footer
- A closing “Find My Harry Winston” salon invitation precedes the newsletter and multi-column legal/service footer.
- Newsletter copy: “Subscribe to Newsletters” and “We look forward to welcoming you to the extraordinary world of Harry Winston, where our legacy becomes yours.”
- Newsletter form posts only to the local demo API at /api/newsletter.
- Footer groups cover Services, Corporate, Legal Terms, Follow Us and locale/language.
- Responsive grid collapses to disclosure-style groups on small screens.

## Target files
- harry-winston/frontend/src/components/SiteHeader.jsx
- harry-winston/frontend/src/components/SiteFooter.jsx

## Extraction note
Exact computed styles are not available because the browser host is unavailable; sizes, spacing and responsive CSS are implementation values derived from the text hierarchy and luxury editorial direction.
