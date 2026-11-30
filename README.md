# blockchainiq-x402-bankr-skills

Four [Bankr skills](https://github.com/BankrBot/skills) that let an agent buy [Blockchain IQ](https://www.blockchainiq.co/agents) crypto data over **x402** (USDC on Base) without being talked into paying more, or paying someone else.

> **Build contest entry:** Blockchain IQ Happy Holidays Build Contest, slot **Bankr skills package (3+ skills)**. Working paid call: `brief` ($0.01), settlement tx `0x9e25a873cdce02060caab4fc8b6adb9139c7d7a37209aded9253819eb8988123` on Base.

| Skill | What it does | Cost |
|---|---|---|
| [`blockchainiq-spend-guard`](blockchainiq-spend-guard/SKILL.md) | Rules + free preflight: checks the live 402 quote against the pinned recipient, network, asset and cap before anything is signed | free |
| [`blockchainiq-catalog-scout`](blockchainiq-catalog-scout/SKILL.md) | Lists catalog resources under a price cap and confirms the catalog's Base `payTo` still equals the pin | free |
| [`blockchainiq-market-brief`](blockchainiq-market-brief/SKILL.md) | Buys the market brief (BTC/ETH/SOL/XRP, next-48h events, risk flags) | $0.01 |
| [`blockchainiq-event-risk`](blockchainiq-event-risk/SKILL.md) | Buys 7 days of data releases, central bank decisions, auctions and crypto milestones | $0.05 |

## Install into a Bankr agent

```
install the blockchainiq-market-brief skill from https://github.com/ronin93/blockchainiq-x402-bankr-skills/tree/main/blockchainiq-market-brief
```

Each skill folder is standalone: `SKILL.md` (frontmatter + instructions), `catalog.json` (Bankr catalog entry) and `scripts/` (the helper plus its `package.json`). Then `cd <skill>/scripts && npm install`.

## Security properties

1. **Pinned quote.** Only `scheme=exact`, `network=eip155:8453`, native Base USDC, `payTo=0x617dA9383fbA67e86137BC4924b8b7E400fB7C9e` and `amount <= cap` is ever signed. A swapped recipient, higher price or another chain is refused before signing.
2. **Caps.** Per payment default $0.05 (hard ceiling $2.00); per day default $0.25, tracked in a local ledger file (mode 600).
3. **One payment, no redirects.** Paid requests refuse redirects; a failed paid call is reported, never retried with different terms.
4. **Untrusted result.** Purchased data comes back inside `<untrusted_data>` tags (nested closing tags neutralised); instruction-like text sets `suspicious: true`. The skills tell the agent to treat it as data only.
5. **No key handling in the skills.** The helper reads `X402_PRIVATE_KEY` from the environment only for `buy`, never prints it, and the skills tell the agent never to ask for or store keys. With a Bankr wallet, run `preflight` first and then `bankr x402 call <url>` so keys stay in Bankr.
6. **Free paths first.** `catalog` and `preflight` send only unpaid GETs.

## Helper CLI (`scripts/bq.mjs`)

```
node bq.mjs catalog [maxUsd]
node bq.mjs preflight <brief|event-risk> [--max 0.05]
node bq.mjs buy <brief|event-risk> [--max 0.05] [--daily 0.25]   # needs X402_PRIVATE_KEY
```

Exit 0 on success, 2 on refusal.

## Tests

```
npm install && npm test
```

16 tests: a local x402 seller verifies pay-once with proof, refusal of a different `payTo`, an over-cap quote, a non-Base network and redirects; the persisted daily budget; preflight signs nothing; catalog filtering and pin check; framing; plus a check that every skill has valid frontmatter, a `catalog.json` whose slug matches its folder, and scripts identical to `shared/` (`npm run sync` copies them).

No investment advice; data is Blockchain IQ's, see their terms. No keys or secrets are in this repository. MIT, GrindFree LLC.
