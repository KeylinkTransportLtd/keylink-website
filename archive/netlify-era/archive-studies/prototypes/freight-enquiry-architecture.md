---
created: "2026-12-02"
updated: "2026-12-02"
coverage_start: "2026-01-01"
coverage_end: "2026-03-31"
record_type: "Retrospective design study"
---

# Freight enquiry design study

## Purpose and provenance

This offline prototype was written on December 2, 2026. It explores how a dispatcher might review a shipper's request during the January through March 2026 Squarespace period. The company archive identifies `/contact` as the quote page. The retained page inventory describes a service date, message and goods-photo upload alongside contact and consent fields. The inventory is a later account of the legacy workflow. [Squarespace contact inventory](https://github.com/keylinktransportcanada/keylink-website/blob/c4faebbd0d4d746649fb46e4fca8d8086bf66998/keylink%20website/research/01-client-brand.md#contact-page)

The .ca registry places the domain registration on July 21, 2025. That puts the domain in the period covered by the study. The registry supplies no information about the site's form fields. [Domain registration record](https://rdap.ca.fury.ca/rdap/domain/keylinktransport.ca)

The fictional terminals, freight options, pallet range and review-copy screen were designed for this reconstruction. The prototype has no established historical source revision or production deployment.

## Run the prototype

Open `freight-enquiry.html` directly in a current browser. Choose **Load sample request**, then **Prepare review copy**. Change the destination from Cascade Sample Yard to Prairie Sample Yard to compare the cross-border and domestic follow-up questions. [Open the prototype](freight-enquiry.html)

## Interaction and data flow

1. The user selects two sample terminals, a requested pickup date, a freight type and a pallet count. Each terminal has an internal key and a country code. All choices stay in the page.
2. Submission validates the required fields, distinct terminals, a date inside the study window and a whole number of pallets from 1 through 40. The date range and pallet bounds define this exercise. They make no claim about carrier capacity or policy.
3. A valid request produces a plain-text dispatch review copy. Comparing the two country codes determines which follow-up question appears. Dispatch would still need to review the shipment before assigning a rate. The screen produces no price, reservation or shipment identifier.
4. Editing an input hides the previous review copy so its details cannot be mistaken for the revised request. Reloading clears the in-memory result.

The form deliberately uses fixed sample choices in place of collecting customer names, email, messages or physical files. The original contact inventory records those features. Their absence limits the study to the operational summary a dispatcher can review.

## Implementation

The HTML contains its own CSS and JavaScript. Native form controls supply keyboard interaction and date/number parsing. Each field has a persistent label and an associated error message. An invalid submission moves focus to the first field needing attention. A valid submission moves focus to the review heading. The **Edit request** button returns focus to pickup. Output is written with `textContent`.

A content security policy permits the inline style and script and blocks network connections and form submissions. There are no tracking scripts, remote fonts, storage APIs or pricing services. The page works from a local file. A browser refresh starts a new exercise.

## Verification

| Scenario | Observed behavior |
| --- | --- |
| Empty form, submitted with the keyboard | Five field errors appear and focus moves to pickup. |
| Sample BC to WA request | Six pallets of crated equipment and the requested February 17 date appear with a cross-border follow-up. |
| BC to AB request with one pallet | The review uses the domestic follow-up and the singular pallet label. |
| Same terminals, April pickup and a fractional pallet count | Delivery, date and pallets each show an error. The first invalid control receives focus. |
| Editing after a review | The stale copy disappears. The result heading and Edit button allow keyboard navigation back to the form. |
| Browser network disabled | The workflow completes with zero HTTP requests and no uncaught JavaScript errors. |
| 320, 375 and 1050 pixel viewport widths | The form and results fit the viewport without horizontal scrolling. |
