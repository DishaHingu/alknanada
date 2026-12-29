# Harry Winston homepage specification

## Reference
- URL: https://www.harrywinston.com/en
- Page content inspected on 27 November 2026.
- Required route: /
- Interaction model: timed and click-controlled hero; hover/click mega navigation; search submit; newsletter submit; campaign and category navigation.

## Source page structure
1. Skip navigation links, search, centered House wordmark and main navigation.
2. Main nav: The House, High Jewelry, Fine Jewelry, Engagement and Bridal, Watches, Accessories, Services.
3. Quick links: Salon Locator, Schedule an Appointment, Request Assistance, Explore our Catalog.
4. Campaign carousel: The Art of Giving; An Enduring Romance; Wondrous Timepieces; A Season to Celebrate; Rare Jewels of the World.
5. Salon finder / “Find My Harry Winston”.
6. Newsletter sign-up.
7. Footer services, corporate, legal, language and social links.

## Visual direction
- Restrained luxury presentation, large serif wordmark, white and deep midnight-blue fields, generous open space, fine gray dividers.
- Desktop header is centered and spacious; mobile navigation condenses to a menu button and search.
- Campaign photography is wide, edge-to-edge and transitions between slides.
- Supporting pages use editorial imagery, restrained text, generous margins and prominent category titles.

## Interaction states
- Main category nav opens a wide mega menu on hover or click. On mobile it opens as an accordion.
- Search button reveals or focuses a search input; submit routes to /search?q=...
- Carousel controls move among all five campaign slides; automatic advancement is enabled.
- Newsletter submit sends an address to the local demo API and displays success or validation feedback.

## Assets
- Prefer original public Harry Winston CDN images. Known image resources from live product pages:
  - https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_a.png?rev=1be9cb971f5f4285b567834a21baeef1
  - https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_b.png?rev=c5df54eafe6b497fa6c1a3a83bf94c98
  - https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_sardinia_1d.jpg?rev=65448f77f5c9413194e6cf98ae829ca1
  - https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_tahiti_1d.jpg?rev=924e57b532964c80848e7b12d1c67783
- Browser screenshots and image download are unavailable in this environment; assets may be referenced remotely from the public CDN.

## Extraction limitation
The computer browser host is unavailable. Page text, route hierarchy and image resource URLs were inspected through the web reader, but exact computed CSS, responsive screenshots and hover measurements could not be collected. Dimensions in the authored CSS are approximate rather than source-computed.
