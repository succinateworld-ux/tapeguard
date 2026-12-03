# TapeGuard architecture and trust boundaries

```mermaid
flowchart TD
  U[User: one owner / token / spender] --> UI[Offchain static interface]
  UI --> R[Read-only allowance reader]
  R --> O[OKX RPC operator]
  R --> D[dRPC operator]
  O --> Q[Same chain, block, fresh header and token values]
  D --> Q
  Q --> E[Transparent permission rules]
  E --> P[Explanation and optional approve-zero request download]
  T[Independently trusted publisher / container / manifest hash] --> V[Release verifier]
  V --> K[Official TapeKit kernel]
  K --> X[X Layer TapeOut source anchor]
  X --> M[Manifest plus original app source]
  M --> V
  UI --> C[Served file bytes]
  C --> V
  V --> B[Accept matching bytes or block changes]
  A[Altered source text, never executed] --> B
```

The own-source anchor is prepared, not yet published. Local demonstration pins remain explicitly separate from verified TapeOut references. An unconfigured pointer cannot pass; a configured pointer with failed reads never falls back to a successful local proof.

The verifier itself and initial trust pointer require an independent trusted distribution channel. Same-origin self-verification alone cannot defeat a server that replaces both checker and reference. Publisher identity here means the pinned current NFT holder/container identity, not a real-world identity attestation. Ownership changes and unannounced release changes are rejected until the trust pointer is independently updated.

Permission checks disclose queried public addresses to RPC providers. No custody, unrestricted transaction sending, private-key handling, automatic revocation or runtime AI inference is implemented. Code integrity does not imply code safety; a zero allowance for one pair does not establish wallet safety. Token-specific behavior and other permission types remain outside scope.
