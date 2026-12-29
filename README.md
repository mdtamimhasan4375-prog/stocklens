# StockLens — Stock Photography Marketplace

Site #153 in MD Tamim Hasan's professional websites pipeline. An original fictional
stock photography marketplace with Bangladesh-flavoured pricing in taka (৳),
bKash / Nagad / card checkout, and instant downloads.

## Design
Clean light gallery aesthetic: deep teal/emerald primary with amber accents,
big search hero over a mountain-lake photograph, category chips, CSS-columns
masonry photo grid, hover actions on photo cards (save to lightbox, add to
cart, quick view), dark/light theme toggle persisted in localStorage.

## Pages (21)
`index` (hero search, trending searches, categories, trending masonry,
collections, contributor spotlight, pricing teaser, testimonials, animated
stats) · `browse` (search + category/orientation/colour filters, 5 sorts,
grid/list toggle) · `photo` (watermark-tiled preview, Standard/Extended
licenses, 3 download sizes, contributor card, similar photos, owned-license
download state) · `collections` + `collection` (add-all-to-cart/lightbox) ·
`contributors` (search/sort) + `contributor` (follow toggle, portfolio) ·
`sell` (earnings calculator sliders, contributor application + first-photo
submission stored locally with reference code) · `pricing` (3 credit packs +
3 subscriptions, license comparison table) · `cart` (promo code LENS15 = 15%
off) · `checkout` (bKash/Nagad/card validation, order confirmation with order
ID, license codes and working download buttons) · `login` / `signup` /
`forgot` (salted SHA-256 password hashes via crypto.subtle, reset-code flow) ·
`dashboard` (licenses + CSV export, multiple lightboxes, orders, contributor
submissions, profile + password settings) · `blog` + `article` · `about` ·
`contact` (validated form with reference code) · `faq` (accordion) · `404`.

## Catalogue & images
34 photos across 9 categories (Nature, City, People, Food, Business, Travel,
Animals, Architecture, Abstract), each with title, contributor, tags,
download count, taka price, credit price, orientation, dominant colour and
dimensions. All 34 photographs were downloaded from Pexels (Pexels License)
into `images/` at max 1100px wide — see `images/SOURCES.md` for every file,
subject, Pexels ID and source URL. Subjects were visually verified against a
contact sheet before titling. No hotlinking.

## Tech
Static HTML/CSS/JS (`style.css` + `app.js`, small HTML shells), GitHub Pages
compatible, phone-responsive. All state (accounts, session, cart, lightboxes,
orders, licenses, submissions, theme) persists in localStorage. Passwords are
stored only as per-user salted SHA-256 hashes — never in plain text, never
sent anywhere.
