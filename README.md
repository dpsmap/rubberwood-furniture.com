# Moe Mya Chai Co., Ltd. — Corporate Website Redesign

A responsive, premium corporate website built with plain HTML5, CSS3 and JavaScript. The project uses separate `styles/` and `scripts/` folders and serves its local asset inventory from `assets/images/`.

## Run locally

From this directory, start a local static server:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## One-page website

Home, About, Products, Gallery and Contact appear as vertically scrollable sections on `index.html`. The navigation scrolls to each section, and the previous Products, Gallery and Contact URLs redirect to their matching sections. The mobile menu, section reveals and gallery lightbox work without a framework or backend.

## Source and image policy

Company facts and contact details were verified against [the official website](https://rubberwood-furniture.com/). Six JPEG files published on that site are retained in `assets/images/` for source review, but are not displayed because they contain watermarks and generic stock scenes. Fourteen user-provided product photos are used across the About, product and gallery sections. The user-provided logo appears in the header and footer, and a user-provided bedroom-study photo is shown in full in the Home hero. See `assets/images/ASSET-SOURCES.md` for the asset inventory.

## Verified information used

Moe Mya Chai Co., Ltd. describes itself as a rubberwood-based furniture manufacturer and exporter, established in 2002. It says it supplies customized furniture for hotels, restaurants, schools, offices and residences to the local market and exports semi-finished parts including S4S, cut stock and finger-joint laminated board. Its stated supply chain begins with quality wood extraction and continues through finished-goods manufacturing, using impregnation and kiln-dry processing. All contact and production-center locations shown here are transcribed from the official site.
