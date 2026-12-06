# TapeGuard

X Layer ERC-20 permission explanations, an inert clone challenge with actual SHA-256 comparisons, a release manifest checker, and an adapter to read files through the official TapeKit kernel.

## Public demo

Public source repository: https://github.com/succinateworld-ux/tapeguard . Published December 6, 2026 with the original Git history and all 30 release file hashes verified.

Live application: https://silly-biscotti-d08ac3.netlify.app . Verified without login on December 6, 2026. The exact release manifest and all 30 served file hashes match the prepared release; original and altered source bytes were checked against the served reference hash. Public browser rendering and interactive flows were not retested during that HTTP verification.

Watch the narrated 2:09 prototype demonstration: https://youtu.be/qSSiJBljNbE . Published publicly on December 5, 2026. The edited video uses genuine application screenshots and recorded technical receipts, with AI-generated narration. It is not a continuous screen recording. TapeGuard's own independently pinned TapeOut release remains unpublished; the demonstrated TapeKit read uses a third-party container.

## Run
Node 24 or newer. No package installation needed. Run `node scripts/release.mjs`, `node --test tests/*.test.mjs`, then `node scripts/serve.mjs`. Open http://127.0.0.1:4318 . The equivalent npm scripts are also available; on Windows PowerShell use npm.cmd if npm.ps1 is disabled.

## Render hosting

`render.yaml` configures a Render Static Site with publish directory `dist`. Its build command, `node scripts/verify-static-release.mjs`, verifies all pinned deployment bytes before publishing. See [Render deployment status and settings](hackathon/RENDER-DEPLOY.md). Configuration is prepared; no Render deployment URL is claimed until a service and successful deployment are verified.

## What is implemented
- Own-release mode verifies the independently pinned X Layer publisher, container and manifest SHA-256, then compares served files and retrieves original app.js through TapeKit. This mode remains inactive until an actual release is published and read back; tests use explicit fixtures.
- A cinematic green particle interface inspired by the supplied landing-page video: procedural WebGL artwork with a 2D fallback, scroll-dependent morphs, section reveals, mobile navigation, and pause/reduced-motion controls. Desktop and 390×844 phone emulation were inspected in Chrome on December 3, including menu and motion controls. Physical-device performance and a comprehensive accessibility audit remain untested.
- Read one wallet/token/spender ERC-20 allowance at a specified recent block; check data agreement across RPC operators.
- Explain zero, finite and unlimited allowance in ordinary language. Token symbols are untrusted display labels; contract addresses remain visible.
- Prepare and download an exact `approve(spender, 0)` transaction request. This preview does not connect wallets, sign, send, or move funds.
- Run the actual app.js and an altered copy through hash verification and download receipts. The altered source swaps an approve-zero request for an unlimited approval. Neither candidate is executed or connected to a wallet by the challenge.
- Check build files against the local release manifest.
- Read an existing X Layer TapeOut file with vendored official TapeKit. A Chrome read of 1.2.344.tape/index.html succeeded on December 2, 2026, yielding SHA-256 758d3e839a784cdb4db6a74d9407b82ffe77c030965f582ff5fd4adf7f6d516f. This is a third-party site, not TapeGuard's published release.

## Trust boundary and honest demo
The shipped challenge reference and release manifest are local build pins, not published TapeOut anchors. This demonstrates integrity checking mechanics only. Do not describe it as TapeOut stopping a live theft. A compromised server can change both a verifier and its reference; use independently trusted release/publisher information and an independently trusted verifier. Even a correctly retrieved onchain file can contain malicious code. The current preview does not render any candidate HTML.

With the local server running, `node scripts/verify-preview.mjs` checks served assets, release hashes, section links, required controls and the original/altered source comparison. It does not validate browser rendering, interaction, WebGL compilation or a live RPC read.

Next integration milestone: publish an authorized TapeGuard release through TapeOut, establish a separately trusted release pin and publisher identity, and verify independent readback. Publication prerequisites and costs remain unresolved. No mainnet transaction has been authorized or performed here. The current prototype demonstrates genuine third-party TapeOut file retrieval; this must not be represented as TapeGuard's own release.

`node scripts/prepare-tapeout.mjs` prepares a small source-anchor package under artifacts/tapeout-upload. It does not publish or sign anything. See hackathon/RELEASE-PUBLICATION.md for the exact handoff and readback flow. The intended onchain anchor stores a manifest and original source, while the complete animated interface remains on ordinary hosting.

Current milestone: all 31 tests passed on December 4. Chrome verified the actual original/altered source, all 30 manifest files, a real allowance read and a real third-party TapeKit file read on December 3. The narrated public demo and its X/LinkedIn announcements are complete. CLI live reads and GitHub pushes fail due network connectivity. The public Netlify application is verified at https://silly-biscotti-d08ac3.netlify.app . Public source is published at https://github.com/succinateworld-ux/tapeguard . Own TapeOut release publication, independent user validation and registration completion remain pending. See hackathon/BUILD-STATUS.md and hackathon/RUBRIC.md for evidence and limitations.

## Users and proposed business model

The initial audience is X Layer users reviewing a token/spender permission and teams distributing verifiable application releases. The proposed model keeps consumer checks free and explores paid release-integration support for teams. Pricing, demand and willingness to pay are unvalidated. The acquisition plan is an educational source-tampering demo shared in relevant X Layer communities, followed by consented user feedback. Teams could return when publishing releases; users could return when reviewing permissions after using an app. No independent adoption or revenue is claimed.

## Coverage
One ERC-20 token/spender pair, not a complete wallet scan. NFT approvals, Permit2, offchain signatures, compromised keys and unusual token behavior are excluded. Failed or stale RPC reads do not become zero allowances. The synthetic USDT example is visibly labeled. Live checks reveal queried addresses to RPC providers. No AI inference or model access is used; explanations are deterministic and inspectable in rules.json.

## Attribution
Original mechanism inspiration: Am I Cooked, The Graph category winner at ETHGlobal Lisbon 2026: https://ethglobal.com/showcase/am-i-cooked-thooh . No code from that project was copied. Existing alternatives include https://revoke.cash/ .

TapeKit kernel is copied unmodified from the TapeOutProtocol/TapeKit main archive retrieved December 2, 2026, and included under its MIT license. See dist/vendor/tapekit/LICENSE and VENDOR.json. Local project code is MIT. Official network reference: https://web3.okx.com/onchainos/dev-docs/xlayer/developer/build-on-xlayer/network-information .
