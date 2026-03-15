# Ufckennels214 LLC — Website

Modern marketing site for **Ufckennels214 LLC** (landscaping, junk removal, roadside assistance in McKinney, Texas / Collin County). Built with **Next.js 14** (App Router), **React**, **TypeScript**, and **Tailwind CSS**.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment (optional)**

   Copy `.env.example` to `.env.local` and set:

   - `NEXT_PUBLIC_CONTACT_EMAIL` — Email shown on the site and used for contact/mailto. Defaults to `info@ufckennels214llc.com` if not set.
   - `NEXT_PUBLIC_PHONE` — Optional; phone is already set in `lib/site.ts` (214-548-0264).

3. **Run locally**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Project structure

- `app/` — App Router pages: Home, Services, About Us, Gallery, Contact
- `components/` — Header, Footer, Hero, CTAButton, ServiceCard, ContactForm, GalleryGrid (with lightbox)
- `lib/site.ts` — Site name, tagline, phone, email (env), nav links, gallery image URLs

## Replacing images / email

- **Contact email:** Set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` (or edit `lib/site.ts`).
- **Gallery images:** Edit the `galleryImages` array in `lib/site.ts` and the `images` array in `components/GalleryGrid.tsx` if you use different URLs. For local images, place files in `public/` and reference as `/filename.jpg`.
- **Phone:** Set `NEXT_PUBLIC_PHONE` or change the default in `lib/site.ts`.

## Contact form

The contact form opens the user’s email client with a pre-filled mailto link. To use a backend (e.g. send email from the server), add an API route (e.g. `app/api/contact/route.ts`) and point the form to it; keep `CONTACT_EMAIL` or similar in env for the recipient.

## Push to GitHub

The repo is already initialized with an initial commit. To push to GitHub using a token from an env file:

1. **Create a GitHub Personal Access Token** (Settings → Developer settings → Personal access tokens) with `repo` scope.

2. **Add the token to a `.env` file** in this folder or in the parent `Websites` folder. Use exactly one of these formats (no space around `=`):
   ```
   GITHUB_TOKEN=ghp_yourTokenHere
   ```
   or
   ```
   GH_TOKEN=ghp_yourTokenHere
   ```

3. **Run the push script** (creates the repo `ufckennels214-next` under your GitHub user and pushes):
   ```powershell
   cd ufckennels214-next
   .\push-to-github.ps1
   ```
   Or set the token in the session and run:
   ```powershell
   $env:GITHUB_TOKEN = 'ghp_yourTokenHere'
   .\push-to-github.ps1
   ```
