# NOCTURNE HOUSE — Shop Upgrade QA

## Added
- Full House Archive shop page with 120 catalog entries across 7 families.
- Homepage category cards deep-link to pre-filtered catalog views.
- Search, family filtering, tonal-character filtering, price range, availability filtering, and sorting.
- Keyboard-accessible product cards and quick-view dialog.
- Product quick view includes price, tones, specs, status, and a reserve-for-audition action.
- Selected catalog piece is carried into the audition page via URL and pre-populates the audition note.
- Homepage search icon now opens the House Archive.

## Catalog volume
- Electric guitars: 24
- Acoustic guitars: 18
- Bass guitars: 16
- Keyboards & pianos: 18
- Drums & percussion: 16
- Studio & recording: 14
- Accessories & listening: 14
- Total: 120

## Checks
- `assets/shop.js` syntax: passed
- `assets/audition.js` syntax: passed
- Production build: passed
- `/`: HTTP 200
- `/shop.html`: HTTP 200
- `/shop.html?category=electric`: HTTP 200
- `/soundprint.html`: HTTP 200
- `/audition.html?piece=...`: HTTP 200
- `/assets/shop.js`: HTTP 200
- `/assets/shop.css`: HTTP 200

## Note
Product names, prices, specifications, and inventory status are fictional concept data for this portfolio storefront. They are intentionally not represented as real manufacturer inventory.
