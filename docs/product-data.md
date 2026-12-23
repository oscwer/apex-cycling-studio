# Product Data Model

## Overview

All products are managed through Shopify Admin.
The storefront retrieves product data dynamically
using Liquid.

The Ride Kit Finder will use custom product metafields
to recommend products based on temperature and ride type.

## Product metafields

| Namespace and key | Type | Description |
|---|---|---|
| custom.min_temperature | Integer | Minimum temperature in Celsius |
| custom.max_temperature | Integer | Maximum temperature in Celsius |
| custom.ride_type | Single line text | Recommended ride type |

Temperature values are restricted to -20–50 °C.

Supported ride types:

- all
- endurance
- race

## Product catalog

| Product | Price (SEK) | Min °C | Max °C | Ride type |
|---|---:|---:|---:|---|
| Lightweight Jersey | 1495 | 13 | 35 | all |
| Thermal Long Sleeve Jersey | 1895 | 0 | 13 | all |
| Windproof Gilet | 1295 | 5 | 19 | all |
| Endurance Bib Shorts | 2195 | 10 | 35 | endurance |
| Race Bib Shorts | 2495 | 10 | 35 | race |
| Thermal Bib Tights | 2695 | 0 | 11 | all |

All products have four size variants: S, M, L and XL.

Product data and temperature ranges are fictional
and intended for demonstration purposes.

## Collections

| Collection | Handle |
|---|---|
| Jerseys & Layers | jerseys-layers |
| Bib Shorts & Tights | bib-shorts-tights |
| Ride Kit | ride-kit |

The Ride Kit collection will serve as the product
source for the recommendation tool.

## Recommendation rules

A product should be recommended when:

- The product is available.
- Both temperature metafields have valid values.
- The selected temperature is within the product's range.
- The ride type matches the selected ride type or is "all".

Temperature boundaries are inclusive.

Products with missing or invalid recommendation data
should be excluded.

## Administration

Products, collections and metafield values can be
updated through Shopify Admin without modifying
the storefront code.