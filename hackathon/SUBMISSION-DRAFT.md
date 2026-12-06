# TapeGuard — submission draft

Status: public website and video verified. Netlify serves the exact prepared 30-file release without authentication. Public GitHub source is also verified. All form answer fields are complete; final applicant review and online registration submission remain pending. Updated December 6, 2026. TapeGuard's own TapeOut release remains unpublished. The actual Google Form was inspected through Chrome: full name, nationality, 256×256 logo, Telegram handle, project X account, team email, team size (maximum four), factual team background, elevator pitch, GitHub URL and a maximum-three-minute video URL are required. A website link is also available, and the official event rules require an app access link. No submission confirmation has been verified.

## Project description

TapeGuard helps X Layer users understand one ERC-20 spending permission and checks whether application files match an independently trusted TapeOut release. It combines plain-language explanations with an explicit source-integrity check. A familiar button label is not proof that its underlying transaction request is unchanged.

## Problem and target users

An ERC-20 allowance can remain after someone leaves an app. Users may misunderstand what the spender can do, while a copied interface may hide a changed transaction request. The initial audience is X Layer users reviewing existing permissions and application teams distributing verifiable releases. No independent demand or adoption has been established yet.

## Current working implementation

- Read-only allowance reader for one owner, token and spender; pins one block and requires agreement between two RPC operators. Wrong network, mismatched block evidence, stale/future data and malformed values are rejected.
- Deterministic explanations of zero, limited and unlimited allowance. Unlimited permission is not labeled proof of a scam.
- Prepare/download an exact approve-zero transaction request; no wallet connection, signing or transaction sending.
- Actual application source and an intentionally altered text copy are compared using SHA-256. Neither candidate is executed.
- Official TapeKit read adapter and a publisher/container/release-hash verifier. Own-release mode is implemented and tested with fixtures, but not activated without a genuine published release and successful readback.
- Procedural particle interface, mobile navigation and reduced-motion controls. Desktop and 390×844 phone emulation were inspected on December 3; this is not a physical-device performance or comprehensive accessibility audit.

## Why TapeOut is central

The implemented own-release verifier is designed to read a release manifest and original app source from a TapeOut container on X Layer. Our own publication is pending; the prepared package has not been uploaded. TapeKit verifies retrieved bytes against onchain file records. TapeGuard additionally checks the independently pinned publisher, container and manifest SHA-256, then compares served files against that release. A valid file in an unrelated container cannot satisfy this trust reference. The verifier and initial trust pointer must be independently trusted; a compromised page can fake its own badge. Integrity is not a code-safety audit.

The interface can remain on ordinary hosting. The small onchain package anchors release integrity rather than uploading every animation asset. Official rules allow interfaces offchain: https://web3.okx.com/xlayer/build-x-series

## Demonstration and evidence

Chrome accepted a genuine allowance read on December 3 at block 77525185: zero allowance and balance for a public token-contract/SiteRegistry pair, with both operators agreeing. This is a public-contract example, not a user wallet or independent adoption. Chrome also accepted original app.js, blocked the altered source and verified all 30 build files. Own-release publication remains PENDING. TapeKit retrieval of 1.2.344.tape/index.html succeeded again December 3, but it is a third-party container, not the official TapeGuard release. The 31 automated tests use explicit fixtures; live-read claims are supported separately by saved genuine browser receipts.

## Proposed business model — unvalidated

Keep individual permission checks free. Explore paid integration/support for teams that want release verification, version history and clearer permission explanations in their own applications. Pricing, willingness to pay and repeat demand remain hypotheses. No revenue, customer count or traction is claimed.

## Acquisition and retention hypothesis

Teach users through a short original/altered-code demonstration in relevant X Layer communities, with one clear invitation to try the check. Seek consented feedback from five independent testers before making usability claims. Teams may return when publishing a release; users may return when reviewing permissions after using a new application. Outreach and results are not yet completed.

## Original work and attribution

Built during the event: original TapeGuard application, scoped allowance reader, transparent explanations, source-tampering challenge, release-trust verifier, receipts, packaging and UI. Mechanism inspiration: Am I Cooked, https://ethglobal.com/showcase/am-i-cooked-thooh . No code copied from that submission. Official TapeKit kernel is vendored unmodified under MIT, attributed in README.md and VENDOR.json. Original application code is MIT. AI assistance was used in development and preparation; no AI inference is used at runtime. Confirm any form-specific AI disclosure requirement before submission.

## Required links and identity — pending completion

- Public working application: https://silly-biscotti-d08ac3.netlify.app ? unauthenticated HTTP 200, TapeGuard page title, exact release manifest, all 30 served release hashes, original-source match and altered-source rejection by reference hash verified December 6, 2026. Browser rendering and interactive flows were not tested in this public check.
- Public source repository: https://github.com/succinateworld-ux/tapeguard (public; original Git history preserved; all 30 source release file hashes verified December 6, 2026).
- Demo video: https://youtu.be/qSSiJBljNbE — publicly published December 5, 2026, 2:08.733. It uses genuine product still captures and receipt diagrams, with AI-generated narration, rather than a continuous screen recording.
- Own TapeOut name, publisher, container and release hash: PENDING; use verified publication receipt only.
- Project X account: https://x.com/Succinate_World . Full name, nationality and team email were supplied explicitly by the applicant; The applicant confirmed a solo entry; Telegram and other registration details are recorded in the private applicant materials. Keep registration personal details out of the public source bundle.
- New work and limitations: as described above; update all claims after final verification.

## Submission timing

Target December 6, 2026 for a buffer. The official page checked December 3 lists a provisional deadline of December 7, 23:59 UTC, which is December 8, 00:59 Lagos. Recheck before submitting. No form has been submitted and no confirmation receipt exists.
