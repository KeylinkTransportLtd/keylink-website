---
period_start: "2026-04-14"
official_go_live: "2026-04-14"
archive_commit_at: "2026-04-14T12:00:00-07:00"
date_source: "Keylink company timeline"
record_type: "Retrospective launch record"
domain: "keylinktransport.ca"
---

# From Squarespace to Netlify

April 14, 2026 is Keylink's official go-live date for the custom website. Customers kept the same .ca domain. Page layout, navigation and routing moved from Squarespace into HTML, CSS and JavaScript maintained in Git. The former booking, quote and careers addresses are recorded in the [Squarespace content map](../archive-studies/legacy/squarespace/content-map.md).

## Where the custom site lives

The repository configures Netlify to publish the `site/` directory. The homepage is `site/index.html`, shared styles are in `site/css/main.css`, and shared browser behavior is in `site/js/main.js`. The following mappings describe the versioned routing configuration. [Netlify configuration](https://github.com/keylinktransportcanada/keylink-website/blob/9362ba99d155be11c549cdfb8ce73c76a5cec099/netlify.toml) · [Site routing rules](https://github.com/keylinktransportcanada/keylink-website/blob/9362ba99d155be11c549cdfb8ce73c76a5cec099/site/_redirects)

| Squarespace address | Handling in the custom site |
| --- | --- |
| `/about` | Serves the company profile from `site/about.html`. |
| `/contact` | Serves the freight enquiry page from `site/contact.html`. |
| `/appointments` | Redirects permanently to `/contact`. |
| `/contact-6` | The former application URL redirects to `/contact.html`. Applicants reach the dedicated application page at `/careers`. |

## Launch date and archive time

Keylink selected noon Vancouver time (19:00 UTC) on April 14 for the archive commit, following the convention used for the GoDaddy and Squarespace records. Netlify lists production attempts on the launch date, including cancellations. The exact time the site first served production traffic remains unverified. [Netlify production deploy history](https://app.netlify.com/projects/keylinktransport/deploys)
