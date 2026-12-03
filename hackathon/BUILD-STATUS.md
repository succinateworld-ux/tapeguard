# Build evidence — December 2, 2026

Status: working local preview, not submission ready. Source: project root; preview http://127.0.0.1:4318 .

December 3 update: implemented own-release publisher/container/manifest-hash pinning, whole-build comparison, actual onchain app-source retrieval mode, receipt export, and publication/readback tooling. Unpublished and failed published reads never become successful onchain verification. Own-release mode remains inactive: no actual container supplied or publication completed. The compact prepared anchor contains three payloads totaling 16,945 bytes and anchors 27 application files. It is a prepared package, not a deployment.

Validation: 29 tests passed, including eight adversarial release tests and additional RPC block-number/bytecode/future-time cases. HTTP preview verification confirms 31 required controls, 39 unique IDs, and 30 served files matching disk and local hashes; original source passes and the altered source is blocked. App source SHA-256 is now ec2d2e786c97bfaaded0b8ec2e203a79807c3c3a0b23ee3214bd629ed4a3965e. Earlier hashes below describe earlier builds only.

December 3 external checks: Sites still has version 0 and no live URL; source helper again failed connection to git.chatgpt-team.site:443. CLI permission read failed with fetch failed; current TapeKit read failed with not enough nodes (0 responded). Recorded in artifacts/evidence/current-live-check.json. Browser QA was previously blocked and is not established by HTTP checks. Current source integration tests use fixtures, not live-chain evidence. Five-user study: 0 actual participants. Video: shot list ready, no recording. Form: draft ready, not submitted.

Latest redesign verification (December 2, 2026, 17:05 UTC): 18 core tests passed. Preview HTTP checks found all 28 required controls, 36 unique IDs, valid internal section links, and 28 served files matching both disk and the release manifest. HTTP-served app.js passed the pinned reference and its altered copy was blocked. The source hash remains e1da2b0c82355579db651b4b0056220c6eab4242e2ec4a3ac88a8bc9cd9f00f9. Reproduce with `node scripts/verify-preview.mjs` while the local server runs.

The supplied landing page 2.mp4 informed a full black/green cinematic redesign with procedural particles, scroll morphs, scan effects and mobile navigation. Fixed reversed shader smoothstep bounds and preserved animation lifecycle after bfcache restoration. JavaScript syntax checks passed. These checks do not establish actual WebGL compilation, visual quality, mobile rendering or browser interaction. Browser control repeatedly stopped because it could not confidently determine the active URL, so current visual QA remains pending. Sites still reports version 0 and no live URL; source synchronization failed to connect to the hosting Git endpoint. No deployment is claimed.

Implemented: clear ERC-20 allowance explanations; scoped two-operator reader; transaction preparation without sending; actual app-source clone challenge; release-manifest checking; official TapeKit read adapter; responsive dark interface with reduced-motion support; JSON receipts. No runtime AI inference.

Executed checks: 18 project tests passed after the real-app clone implementation. They cover clone rejection, zero-only transaction encoding, allowance explanations, wrong-chain/stale-data/disagreement handling, malformed data and cancellation. RPC tests use explicitly mocked responses. They do not establish live network success.

Observed in native Chrome:
- Desktop and narrow-window layouts rendered and were inspected.
- Initial fixture challenge accepted original bytes and blocked altered bytes; browser receipt saved under artifacts/evidence/initial-fixture-browser-receipt.json.
- Final real-app-source challenge passed in Chrome: original app.js (10,524 bytes) accepted; altered copy (10,592 bytes) blocked. Expected hash e1da2b0c82355579db651b4b0056220c6eab4242e2ec4a3ac88a8bc9cd9f00f9; changed hash db839af6d998034ffe9b0084a360c2cfdb26a92046abacc7f96b3fd0a0dc3edf. Neither source candidate was executed. Final 26-file manifest verification passed.
- Official TapeKit read of 1.2.344.tape/index.html succeeded with SHA-256 758d3e839a784cdb4db6a74d9407b82ffe77c030965f582ff5fd4adf7f6d516f. This is a third-party container and does not establish TapeGuard publication or publisher identity.
- Live allowance attempt for public placeholder wallet/spender and the documented USDT0 token rejected stale/future block data. No accepted live allowance verdict is claimed.

Hosting: Sites project appgprj_6b10075d9970819192cb98ece91633a8 was created privately. Its source helper failed to connect to git.chatgpt-team.site:443, so no pushed source, deployed Site or public URL is claimed. Preserve the same project ID on retry. The expected Site URL is not proof of publication. No credential token was written into project files.

Pending: own TapeOut release and trusted publisher/release pin; publication cost and authorized mainnet steps; accepted current-chain allowance evidence; working deployment; user validation; full screen recording; completed submission and receipt. No funds, wallet signatures, mainnet transactions or application submission occurred during this build.
