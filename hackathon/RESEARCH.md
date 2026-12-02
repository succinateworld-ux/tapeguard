# Usefulness and award research — December 2, 2026

## Conclusion
Credential verification is an established use case. That does not establish demand for our proposed product. The initial issue/check/revoke feature set is insufficient differentiation. Status remains CONDITIONAL; do not describe the idea as validated or predict a win.

## Existing solution evidence
1EdTech's Open Badges 3.0 specification already addresses cryptographic verification, expiry and revocation. Its implementation guide discusses maintaining reliable credential evidence. A Credly case study documents IBM's use of digital credentials; it is vendor-published, historical evidence of category use rather than independent proof of demand for SkillProof.
- https://standards.1edtech.org/open-badges/specifications/standards/v3p0
- https://standards.1edtech.org/open-badges/guides/standards/v3p0/impl
- https://learn.credly.com/case-study/learning-during-lockdown-an-ibm-digital-credential-case-study

## Verified award listings and lessons
These are official ETHGlobal award listings from other events, not TapeOut winners. Awards verify selection, not product adoption, audited security or current functionality. Published project descriptions are team claims. Only MetaCert's linked source repository was additionally inspected; none of these demos was executed locally.

| Project | Award on organizer showcase | Relevant lesson (our inference) |
|---|---|---|
| MetaCert, Waterloo 2023 | Polygon Best use of Polygon ID; Polygon pool prize | Credentials become useful when tied to an action such as access, a benefit or a reward. Included as the closest credential example despite its age. |
| Lineage, New York 2026 | Chainlink Best usage of Chainlink Confidential AI Attester; ENS integration pool prize | A narrow evidence-verification job can give provenance a concrete purpose. |
| ACL, Open Agents 2026 | 0G Best Agent Framework, Tooling & Core Extensions first; ENS Best ENS Integration for AI Agents first | Evidence should support an enforceable workflow, not only an attractive badge. Its large architecture is unsuitable to copy into our short build. |

Sources:
- https://ethglobal.com/showcase/metacert-k5atd
- https://github.com/peopledrivemecrazy/certkit-waterloo2023
- https://ethglobal.com/showcase/lineage-yrpx6
- https://ethglobal.com/showcase/acl-6hwos

The older credential project and recent evidence/work-verification projects are inspiration for mechanisms, not proof of why judges awarded them. No code or assets have been copied.

## Implications for this entry
The official TapeOut rubric emphasizes commercial/user value, originality, native ecosystem use, readiness and UX. No published numeric weights were found.
Source: https://web3.okx.com/xlayer/build-x-series

Retain SkillProof only as a hypothesis aimed at independent training providers who need a portable record of exactly which assessment version was used. Candidate improvement: a signed record referencing a pinned assessment version, evidence digest and verification policy, with the public policy retrievable through TapeOut. Keep private evidence outside the public chain; show unknown issuer and unavailable revocation status explicitly. Compare with standards-based credentials before claiming novelty or interoperability.

Native technology gate: demonstrate that TapeOut retrieves and verifies the expected public assessment/policy bytes on X Layer. A plain hosted certificate page plus a wallet button is inadequate evidence of this benefit.

Commercial gate: ask 3–5 consenting providers about their current verification process, failures, time spent, required issuer trust and willingness to pilot. Proposed per-provider subscription is unvalidated. Do not send outreach without authorization. Record actual feedback, including reasons the tool is unnecessary. If providers do not identify a meaningful unresolved problem, reconsider the concept before extensive UI work.

Recommendation: strengthen the education evidence use case and run the technical/customer gates before committing to a full product. ResearchSync-style evidence review remains an alternative, but changing domains alone does not solve the demand or sponsor-fit questions.
