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

## Contact form configuration

The contact form uses the Pages advanced-mode Worker in `public/_worker.js`. Next exports it alongside `_routes.json`, which limits Worker execution to `/api/contact`. Use the existing Pages project. Configure and verify the preview environment before configuring or updating production.

- Open Apps Script for the response workflow and paste `integrations/google-sheets/Code.gs`. Set the script properties `CONTACT_SHEET_ID` (the private workbook ID) and `CONTACT_SHEET_SECRET` (a randomly generated secret of at least 32 bytes). The script uses the Sheets authorization scope of its deploying Google account and targets only the `Inquiries` tab. Keep other editors out of the script project.
- Deploy as a web app that executes as the deploying account and can receive requests from anyone. The handler verifies a short-lived HMAC signature before accessing Sheets. Keep the workbook itself restricted. Set `CONTACT_SHEET_URL` to the web app's `/exec` URL and set the matching `CONTACT_SHEET_SECRET` as a Pages secret. Avoid publishing any credentials in Git or chat.
- The `Inquiries` tab uses Received (UTC), Email, Full name, Reason, Message, and Reference in columns A–F. Existing Google Forms responses stay on their original tab.
- Configure a verified transactional sender in Resend. Set `CONTACT_RESEND_KEY` as a Pages secret and `CONTACT_FROM` to the verified sender address. Notifications go to `hello@reminising.com`.
- Configure Cloudflare rate limiting for POST requests to `/api/contact` before public launch. The handler also checks origin, schema, field length, and the hidden bot field.
- After uploading the new export to preview, submit one labeled test and verify it appears in Sheets and reaches the inbox. A saved row is the acceptance point. If the email fails, check Pages function logs for `contact_email_failed` and match the reference in the sheet.
