# Running the Sylvon Digital Solutions website on your computer

## What you need

- A computer running Windows 10/11, macOS or Linux
- **Node.js version 20 or newer** (free) — download the **LTS** installer from https://nodejs.org
- An internet connection for the first install

## Step 1 — Unzip the folder

Right-click `sylvon-website.zip` and choose **Extract All** (Windows) or double-click it (Mac).
You get a folder named `sylvon-website` containing `package.json`, `app`, `components`, `public` and so on.
Put it somewhere easy to find, such as your Desktop.

## Step 2 — Open a terminal inside that folder

**Windows**
1. Open the `sylvon-website` folder in File Explorer.
2. Click the address bar at the top, type `powershell` and press Enter.

**Mac**
1. Right-click the `sylvon-website` folder in Finder → **Services** → **New Terminal at Folder**.
   (Or open Terminal, type `cd `, drag the folder in, and press Enter.)

## Step 3 — Check Node.js is installed

Type this and press Enter:

```
node -v
```

You should see `v20.x`, `v22.x` or higher. If you see an error or a version below 20, install Node.js from https://nodejs.org first, then close and reopen the terminal.

## Step 4 — Install the project dependencies

Type these commands one at a time:

```
corepack enable
pnpm install
```

`pnpm install` downloads everything the site needs; the first run takes a minute or two.

If `corepack` or `pnpm` gives an error, use npm instead:

```
npm install
```

## Step 5 — Add the email key (only needed for the contact form)

The site runs fine without this, but the contact form can only send email when a Resend API key is present.

1. In the `sylvon-website` folder, find the `.env.example` file and make a copy named `.env.local`:

   - Windows (in the same PowerShell window): `copy .env.example .env.local`
   - Mac: `cp .env.example .env.local`
   - Or create the file by hand in Notepad — when saving, set **Save as type** to **All files** so the name is `.env.local` and not `.env.local.txt`.

2. Open `.env.local`, replace `re_your_api_key_here` with your Resend API key and save.
   Get a free key at https://resend.com/api-keys (sign up with **sylvontech5@gmail.com**; no domain is needed — skip the domain prompt).

## Step 6 — Start the site

```
pnpm dev
```

(If you used npm in Step 4, run `npm run dev` instead.)

Wait a few seconds until the terminal says **Ready**, then open this address in your browser:

**http://localhost:3000**

Keep the terminal window open while you browse. Press **Ctrl + C** in the terminal to stop the site.

## Optional — production mode

To preview the site exactly as it would be built for the web:

```
pnpm build
pnpm start
```

Then open http://localhost:3000 again.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `'pnpm' is not recognized` or `command not found` | Use `npm install` then `npm run dev`. |
| `You are using Node.js ...` version error | Install Node.js 20 or newer from nodejs.org and reopen the terminal. |
| Port 3000 already in use | Next.js automatically uses 3001 — open the address it prints. |
| Contact form shows the error message | Check `.env.local` exists, has a valid `RESEND_API_KEY`, then stop (Ctrl + C) and run `pnpm dev` again. |
| Contact form works but no email arrives | Check the Spam folder, and make sure the Resend account uses sylvontech5@gmail.com. |

## Where things live

- `app/page.tsx` — home page
- `app/services/`, `app/work/`, `app/why-choose-us/`, `app/contact/` — the four navigation pages
- `app/api/contact/route.ts` — contact form email handler
- `components/` — site sections (hero, services, work, contact form, live chat)
- `lib/content.ts` — services, reasons and contact details
- `.v0-cms/work/` — case study content
- `public/` — images and logo
- `scripts/build-xampp.mjs` — optional static export script for XAMPP hosting (not needed to run locally)
