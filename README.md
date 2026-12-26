# WebFlex website
`npm install && npm run dev`

Copy `.env.example` to `.env.local` and fill it in, then rebuild.
Without Resend keys the form saves to `.data/enquiries.jsonl` in development and returns an error in production.
Edit services and projects in `lib/data.ts`.
