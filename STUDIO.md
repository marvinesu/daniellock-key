# Reviewing Studio changes

This site continues to run as an independent Astro build. Node 22.18 or newer runs the shared TypeScript renderer directly. Keep the same renderer version in Studio and this repository.

## Build contract

Studio proposes a JSON file under `studio/pages/` named with the SHA-256 of the canonical path. Each file contains a revision ID, the original template hash and a typed page. Files in `public/studio-media/` are named with their SHA-256 and validated during build. This repository is public. Only assets and copy cleared for public sharing belong in a branch or pull request.

Existing pages use the original Astro layout. New pages and articles reuse the homepage shell and add their canonical URL to the sitemap. The build rejects route conflicts, changed templates, unresolved private assets, invalid URLs and unrecognized block types. A new component requires a reviewed code change in both repositories. No content changes are included in the initial adapter.

After the build, `/studio-build.json` identifies the adapter, renderer and revision of each managed path. Set the commit through the build provider's trusted commit variable. A missing commit prevents Studio from asserting a deployment from that field alone.

## Verification

```sh
npm ci
npm test
npm run build
npm run verify:studio
CHROMIUM_PATH=/usr/bin/chromium npm run test:browser
```

The first-install verification writes a fictitious overlay and recovery copy under ignored `artifacts/`. Browser tests compare those copies at desktop and mobile sizes with outbound requests blocked. Version-specific Worker hosts allow read-only viewing and prohibit forms, analytics connections and indexing. Normal domain aliases still redirect to the canonical site.

## Operations

Use a separate pull request per publication. Review the exact SHA and its successful checks. Confirm the version marker and changed page after deployment. For recovery, revert the approved change in a fresh pull request, rerun the checks, review the new SHA and verify the previous page and media. Never reset the production branch.

The optional `STUDIO_LEADS` service binding with `STUDIO_INTAKE_KEY` is disabled by default. Enable it only after the owner has verified Studio delivery and agreed to store leads there. Without that binding or if Studio fails to acknowledge storage, the existing rate-limited form uses the original email or webhook delivery path. Recording a lead does not imply that an email was delivered.
