---
created: "2026-12-02"
updated: "2026-12-03T11:16:30-07:00"
coverage_start: "2025-07-21"
coverage_end: "2025-12-31"
record_type: "Retrospective domain migration log"
source_domain: "keylinktransport.com"
destination_domain: "keylinktransport.ca"
---

# Migration log for the move from .com to .ca

Keylink dates the start of its GoDaddy to Squarespace transition to July 21, 2025. The Canadian registry records registration of `keylinktransport.ca` at **20:34 UTC on July 21, 2025**. The first public response on the new domain and the activation time of any forwarding on the old domain remain unverified. [.ca registry record](https://rdap.ca.fury.ca/rdap/domain/keylinktransport.ca)

The signed certificate for the apex domain has a validity start of **July 22, 2025 at 03:12 UTC**, which was **July 21 at 8:12 p.m. in Vancouver**. The certificate confirms that the domain was named in a TLS certificate that evening. The DNS destination, HTTP response and site content are separate observations. [Archived public certificate](../../../squarespace-era/domain/2025-07-keylinktransport-ca.pem) · [Certificate transparency record](https://crt.sh/?id=19824705486)

## Evidence for the old and new addresses

| Address | What the record establishes | How it informs the migration |
| --- | --- | --- |
| `www.keylinktransport.com/` | A July 25, 2024 capture contains a browser script that points to `/lander`. The response does not name the .ca domain. [Archived homepage](https://web.archive.org/web/20240725061838id_/https://www.keylinktransport.com/) | The original homepage is a known entry address. Its prior behaviour provides no evidence of an HTTP redirect during the move. |
| `keylinktransport.ca/` and `/about` | The Squarespace inventory describes pages for freight services and the company profile. [Site inventory](https://github.com/keylinktransportcanada/keylink-website/blob/c4faebbd0d4d746649fb46e4fca8d8086bf66998/keylink%20website/research/01-client-brand.md#site-architecture) | The .ca homepage is the proposed equivalent for the old homepage. Match other old addresses by their recovered content. |
| `/appointments`, `/contact` and `/contact-6` on .ca | The inventory identifies separate booking, quote and employment destinations. [Page descriptions](https://github.com/keylinktransportcanada/keylink-website/blob/c4faebbd0d4d746649fb46e4fca8d8086bf66998/keylink%20website/research/01-client-brand.md#existing-content--all-pages) | Assign old booking links to booking, pricing links to the quote form and recruitment links to careers. The old page slugs are unknown. |

## Evidence needed to close the migration log

For each recovered .com URL, record the intended .ca page and any preserved HTTP response, including the date, status, `Location` value and final URL. An old-domain DNS record alone cannot show which page a visitor reached. A dated sitemap or Search Console export for the new property could establish when the new addresses were submitted or began appearing in search. The available records establish neither a completed redirect set nor traffic or ranking changes during 2025. [Google's site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
