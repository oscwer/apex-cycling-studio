# Analytics Integration

## Overview

APEX Cycling Studio uses Google Analytics 4 (GA4) through Google Tag Manager (GTM) to measure storefront page views.

The integration is implemented using a Shopify Custom Pixel rather than embedding tracking scripts directly in the theme.

## Architecture

Shopify Customer Events → Custom Pixel → GTM Data Layer → Google Tag Manager → Google Analytics 4

## Configuration

| Setting | Value |
|---|---|
| GTM Container ID | GTM-NBL5L4RF |
| GA4 Measurement ID | G-GBZ5TL0XRP |
| Shopify Custom Pixel | APEX – GTM & GA4 |
| Shopify event | `page_viewed` |
| GA4 event | `page_view` |

## Google Tag Manager

The published GTM container includes:

- Google Tag – GA4
- GA4 – Page View
- CE – Page Viewed custom event trigger
- DLV – Page Location
- DLV – Page Title

Automatic page view tracking is disabled. Page views are instead triggered explicitly through Shopify Customer Events.

## Shopify Custom Pixel

The pixel is configured under Settings → Customer events in Shopify Admin.

A version-controlled copy of the implementation is available in [shopify-custom-pixel.js](shopify-custom-pixel.js).

This file is documentation of the deployed pixel and is not loaded directly by the Shopify theme.

## Privacy and consent

The integration uses Shopify's customer privacy permissions together with Google Consent Mode v2.

- Analytics storage is denied by default.
- GTM is loaded when analytics processing is allowed.
- Advertising-related consent settings remain denied.
- New page view events are not forwarded when analytics processing is denied.
- URL query parameters and fragments are excluded from the forwarded page location.

## Verification

The integration was tested on December 25, 2026.

- Shopify Pixel Helper confirmed that the custom pixel loaded and received `page_viewed` events.
- GA4 Realtime confirmed incoming storefront page views.
- Page titles were displayed correctly in Google Analytics.
- Consent handling was tested in separate browser sessions.
- Analytics was tested against the published storefront.

## Limitations

The current implementation measures page views on the homepage, product pages, collection pages and cart.

Purchase tracking, revenue tracking, advertising and custom Ride Kit Finder events are outside the scope of this project.

## References

- [Shopify – Creating a Google Tag Manager custom pixel](https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/gtm-tutorial)
- [Shopify – Testing custom pixels](https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing)
- [Google Tag Manager](https://tagmanager.google.com/)
- [Google Analytics](https://analytics.google.com/)
