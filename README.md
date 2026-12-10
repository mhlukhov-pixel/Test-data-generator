# Test data generator

Static HTML/CSS/JavaScript toolkit for authorized manual QA. GitHub Pages serves the repository root.

Country tabs populate a synthetic John Due identity with reference addresses of public institutions. Street/city/region/postal code are kept together and source-linked in `data.js`. These are not residential addresses or proof of the synthetic person's residence; product acceptance is not guaranteed. UK/CA numbers use fiction ranges; AU uses an example number. DE/IT/AT/FR/NL/CH/IN/BR use supplied phone masks ending in literal `XXX`; copying preserves that mask and omits the country calling code. The supplied IN value is retained as given, not certified as a valid Indian mobile format. A masked phone is not a complete numeric phone number and cannot receive OTP.

Bank fixtures link to provider documentation. A valid checksum is not proof of account existence, ownership, or a working live bank redirect. No live-payment or antifraud-bypass functionality is included. Some banks have no verified fixture; authorized testers can save their own QA fixtures locally. Local storage is not encrypted: never put credentials or production bank accounts in it. Switching banks does not regenerate the profile.

Visa, Mastercard and UnionPay tabs contain the supplied static QA card fixtures, shared across every country. Card numbers are displayed in groups of four and copied as digits only; expiry and CVC have separate copy controls. These fixtures are not certified for any specific provider. Changing countries preserves the selected card system.

## Sources

- https://docs.stripe.com/testing#test-a-non-card-payment-method
- https://developer.sendpayments.com/user-guides/api-reference-guides/sandbox/testing-in-the-sandbox/example-routing-codes-and-ibans

Examples are provider-scoped, not universally accepted payment credentials. Generic IT/FR samples are intentionally not assigned to a named bank.

## Development

Run `npm test`. Serve the root with a static HTTP server. No build, API key, account registration, or server-side code required. Lucide icons are loaded from a pinned CDN URL; bank favicons come from Google's favicon service, with initials as fallback.
