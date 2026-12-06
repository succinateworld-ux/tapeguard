# TapeGuard: continue deployment with the connected GitHub and Render plugins

The user requested publishing TapeGuard to Render and says GitHub, Render and Vercel are installed in ChatGPT. The previous session exposed none of those tools; its connection checks reported `not_installed` for all three. OpenAI's documented next step after installing plugins is starting a new chat/session. Confirm the tools actually available in this session before attempting publication. Do not repeat connection checks indefinitely or ask the user to reinstall without evidence.

## Existing project

- Checkout: `C:\Users\USER\Documents\SuccinateWorld\tapeout-accelerate`
- Project: **TapeGuard**. Other projects such as ResearchSync, NurseBridge and NurseQuest are outside this deployment.
- Last tested deployment configuration commit: `b82a7e7`.
- Branch: `main`; no Git remote is configured.
- Prepared source archive: `artifacts/TapeGuard-Render-source.zip` (142,559 bytes at preparation).
- Blueprint: root `render.yaml`.
- Service type: Render **Static Site**, `runtime: static`.
- Build command: `node scripts/verify-static-release.mjs`.
- Publish directory: `dist`.
- Node version: `24`; dependency installation is skipped because the project has no dependencies.
- No server process, database, wallet, mainnet transaction, or paid compute is needed. Use static hosting; do not provision a paid web service.

## Work already verified

The local build check and a clean export from Git's index both verified all 30 release files. An altered app.js in an isolated exported copy was rejected with a hash mismatch. Evidence: `artifacts/render-deployment-verification.json`.

Original app.js SHA-256: `3741c8d5005aba345b51d80d5f255bb6626cfea9506b4133004fc4859a01f5de`.

`.gitattributes` marks deployment assets `-text` so Git preserves the exact bytes used by the hashes. Do not regenerate assets, normalize their line endings or change the interface for this deployment. The Blueprint carries the existing local preview's CSP and other response headers.

## Required next actions

1. Use the authenticated GitHub tools to identify the user's account, check for an existing TapeGuard repository and avoid duplicates. Publish the prepared source, preserving its directory structure and exact dist bytes. Do not treat a local ZIP path or an unpushed local commit as a public GitHub repository.
2. Use the authenticated Render tools to inspect the selected workspace and check for an existing TapeGuard service. Create the static site using the actual accessible repository and prepared configuration, or continue an existing matching deployment. Leave unrelated services untouched.
3. Wait for a successful deploy. Retain the actual service ID, deployment ID and returned public URL. Do not invent an `onrender.com` hostname.
4. Verify public HTTP access, the TapeGuard title/interface, all served release hashes, original-source acceptance and altered-source rejection. Record limits if browser QA is unavailable. A local preview is not proof of public hosting.
5. Save the verified GitHub URL and public website URL in `artifacts/submission/publication-links.json` and update the registration answers. Return the actual public website and repository links to the user.

## Honest current status

No Render service, successful Render deployment or live website URL has been verified. Sites project `appgprj_6b10075d9970819192cb98ece91633a8` has version 0 and no live URL. Netlify once showed a success-page title, but its address and contents were never retrieved or verified. Do not present either as a confirmed deployment.

CLI Git pushes from the previous session could not reach github.com or git.chatgpt-team.site on port 443. Native Chrome accessibility capture also failed, and the browser host was unavailable. Prefer the newly connected provider tools over repeating those failed paths. Never extract credentials from browser storage or print tokens.

The app is a prototype. Its own pinned TapeOut release is still unpublished. The successful official TapeKit retrieval used a third-party container; it must not be represented as TapeGuard's own release. Permission checks cover one token/spender pair, and integrity matching does not prove code safety.

## Confirmed public materials

- YouTube demo, public, 2:08.733: https://youtu.be/qSSiJBljNbE
- X post: https://x.com/Succinate_World/status/2129299113347010820
- LinkedIn post: https://lnkd.in/p/eer-ey7Y
- Registration form: https://forms.gle/EoDNbxQ65dev1wFd9

The demo is an edited presentation using genuine application screenshots, recorded technical receipts and AI narration. It is not a continuous live screen recording. No registration confirmation has been verified. The user currently wants a working public Render website before completing submission.

Official references:

- https://render.com/docs/static-sites
- https://render.com/docs/blueprint-spec
- https://learn.chatgpt.com/docs/plugins
