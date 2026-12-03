---
period_start: "2025-07-21"
period_end: "2026-03-31"
record_type: "Retrospective domain transition notes"
---

# Moving the public website from .com to .ca

On July 21, 2025, Keylink began moving its public website from the GoDaddy site at `keylinktransport.com` to Squarespace at `keylinktransport.ca`. The .ca registry records the new domain's registration that day at 20:34 UTC. The exact time when visitors first reached Squarespace on the new address remains unknown. [.ca domain registration record](https://rdap.ca.fury.ca/rdap/domain/keylinktransport.ca)

| Part of the transition | What the record supports | Evidence needed for a dated result |
| --- | --- | --- |
| New public address | The Squarespace inventory lists the .ca homepage, company profile, booking, quote and careers pages. | A dated Squarespace domain settings export showing the primary hostname |
| Traffic from the old domain | The .com homepage is a known entry point. Individual forwarding rules are unknown. | A saved redirect response showing the original URL, HTTP status and final .ca URL |
| Customer email | The contact inventory lists addresses on both domains. Website migration alone does not establish a mailbox move. | Mail routing records or a dated delivery check for each published address |

For redirect reconciliation, start with the old homepage, then use each recovered GoDaddy page address. Match its subject to the [Squarespace content map](content-map.md) before assigning a destination. Keep the two contact journeys separate when checking old bookmarks. [Contact inventory](https://github.com/keylinktransportcanada/keylink-website/blob/c4faebbd0d4d746649fb46e4fca8d8086bf66998/research/01-client-brand.md#contact-page)
