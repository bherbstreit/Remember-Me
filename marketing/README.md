# Reminising marketing release

Run these commands inside this directory.

```sh
npm ci
npm run typecheck
npm run build
```

The static export is in `out/`. Serve it as static files when checking the release. The export contains Home, About Us, the sample life story, and a 404 page. Use `/sitemap.xml` to verify the indexable routes. Unknown routes and prototype endpoints must return 404. Use the site's custom 404 so Cloudflare Pages does not fall back to SPA routing.

## Cloudflare Pages

Use a separate Direct Upload Pages project for staging. Configure Cloudflare Access for the founder on the staging project's base hostname and preview aliases before uploading. Verify access from a signed-out browser and verify the founder can open the preview. Keep the production domain detached until the founder approves the exact content, hostnames, and infrastructure changes.

Upload the reviewed `out/` directory only. Use an independently configured production project, with no Pages Functions, and retain the previously approved deployment for rollback. Confirm the existing site and DNS before proposing custom domain changes.

## Editorial review

The sample uses a pseudonym, removes duplicated text, and omits direct identifiers and sensitive details. The original photographs remain recognizable. The founder should review this treatment and the sample imagery together before public release. The two secondary hero captions are descriptive labels.

Privacy, Terms of Use, and Accessibility links are pending approved destinations. The temporary inbox handles research, Phoenix services, and business inquiries using distinct subject lines.
