# APEX Cycling Studio

**Designed for the road ahead.**

A custom Shopify storefront for a fictional premium road cycling apparel brand, inspired by Scandinavian minimalism and modern cycling culture.

## Live storefront

**https://apex-cycling-studio.myshopify.com/**

The storefront is deployed as a published Shopify theme.

As this is a Shopify development store, visitor password protection is enabled. Access credentials are provided separately for assessment.

## About the project

This project was developed as part of the course Utveckling mot E-handelsplattformar (30 YH credits) at Medieinstitutet, Fullstack Developer (FSU25D).

The objective was to develop a dynamic e-commerce solution using an established platform, create a custom storefront and implement additional functionality that improves the customer experience.

## Features

- Custom Shopify Liquid theme
- Responsive storefront
- Configurable homepage sections
- Reusable product card components
- Product and collection management through Shopify Admin
- Product variants and custom metafields
- Product pages, shopping cart and Shopify checkout
- Interactive Ride Kit Finder
- Google Analytics 4 integration through Google Tag Manager
- Consent-aware analytics tracking

## Ride Kit Finder

Ride Kit Finder is a custom product recommendation feature that helps customers discover cycling apparel based on expected outdoor temperature and ride type.

The recommendation logic considers:

- Minimum and maximum recommended temperatures
- Endurance or race riding
- Product availability
- Valid product recommendation data

All product information is retrieved dynamically from Shopify. Recommendations update immediately when the customer changes the selected conditions.

The feature is implemented using Liquid and vanilla JavaScript without external dependencies.

[Read the technical documentation](docs/ride-kit-finder.md).

## Tech stack

| Technology | Purpose |
|---|---|
| Shopify | E-commerce platform, CMS and hosting |
| Liquid | Server-side template rendering |
| HTML | Storefront structure |
| CSS | Styling and responsive layouts |
| JavaScript | Recommendation logic and user interaction |
| Google Tag Manager | Tag and event management |
| Google Analytics 4 | Storefront analytics |
| Shopify CLI | Local development and deployment |
| Git and GitHub | Version control |

## Project structure

    assets/
      ride-kit-finder.js
    config/
    layout/
      theme.liquid
    sections/
      apex-hero.liquid
      apex-featured-collection.liquid
      ride-kit-finder.liquid
    snippets/
      product-card.liquid
    templates/
    docs/
      product-data.md
      ride-kit-finder.md
      analytics/
        README.md
        shopify-custom-pixel.js

## Local development

Prerequisites:

- Node.js
- Shopify CLI
- Access to a Shopify development store

Clone the repository:

```bash
git clone https://github.com/oscwer/apex-cycling-studio.git
cd apex-cycling-studio
```

Install Shopify CLI:

```bash
npm install -g @shopify/cli@latest
```

Start the development server:

```bash
shopify theme dev --store apex-cycling-studio.myshopify.com --theme-editor-sync
```

The development store requires authorized Shopify access.

Products, collections, images, metafields, navigation and analytics settings are managed separately in Shopify Admin and are not automatically created by cloning this repository.

## Testing

The storefront has been manually tested for:

- Navigation and responsive layouts
- Product information and variants
- Shopping cart functionality
- Checkout access
- Recommendation logic and temperature boundaries
- Missing recommendation data and unavailable products
- Analytics integration and consent handling

Run the Shopify theme code checker:

```bash
shopify theme check
```

The final acceptance test was completed on December 25, 2026.

## Documentation

- [Product data model](docs/product-data.md)
- [Ride Kit Finder](docs/ride-kit-finder.md)
- [Analytics integration](docs/analytics/README.md)

## Credits

The project is based on the [Shopify Skeleton Theme](https://github.com/Shopify/skeleton-theme). See [LICENSE.md](LICENSE.md) for the applicable license terms.

Hero photography: Óscar Aguilar Elías, via Unsplash. (https://unsplash.com/photos/two-cyclist-on-road-during-golden-hour-B5p9If-Xic8)

Product imagery: AI-generated using OpenAI ChatGPT for this fictional cycling apparel brand.

AI-assisted development was used for technical guidance, implementation support, debugging and documentation.

## Disclaimer

APEX Cycling Studio is a fictional brand created for educational purposes. Product descriptions, prices and temperature recommendations are demonstration data.

The storefront is not intended for real commercial transactions.

## Project status

Completed and deployed on December 25, 2026.