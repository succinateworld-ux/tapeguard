# Build evidence — December 2, 2026

Status: working local preview, not submission ready. Source: project root; preview http://127.0.0.1:4318 .

Implemented: clear ERC-20 allowance explanations; scoped two-operator reader; transaction preparation without sending; actual app-source clone challenge; release-manifest checking; official TapeKit read adapter; responsive dark interface with reduced-motion support; JSON receipts. No runtime AI inference.

Executed checks: 18 project tests passed after the real-app clone implementation. They cover clone rejection, zero-only transaction encoding, allowance explanations, wrong-chain/stale-data/disagreement handling, malformed data and cancellation. RPC tests use explicitly mocked responses. They do not establish live network success.

Observed in native Chrome:
- Desktop and narrow-window layouts rendered and were inspected.
- Initial fixture challenge accepted original bytes and blocked altered bytes; browser receipt saved under artifacts/evidence/initial-fixture-browser-receipt.json.
- Initial 25-file build verification passed. The later build includes the real-app-source challenge; its browser recheck is tracked separately in final evidence.
- Official TapeKit read of 1.2.344.tape/index.html succeeded with SHA-256 758d3e839a784cdb4db6a74d9407b82ffe77c030965f582ff5fd4adf7f6d516f. This is a third-party container and does not establish TapeGuard publication or publisher identity.
- Live allowance attempt for public placeholder wallet/spender and the documented USDT0 token rejected stale/future block data. No accepted live allowance verdict is claimed.

Hosting: Sites project appgprj_6b10075d9970819192cb98ece91633a8 was created privately. Its source helper failed to connect to git.chatgpt-team.site:443, so no pushed source, deployed Site or public URL is claimed. Preserve the same project ID on retry. The expected Site URL is not proof of publication. No credential token was written into project files.

Pending: own TapeOut release and trusted publisher/release pin; publication cost and authorized mainnet steps; accepted current-chain allowance evidence; working deployment; user validation; full screen recording; completed submission and receipt. No funds, wallet signatures, mainnet transactions or application submission occurred during this build.
