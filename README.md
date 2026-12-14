# vishallkumar.com

My portfolio: the products I've built, a case study for each, my résumé and a contact form.
Live at [www.vishallkumar.com](https://www.vishallkumar.com).

## Stack

- **Next.js 16** (App Router) with **React 19** and **TypeScript**. Every page is prerendered at build
  time, so visitors get static HTML from Vercel's CDN.
- **Tailwind CSS 4** for styling, on top of a small set of design tokens in `src/app/globals.css`.
- **Recursive**, a variable font, self-hosted through `next/font`. Only the Latin subset and the axes
  the site uses are included (about 85 KB). The headline's one animation moves the font's Casual axis,
  which changes letter shapes without changing their widths, so nothing on the page shifts.
- The **contact form** is a Server Action. Messages are validated with **Zod** and delivered by email
  through **Resend**. It works with JavaScript turned off, and if delivery fails the visitor gets
  their message back as a prefilled email or WhatsApp link, so nothing they typed is lost.
- **Social preview images** are generated at build time with `next/og`.

## Running it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Before pushing:

```bash
npm run check        # type check, lint and production build
```

## Environment variables

Set these in Vercel under Project Settings, Environment Variables. For local development, put them
in `.env.local`, which git ignores.

| Variable             | Required | What it does                                                                                    |
| -------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | Yes      | API key from [resend.com](https://resend.com). Without it the form offers email and WhatsApp.  |
| `CONTACT_TO_EMAIL`   | No       | Where messages go. Defaults to the address in `src/content/site.ts`.                           |
| `CONTACT_FROM_EMAIL` | No       | Sender, e.g. `Portfolio <hello@vishallkumar.com>`. Needs the domain verified in Resend.         |

Until the domain is verified in Resend, leave `CONTACT_FROM_EMAIL` unset. Resend's shared test
sender can only deliver to the email address the Resend account was created with.

## Where things live

| Path                            | What's in it                                                   |
| ------------------------------- | -------------------------------------------------------------- |
| `src/content/site.ts`           | Name, contact details, experience, education, skills           |
| `src/content/projects.ts`       | The projects on the home page and the résumé                   |
| `src/content/case-studies/`     | The long-form write-up for each project                        |
| `src/content/shots/`            | Screenshots of each product                                    |
| `src/app/`                      | Pages, the contact Server Action, sitemap, robots, icons       |
| `src/components/`               | Header, footer, contact form, project feature, theme toggle    |
| `next.config.ts`                | Security headers and redirects from the old site's URLs        |

## Updating content

**A project or a skill.** Edit `src/content/projects.ts` or `src/content/site.ts`. The home page,
the case studies and the résumé page all read from these files.

**The screenshots.** Chrome needs to be installed. This captures each live app at 1440 by 900:

```bash
npm run shots
```

**The résumé PDF.** The PDF at `public/assets/Vishal-Kumar-Resume.pdf` is printed from the `/resume`
page, so update the content files first, then:

```bash
npm run build && npm run start      # leave this running
npm run resume:pdf                  # in a second terminal
```

**The icons.** `src/app/icon.svg` is the source. After changing it, run
`node scripts/build-icons.mjs` to rebuild `favicon.ico` and `apple-icon.png`.

## Deploying

Vercel builds every push. `main` is production; any other branch gets a preview URL.
`vercel.json` pins the framework to Next.js, because this project used to be deployed as a static
folder and the old project settings would otherwise still apply.
