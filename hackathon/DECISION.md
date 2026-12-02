# Direction decision — December 2, 2026

Working concept: TapeGuard. Name uniqueness is not verified. This supersedes SkillProof as the recommended entry; SkillProof remains a research option, not active implementation.

## Why change
The user explicitly requested an original adaptation of a verified winner. SkillProof's initial feature set overlaps existing credentials standards and lacks demonstrated demand. A narrower wallet-permission workflow offers a more immediate, demonstrable user outcome and a concrete role for verifiable publication. This is our judgment, not a prediction of judge results.

## Verified inspiration and comparison
- Am I Cooked, ETHGlobal Lisbon 2026: organizer showcase lists The Graph's Best Use of Composable or Standardized Graph Products, first place. It describes allowance inspection and user-authorized revocation. https://ethglobal.com/showcase/am-i-cooked-thooh
- ACL, Open Agents: organizer lists first prizes from 0G (agent framework/tooling) and ENS (AI agent integration). Its verification-before-payment architecture is attractive but settlement and agents add scope. https://ethglobal.com/showcase/acl-6hwos
- Lineage, New York 2026: organizer lists Chainlink's Confidential AI Attester award and an ENS integration pool prize. Evidence review fits existing research context but introduces source-support evaluation and inference dependencies. https://ethglobal.com/showcase/lineage-yrpx6

These are sponsor/category awards at other events. Their product claims are not independently validated here; no award proves adoption or explains all judging decisions. Am I Cooked is the chosen mechanism inspiration, not code to rebrand.

Existing alternative: Revoke.cash already provides approval inspection and revocation. https://revoke.cash/ . Do not claim that a wallet-permission checker is itself novel, or infer missing X Layer support from the homepage. Verify its chain coverage and UX before making competitive claims.

## Proposed original contribution
Combine a focused X Layer permission review with a checker and rule manifest published through TapeOut DeWEB. Pin the expected release and publisher identity, verify the retrieved bytes, show version changes and chain evidence, and offer the user a reproducible report. The sponsor substitution question is explicit: conventional hosting can provide a checker, but the proposed differentiator is independently retrievable and checked publication of the verifier and its rules. This must be demonstrated, not asserted.

TapeKit documents X Layer support and hash-checked file retrieval, with static-site publication under a circuit container. Publishing has prerequisites and onchain costs. The implementation is not independently audited. Hash verification proves agreement with a published version, not absence of bugs or an honest publisher. Mutable registry content is not a permanent history by itself; retain release-specific artifacts and hashes and verify how historical retrieval works before claiming permanence.
https://github.com/TapeOutProtocol/TapeKit

## First release scope
1. Enter an address; read public X Layer data without asking for a signature.
2. Discover approval candidates only within a documented token set and block range; allow manual token/spender checks. Always display coverage and scan failures.
3. Re-check current allowance at a stated block. Explain finite/unlimited allowance and spender identity/unknown identity. Unlimited is exposure, not proof of maliciousness.
4. Build an exact token approve(spender, 0) request for the user's review. Never sign or submit automatically. A separate read-only preview remains useful without transactions.
5. Retrieve and verify the pinned TapeOut release/rules and attach evidence/version information to the report.

Cut: cross-chain scans, automatic revocations, custody, token launches, AI agents, numeric safety scores, claims to find every approval or prevent all theft. Permit2/NFT approvals and compromised keys must have explicit coverage limits; no misleading 'wallet safe' result.

## Demo acceptance goal
Show a real scoped allowance read and its chain evidence, prepare the matching revocation, and demonstrate a genuine retrieved-release integrity check alongside a clearly labeled altered-copy failure. A before/after revocation requires an authorized sandbox/test wallet and a real receipt. No mock passed off as a live integration. Record technical proof before decorative UI work.

## Commercial and validation hypotheses
Free user permission checks, with a future paid integration/reporting service for wallets and dApp teams. This business model is unvalidated. Validate demand for trusted rule publication and shareable evidence rather than assuming demand for another revocation site. Recruit consenting users only through authorized outreach. Track successful first checks, comprehension, failure recovery and repeat interest; distinguish self-tests from independent users.

## Execution gates and deadline
1. Confirm eligibility, offline Demo Day expectations and submission fields.
2. Timebox the first technical slice: verified X Layer allowance read, actual TapeOut read, supported publication route and estimated cost. Do not commit to the full product if these fail.
3. Review inspiration/alternative source licenses before any reuse; prefer our own implementation. Preserve attribution and existing-work baseline.
4. Complete the small journey, user feedback and short recording, then finish the form and save a submission receipt.
Internal submission target remains December 7, 18:00 Lagos. Official page currently lists December 7, 23:59 UTC, provisional. https://web3.okx.com/xlayer/build-x-series

Status: direction selected for feasibility, NOT built, NOT deployed, NOT submitted. Mainnet spending and transactions need separate explicit authorization. No eligibility or winning claim is made.
