# Render deployment

Prepared December 6, 2026. No Render service or public URL has been created or verified yet.

Deploy this repository as a Render **Static Site**. The root `render.yaml` is a Blueprint with these settings:

- Branch: `main`
- Build command: `node scripts/verify-static-release.mjs`
- Publish directory: `dist`
- Node version: `24`
- No dependency installation, server process, database, wallet, or secret is required.

The build checks every release file and the original-source reference before publishing. Deployment assets are marked `-text` in `.gitattributes`, so Git preserves the exact bytes used by the release hashes. The Blueprint also carries the existing local preview's content-security policy and disables browser caching of unversioned release assets.

An accessible Git repository and an authenticated Render connection are still required. This local repository currently has no remote. Do not replace a public repository requirement with a local file path, and do not invent an `onrender.com` hostname.

After Render returns a service ID and deployment URL, verify a successful deploy, public HTTP access, the rendered TapeGuard interface, original-source acceptance, altered-source rejection, and all served release hashes. Record the actual service/deploy IDs and URL in `artifacts/submission/publication-links.json` and the registration answers.

The application remains a prototype: its own TapeOut release is unpublished, and the narrated demo's TapeKit read uses a third-party container.

Official references:

- https://render.com/docs/static-sites
- https://render.com/docs/blueprint-spec
