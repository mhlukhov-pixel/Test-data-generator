# Test data generator

Static HTML/CSS/JavaScript toolkit for authorized manual QA. GitHub Pages serves the repository root.

Country tabs populate a synthetic John Due identity with reference addresses of public institutions. Street/city/region/postal code are kept together and source-linked in `data.js`. These are not residential addresses or proof of the synthetic person's residence; product acceptance is not guaranteed. UK/CA numbers use fiction ranges; AU uses an example number. Other phone fields deliberately remain placeholders instead of potentially assigning a stranger's number.

Bank fixtures link to provider documentation. A valid checksum is not proof of account existence, ownership, or a working live bank redirect. No live-payment or antifraud-bypass functionality is included. Some banks have no verified fixture; authorized testers can save their own QA fixtures locally. Local storage is not encrypted: never put credentials or production bank accounts in it. Switching banks does not regenerate the profile.

## Sources

- https://docs.stripe.com/testing#test-a-non-card-payment-method
- https://developer.sendpayments.com/user-guides/api-reference-guides/sandbox/testing-in-the-sandbox/example-routing-codes-and-ibans

Examples are provider-scoped, not universally accepted payment credentials. Generic IT/FR samples are intentionally not assigned to a named bank.

## Development

Run `npm test`. Serve the root with a static HTTP server. No build, API key, account registration, or server-side code required. Lucide icons are loaded from a pinned CDN URL; bank favicons come from Google's favicon service, with initials as fallback.
