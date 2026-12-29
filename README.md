# APJ Education

Free resources for government and competitive exams. Frontend only: no login, no database and no admin panel yet.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000. For a production build, use `npm run build` and then `npm start`.

## Where to change things

| What | File |
| --- | --- |
| Name, contact details, preview mode | `data/site.ts` |
| Exams | `data/exams.ts` |
| Application links and last dates | `data/forms.ts` |
| Exam dates and sessions | `data/events.ts` |
| Notices | `data/notices.ts` |
| Common questions | `data/faq.ts` |
| Photo shown when a link is shared | `app/opengraph-image.jpg` |
| Sample questions and booklets | `content/`, then run `npm run pdfs` |

`npm run pdfs` rebuilds every PDF in `public/resources` and `data/pdf-manifest.json`. It needs Chrome or Edge.

## Before going live

1. Replace the sample papers, sessions and contact details with real ones.
2. Check every exam date on the official website and update `datesCheckedOn`.
3. Connect the contact form to a backend that checks the input and limits repeat requests.
4. Set `NEXT_PUBLIC_SITE_URL` to the real address and `preview` to `false`. Until then search engines are asked not to index the site.
