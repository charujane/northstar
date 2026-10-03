# The Guided Life

A responsive coaching website for The Guided Life, built with Next.js and ready for Vercel.

## Before publishing

1. Replace the illustrated portrait placeholder in the About section with your own photo when ready.
2. Confirm that `hello@theguided.life` is the right inbox for class signups. To use another address, set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel.
3. Create the recurring Zoom meeting and reply to new signup emails with the meeting link.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Upload these files to a new GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js defaults and deploy.
4. Add `theguided.life` under **Settings → Domains**.

If your signup address is not `hello@theguided.life`, add an environment variable in Vercel named `NEXT_PUBLIC_CONTACT_EMAIL` with your preferred address, then redeploy.
