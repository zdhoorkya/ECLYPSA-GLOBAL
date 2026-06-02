# Hostinger Node.js Web App Deployment Report

Verified on June 1, 2026.

## Detection Summary

| Check | Result |
| --- | --- |
| Framework detected | Next.js App Router application |
| Next.js version | `15.5.18` |
| Required Node.js version | `>=20 <25` |
| Recommended Hostinger runtime | Node.js `24.x` or `22.x` |
| Package manager | npm with `package-lock.json` |
| Build command | `npm run build` |
| Start command | `npm run start` |
| Build output | `.next` |
| Production readiness | Ready |

## Verified Project Root

The upload archive must contain these items directly at its root:

```text
package.json
package-lock.json
next.config.js
tsconfig.json
app/
components/
lib/
public/
```

Do not wrap these files inside an additional parent folder in the ZIP.

## Production Verification

- `npm run build` completed successfully with Firebase values configured.
- `npm run build` completed successfully with `.env.local` intentionally absent.
- `npx tsc --noEmit` completed without TypeScript errors.
- `npm start` served the production build with HTTP `200`.
- The generated source ZIP was extracted into a fresh directory, installed with
  `npm ci`, and rebuilt successfully without an environment file.
- Source imports and public asset paths were checked for correct casing.
- `npm audit --omit=dev` reported zero vulnerabilities.
- `next.config.js` contains no experimental settings.

## Firebase Environment Variables

Import the local `.env.local` values through Hostinger's Environment Variables
step or add them manually in hPanel. Do not include `.env.local` inside the
source ZIP.

Required public values:

```text
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
```

The application remains build-safe when these values are absent. Firebase reads
return empty results and form submission reports that Firebase needs to be
configured.

## Hostinger Deployment Settings

Choose **Node.js Web App** and upload the clean ZIP or connect the repository.
Hostinger should auto-detect **Next.js**.

Use:

```text
Node.js version: 24.x or 22.x
Build command: npm run build
Start command: npm run start
```

If hPanel falls back to **Other**, select **Next.js** manually. For diagnostic
fallback only, the generated output directory is `.next`; a custom entry file is
not required when Hostinger runs the standard `npm run start` command.

## Official Hostinger References

- https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/
- https://www.hostinger.com/support/how-to-add-environment-variables-during-node-js-application-deployment/
