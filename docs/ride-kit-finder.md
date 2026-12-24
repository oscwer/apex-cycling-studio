# Ride Kit Finder

## Purpose

Ride Kit Finder is an interactive product recommendation tool that helps customers discover suitable cycling apparel based on expected outdoor temperature and ride type.

The feature is implemented using Shopify Liquid and vanilla JavaScript, without external APIs or dependencies.

## Architecture

1. Products and recommendation metafields are managed through Shopify Admin.
2. Liquid retrieves products from the Ride Kit collection.
3. Product cards and recommendation data are rendered as HTML.
4. JavaScript reads and validates the data attributes.
5. The recommendation algorithm filters products based on user input.
6. Matching product cards are displayed dynamically without reloading the page.

## Implementation

| File | Responsibility |
|---|---|
| `sections/ride-kit-finder.liquid` | User interface and product data |
| `assets/ride-kit-finder.js` | Validation, filtering and user interaction |
| `snippets/product-card.liquid` | Reusable product presentation |
| `layout/theme.liquid` | JavaScript module loading |
| `templates/index.json` | Homepage section configuration |

## JavaScript functions

- `parseTemperature()` – converts and validates temperature values.
- `getRideProducts()` – extracts product data from the DOM.
- `getRecommendations()` – filters products according to the recommendation rules.
- `initRideKitFinder()` – initializes the user interface and event listeners.
- `updateRecommendations()` – updates the displayed results when user input changes.

## Recommendation rules

A product is recommended when:

- It is available for purchase.
- Both temperature metafields contain valid integer values.
- The selected temperature is within the recommended range, including its boundaries.
- The product's ride type matches the selected ride type or is set to `all`.

Products with missing or invalid recommendation data are excluded.

## Test cases

Expected results using the demonstration product catalog with all products available:

| Temperature | Ride type | Expected matches |
|---:|---|---:|
| 0 °C | Endurance | 2 |
| 5 °C | Endurance | 3 |
| 13 °C | Race | 4 |
| 15 °C | Endurance | 3 |
| 15 °C | Race | 3 |
| 20 °C | Race | 2 |
| 35 °C | Endurance | 2 |
| 40 °C | Race | 0 |

Additional checks include missing metafields, unavailable products, responsive layout and section reinitialization in the Shopify Theme Editor.

## Administration

Products can be added to or removed from the Ride Kit collection through Shopify Admin.

Recommendation criteria can be updated through product metafields without modifying the storefront code.

See [Product Data Model](product-data.md) for further information.

## Limitations

- Recommendations are rule-based rather than AI-generated.
- Weather conditions are entered manually.
- Recommendations represent individual matching products, not a guaranteed complete outfit.
- Product specifications and temperature ranges are fictional and intended for demonstration purposes.
