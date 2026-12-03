# Own-release publication handoff

Prepared code is not a deployed release. No signing, mainnet transaction or activation payment has happened. The app deliberately remains in unpublished/local-demo mode.

## Prepared package

`node scripts/release.mjs` then `node scripts/prepare-tapeout.mjs` produces `artifacts/tapeout-upload/`:

- `tapeguard-release.json`: hashes and byte lengths of application files, excluding the trust pointer and local-only manifest/reference. The pointer is excluded to avoid a circular self-hash.
- `app.js`: exact original application source as a retrievable onchain reference.
- `index.html`: a small, script-free explanation of this source anchor, not the complete application interface.
- `publication-plan.json`: upload hashes, sizes, intended registry, transaction count, explicit pending costs and publication state.
- `release-trust.pending.json`: pending pointer. This file never activates trust on its own.

Only upload the three payload files above. The plan and pending pointer are handoff metadata, not application payloads. The package currently anchors 27 files with about 17 KB of uploaded data; regenerate after any application changes. Each of the three payloads fits one 24,000-byte chunk. No gas price or activation fee is quoted without a live chain read.

## Information needed

An existing X Layer TapeOut name (`ID.2.PROCESSOR.tape`), its actual container and holder/publisher. The user has been asked whether they already own one. Public addresses are sufficient; never request or use a private key or seed phrase.

If these are available, prepare exact unsigned requests with:

`node scripts/prepare-tapeout.mjs --name REAL_NAME --container REAL_CONTAINER --publisher REAL_PUBLISHER`

This prepares `putFile` requests to the upstream X Layer SiteRegistry. It does not send them, connect a wallet, grant an operator or pay activation. The call transfers no native value, but executing it costs network gas. Existing same-named files are replaced, so ownership, current paths, implementation and target network must be checked first. An absent/unpaid container requires additional separately reviewed acquisition/opening/activation steps.

## After actual authorized publication

Run `node scripts/confirm-tapeout.mjs`. It uses the real official TapeKit adapter, validates the pinned publisher/container/manifest, reads original app.js from chain, and checks current local files. Only successful independent readback activates `dist/release-trust.json`. Failed reads leave trust inactive. Then regenerate the local manifest and deploy the exact verified build.

The release verifier and initial pointer must be distributed through an independently trusted channel. A compromised page can replace its own verifier and pointer. A matching hash proves reference integrity, not code safety or a trustworthy spender. The onchain name can expire and the holder can update files; a pinned release rejects unannounced changes.

Primary specification: https://github.com/TapeOutProtocol/TapeKit#site-owner-handbook--%E7%AB%99%E9%95%BF%E6%89%8B%E5%86%8C and SPEC.md Appendix B in the vendored source archive recorded in VENDOR.json.
