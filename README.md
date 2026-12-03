# TapeGuard

X Layer ERC-20 permission explanations, an inert clone challenge with actual SHA-256 comparisons, a release manifest checker, and an adapter to read files through the official TapeKit kernel.

## Run
Node 24 or newer. No package installation needed. Run `node scripts/release.mjs`, `node --test tests/*.test.mjs`, then `node scripts/serve.mjs`. Open http://127.0.0.1:4318 . The equivalent npm scripts are also available; on Windows PowerShell use npm.cmd if npm.ps1 is disabled.

## What is implemented
- Own-release mode verifies the independently pinned X Layer publisher, container and manifest SHA-256, then compares served files and retrieves original app.js through TapeKit. This mode remains inactive until an actual release is published and read back; tests use explicit fixtures.
- A cinematic green particle interface inspired by the supplied landing-page video: procedural WebGL artwork with a 2D fallback, scroll-dependent morphs, section reveals, mobile navigation, and pause/reduced-motion controls. Browser rendering of this redesign remains unverified because browser control could not establish the active URL.
- Read one wallet/token/spender ERC-20 allowance at a specified recent block; check data agreement across RPC operators.
- Explain zero, finite and unlimited allowance in ordinary language. Token symbols are untrusted display labels; contract addresses remain visible.
- Prepare and download an exact `approve(spender, 0)` transaction request. This preview does not connect wallets, sign, send, or move funds.
- Run the actual app.js and an altered copy through hash verification and download receipts. The altered source swaps an approve-zero request for an unlimited approval. Neither candidate is executed or connected to a wallet by the challenge.
- Check build files against the local release manifest.
- Read an existing X Layer TapeOut file with vendored official TapeKit. A Chrome read of 1.2.344.tape/index.html succeeded on December 2, 2026, yielding SHA-256 758d3e839a784cdb4db6a74d9407b82ffe77c030965f582ff5fd4adf7f6d516f. This is a third-party site, not TapeGuard's published release.

## Trust boundary and honest demo
The shipped challenge reference and release manifest are local build pins, not published TapeOut anchors. This demonstrates integrity checking mechanics only. Do not describe it as TapeOut stopping a live theft. A compromised server can change both a verifier and its reference; use independently trusted release/publisher information and an independently trusted verifier. Even a correctly retrieved onchain file can contain malicious code. The current preview does not render any candidate HTML.

With the local server running, `node scripts/verify-preview.mjs` checks served assets, release hashes, section links, required controls and the original/altered source comparison. It does not validate browser rendering, interaction, WebGL compilation or a live RPC read.

Before submitting: publish an authorized TapeGuard release through TapeOut, establish a separately trusted release pin and publisher identity, verify real X Layer retrieval, record genuine network evidence, and capture the demo. Publishing prerequisites and costs are unresolved. No mainnet transaction has been authorized or performed here.

`node scripts/prepare-tapeout.mjs` prepares a small source-anchor package under artifacts/tapeout-upload. It does not publish or sign anything. See hackathon/RELEASE-PUBLICATION.md for the exact handoff and readback flow. The intended onchain anchor stores a manifest and original source, while the complete animated interface remains on ordinary hosting.

Current milestone: 31 tests pass. Chrome verified the actual original/altered source, all 30 manifest files, a real allowance read and a real third-party TapeKit file read on December 3. Desktop and 390×844 phone emulation were inspected, including motion/menu controls. CLI live reads still fail due network connectivity; hosting has no deployed URL. Own-release publication, five-user study, actual demo recording and submission remain pending. See hackathon/BUILD-STATUS.md and hackathon/RUBRIC.md for evidence and limitations.

## Coverage
One ERC-20 token/spender pair, not a complete wallet scan. NFT approvals, Permit2, offchain signatures, compromised keys and unusual token behavior are excluded. Failed or stale RPC reads do not become zero allowances. The synthetic USDT example is visibly labeled. Live checks reveal queried addresses to RPC providers. No AI inference or model access is used; explanations are deterministic and inspectable in rules.json.

## Attribution
Original mechanism inspiration: Am I Cooked, The Graph category winner at ETHGlobal Lisbon 2026: https://ethglobal.com/showcase/am-i-cooked-thooh . No code from that project was copied. Existing alternatives include https://revoke.cash/ .

TapeKit kernel is copied unmodified from the TapeOutProtocol/TapeKit main archive retrieved December 2, 2026, and included under its MIT license. See dist/vendor/tapekit/LICENSE and VENDOR.json. Local project code is MIT. Official network reference: https://web3.okx.com/onchainos/dev-docs/xlayer/developer/build-on-xlayer/network-information .
