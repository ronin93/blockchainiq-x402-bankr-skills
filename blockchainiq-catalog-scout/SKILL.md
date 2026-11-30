---
name: blockchainiq-catalog-scout
description: "Free lookup of Blockchain IQ's x402 catalog: lists resources and prices at or under a cap and confirms the catalog's Base payTo still matches the pinned address. Use to decide what crypto data is worth buying before spending anything."
metadata:
  {
    "clawdbot": { "emoji": "🛡️", "homepage": "https://github.com/ronin93/blockchainiq-x402-bankr-skills", "requires": { "bins": ["node"] } }
  }
---

# Blockchain IQ catalog scout

Free. Lists what Blockchain IQ sells at or under your price cap and checks that the catalog's Base `payTo` still equals the pinned address `0x617dA9383fbA67e86137BC4924b8b7E400fB7C9e`. If `matchesPin` is false, **stop** and tell the owner; do not pay anything.

```bash
cd scripts && npm install --silent
node bq.mjs catalog 0.05
```

Output: `{ payTo, matchesPin, resources: [{ id, method, path, price, title }] }`. Only the two resources below are wired for purchase by these skills; for anything else, read the resource's description and ask the owner before buying, and run the `blockchainiq-spend-guard` rules first.

- `brief` $0.01 → skill `blockchainiq-market-brief`
- `event-risk` $0.05 → skill `blockchainiq-event-risk`

