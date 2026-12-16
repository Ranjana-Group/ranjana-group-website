# Deployment (Vercel)

Nothing here has been done yet. The live site is still the Flutter build on Firebase, and no DNS or hosting setting was changed.

## 1. Preview

1. Push to GitHub. The old Flutter source and its Firebase workflow are no longer in this repository, so a push does not update the live Firebase site. They remain in the Git history (commit `fa5748b`).
2. In Vercel, import the GitHub repository and leave **Root Directory** empty. Vercel detects Next.js; keep the default build settings.
3. Add the variables from `.env.example`. Leave `NEXT_PUBLIC_PREVIEW` empty in production.
4. Open the preview address and check the pages and forms.

The EmailJS account may restrict allowed domains. If it does, add the preview and production domains there.

## 2. Before going live

- Update the Privacy Policy and Terms (`src/data/legal.ts`): they name `ranjana-group.web.app` and Google Firebase hosting.
- Send one real enquiry and one real quote from the preview and confirm both arrive.
- Decide whether the demo news articles and the Industries placeholders should go live.

## 3. Going live

1. In Vercel, add `ranjanaindustries.com` and `www.ranjanaindustries.com`. Keep the bare domain as primary.
2. Write down the current DNS records, then change them to the values Vercel shows.
3. Check https, the www redirect, `/sitemap.xml` and `/robots.txt`.
4. Resubmit the sitemap in Google Search Console.

## Rollback

Restore the previous DNS records. Keep the Firebase site running until the new site has proved stable.
