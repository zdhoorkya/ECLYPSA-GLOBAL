# ECLYPSA Global

Premium corporate homepage for ECLYPSA Global, built with Next.js 15, TypeScript,
Tailwind CSS, GSAP, ScrollTrigger, Lenis, Framer Motion, and Firebase.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Firebase

Copy `.env.example` to `.env.local` and add the public Firebase web app values.
The client initializes Analytics, reads published `news` and `careers` documents,
writes enquiry submissions to `contactForms`, and exports Firebase Storage for
future public media.

Deploy the included Firestore and Storage rules with the Firebase CLI:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

## Hostinger Node.js Web App Deployment

Upload the generated `ECLYPSA-GLOBAL-hostinger.zip` archive through Hostinger's
Node.js Web App flow, or connect a repository containing the same source files.
Use Node.js `24.x` or `22.x`, `npm run build`, and `npm run start`.

Import the values from `.env.local` through Hostinger's Environment Variables
step. Keep `.env.local`, `.next`, and `node_modules` out of the uploaded source.

See `HOSTINGER_DEPLOYMENT_REPORT.md` for the complete verification report.
