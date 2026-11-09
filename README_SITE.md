# CurrencyFlow web experience

An original, responsive international money product site inspired by the broad information architecture and interaction patterns of Wise. The brand, copy, illustrations, and layout details are original CurrencyFlow work.

## Run locally

Open `index.html` in a browser, or serve this folder with:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The conversion widget requests current indicative exchange rates from the open.er-api.com public endpoint and uses an in-page fallback if that service is unavailable. The transfer fee is a demonstration estimate, not a production quote.

## Backend integration

This project is a static front end. The account, login, and transfer dialogs are demonstration interactions; they do not create accounts or move money. For production, connect these flows to a secure backend for authentication, identity verification, transaction quotes, funding, payout, fraud checks, reconciliation, and support. Keep API secrets and regulated payment operations server-side. Replace the demo fee calculation in `app.js` with a quote endpoint that returns fees, rate, recipient total, and expiry together.
