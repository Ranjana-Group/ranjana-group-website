# Deployment (Firebase Hosting)

The site is a static export: `npm run build` writes everything to `out/`, and `firebase.json` holds the redirects, security headers and caching.

| Firebase project | Address | Use |
| --- | --- | --- |
| `ranjana-group-website` | `ranjanaindustries.com` | Live site. Still the old Flutter version |
| `ranjana-group` | `ranjana-group.web.app` | Testing and previews |

## Preview

```bash
npm run build
firebase hosting:channel:deploy nextjs-preview --expires 30d --project ranjana-group
```

The command prints a temporary address. Firebase keeps preview addresses out of search engines. To run the browser tests against it, set `BASE_URL` to that address and run `npm run test:e2e`.

## Going live

This replaces the Flutter site. No DNS change is needed, because the domain already points to this Firebase project.

1. Send one real enquiry and one real quote from the preview and confirm both arrive. If EmailJS restricts domains, allow the preview address.
2. Decide whether the demo news articles and Industries placeholders should go live.
3. Deploy with an account that has the Firebase Hosting Admin role on `ranjana-group-website`:

   ```bash
   npm run build
   firebase deploy --only hosting --project ranjana-group-website
   ```

4. Check the home page, a product page, `/sitemap.xml`, `/robots.txt` and the `www` redirect. The `www` redirect is set in the Firebase console, not in `firebase.json`.
5. Follow `SEO_DEPLOYMENT_CHECKLIST.md`.

There is no automatic deployment. The old GitHub workflow was removed with the Flutter source and remains in the Git history (commit `fa5748b`).

## Rollback

In the Firebase console, open Hosting for `ranjana-group-website`, find the previous release and choose **Rollback**.
