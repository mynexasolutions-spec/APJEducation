# APJ Education

Free resources for government and competitive exams, with a dashboard to manage everything on the website. Students do not log in.

Next.js, Supabase (database and admin login) and ImageKit (photos and PDFs).

## Run

```
npm install
npm run dev
```

Open http://localhost:3000. The dashboard is at http://localhost:3000/admin. For a production build, use `npm run build` and then `npm start`. The build reads the database, so `.env` must be in place.

## Settings

Put these in `.env` on your computer and in the hosting settings when the website goes online. Never commit them.

| Name | What it is | Needed online |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project address | yes |
| `NEXT_Publishable_key` | Supabase publishable key | yes |
| `SUPABASE_Secret_key` | Supabase secret key, server only | yes |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit address | yes |
| `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY` | ImageKit public key | yes |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key, server only | yes |
| `NEXT_PUBLIC_SITE_URL` | Real address of the website, for shared links and the sitemap | yes |
| `SUPABASE_DB_URL` | Direct database connection, only for the commands below | no |
| `SUPABASE_DB_CA` | Optional path of the Supabase certificate file, to verify the database connection | no |

## Commands

| Command | What it does |
| --- | --- |
| `npm run admin` | Creates a dashboard login, or sets a new password for an existing one |
| `npm run db:migrate` | Applies new files from `supabase/migrations` |
| `npm run db:seed` | Adds the starting content to tables that are empty. Never overwrites anything |
| `npm run pdfs` | Rebuilds the sample PDFs in `public/resources`. Needs Chrome or Edge |

## How it fits together

- `lib/admin/config.ts` lists everything the dashboard can edit. Lists, forms and input checks are built from it.
- `lib/content.ts` reads published content for the website and keeps it for an hour. Saving in the dashboard refreshes it at once.
- `lib/admin/actions.ts` holds every change the dashboard can make. Each one checks the admin first, and the database rules in `supabase/migrations` check again.
- Uploads go from the browser straight to ImageKit with a signature that fixes the folder, file type and size.

## Before going live

1. In the dashboard, replace the sample papers, booklets, sessions and contact details. The overview page lists what is left.
2. In Supabase, open Authentication and switch off new sign-ups. The website does not use them.
3. Set `NEXT_PUBLIC_SITE_URL`, then switch off preview mode in Website details.
