# Nahidur Zaman — Portfolio

React, Vite and Tailwind CSS. Content is built in; Supabase optionally adds editing at `/admin` and a contact inbox.

## Run

```bash
npm install
npm run dev
npm run build
```

Without a `.env` the site works from the built-in content and the contact form opens the visitor's mail app.

## Content

| What | Where |
| --- | --- |
| Profile, experience, skills, education, awards | `src/content/site.js` |
| Projects | `src/content/projects.js`, screenshots in `public/projects/` |

After editing: `npm run cv` (CV PDF, preview image, sitemap; needs Google Chrome) and `npm run sql` (regenerates `supabase/migrate.sql`).

Keep this repository free of employer system names, private addresses, phone numbers and credentials.

## Supabase setup

1. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Never put the service role key in a `VITE_` variable.
2. New project only: run `supabase/schema.sql`.
3. Run `supabase/migrate.sql` in the SQL editor. It backs up existing rows to the `portfolio_backup` schema, locks writes to administrators and loads the content.
4. Create your user under Authentication, then:
   `INSERT INTO public.admins (user_id) SELECT id FROM auth.users WHERE email = 'you@example.com';`
5. Turn off public sign-ups.

Once the migration has run, the database is what the site shows: edit at `/admin`. Later content-file changes do not overwrite it.

## Deploy

Vercel, framework preset Vite. `vercel.json` provides the single-page rewrite and security headers. If the domain changes, update the URL in `index.html`, `public/robots.txt`, `src/hooks/useMeta.js` and `scripts/build-assets.mjs`.
