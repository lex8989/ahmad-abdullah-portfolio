# Ahmad Abdullah · Portfolio

Bilingual portfolio for cybersecurity and IT support, built with Astro and hosted on GitHub Pages.

- [Live portfolio](https://lex8989.github.io/ahmad-abdullah-portfolio/)
- [Projects and articles](src/content/)
- [Contact service](contact-worker/)

## Preview and edit

Use Node.js 22 or newer and install the locked dependencies.

```sh
npm ci
npm run dev
```

Projects and posts are Markdown in `src/content/projects/{en,de}` and `src/content/blog/{en,de}`. Create matching filenames in both languages and copy the frontmatter from the nearest example. Lower `order` values appear first. Set `featured: true` for a home-page project. Set `draft: true` in both project translations to keep a project out of the site. Add the home lab only when real content and its translation are ready. Profile text and skills are in `src/profile.ts`.

The public CV and checklist PDFs are in `public/cv`. To regenerate them along with the site images, run `python scripts/make-public-assets.py` with Pillow, ReportLab, pypdf, and DejaVu Sans installed. The script builds them from public text.

## Publish updates on GitHub Pages

1. Copy `.env.example` to `.env`. For a fork, set `SITE_URL` to your Pages origin and `BASE_PATH` to `/YOUR-REPOSITORY`, or `/` for a user site at the origin root.
2. Commit and push your source changes to `main`. Use a Git identity that follows your privacy preferences.
3. Run `npm run deploy` in Bash with authenticated Git. It builds and publishes the static files to `gh-pages` with a regular Git push.
4. For a new repository, open **Settings → Pages**, choose **Deploy from a branch**, select **gh-pages / (root)**, and save. For this repository, that setting is already configured.

For Netlify or Cloudflare Pages, use `npm run build` as the build command, `dist` as the publish directory, the deployed origin as `SITE_URL`, and `/` as `BASE_PATH`.

## Enable the contact form

The static website stays on GitHub Pages. The optional Cloudflare Worker is the form endpoint. I chose it because it can verify Turnstile, reject invalid requests, rate-limit submissions, and keep the delivery address in Worker secrets. Resend sends accepted messages. The form stays disabled until both public settings are supplied, and Turnstile loads only when visitors start verification.

1. In Cloudflare, create a managed Turnstile widget for the host of your GitHub Pages site and keep pre-clearance disabled. Save the site key for the build and the secret for the Worker.
2. In Resend, verify a sender domain you control and create a sending API key. Worker and Turnstile free tiers are available. Sender-domain registration and email-provider quotas depend on your setup.
3. In `contact-worker/wrangler.toml`, set `SITE_ORIGIN` to your Pages origin, without the repository path or trailing slash. Authenticate Wrangler in your own shell, then run these commands from `contact-worker/`.

   ```sh
   npx wrangler deploy
   npx wrangler secret put TURNSTILE_SECRET
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put RECIPIENT_ADDRESS
   npx wrangler secret put SENDER_ADDRESS
   ```

4. In the root `.env`, set `PUBLIC_CONTACT_ENDPOINT` to the Worker HTTPS URL plus `/contact` and `PUBLIC_TURNSTILE_SITE_KEY` to the widget’s public site key. Keep addresses and secrets in the Worker and provider dashboards. Rebuild and deploy.
5. Update both privacy pages with the actual services, legal basis, retention and deletion arrangements. Send a test from the deployed site, confirm receipt, and check error feedback before inviting messages.

## Privacy checklist

**Check whether German law requires an Impressum for your site and exactly which operator and contact details it must contain.** The Impressum and Datenschutzerklärung are drafts in both languages. If required information conflicts with your privacy preferences, establish a compliant publishing arrangement before relying on the placeholders.

- Review public text, metadata, PDF contents and metadata, social images, and Git history for private contact details or a location more specific than Germany.
- Keep the two original CVs outside the public repository and upload only the generated public versions. Verify all timeline dates, titles, and first-person descriptions.
- Review your employer’s publication rules. Keep internal identifiers, ticket details, configurations, and individual exercise results out of case studies.
- Review provider terms, privacy notices, data transfers, and retention. Keep the form disabled until the delivery service and both privacy pages are ready.
- Confirm the language links, CV downloads, search, filters, keyboard navigation, and contact form status messages after a deploy.
