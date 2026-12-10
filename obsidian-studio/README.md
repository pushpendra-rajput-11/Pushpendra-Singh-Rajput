# Obsidian Studio
React/Vite portfolio with original CSS motion, dark/light modes, seven project entries, case-study routes and Vercel Node/MongoDB CMS API. Existing portfolio code is preserved outside this directory.

Run npm install and npm run dev (frontend only). Use Vercel dev for the API. Build: npm run build.

## Deployment
Set Vercel root directory to obsidian-studio. Add MONGODB_URI (a dedicated database), MONGODB_DB, ADMIN_PASSWORD (long unique password), SESSION_SECRET (random 32+ characters) in project environment settings, then redeploy. Do not commit these values. Without configuration, public seed content works, contact uses email app and CMS login is intentionally disabled. /admin is the workspace. Add real screenshots via HTTPS URLs in each project's image field. Concept art is labeled as such. No fake live analytics. Review personal details, current experience, resume and project descriptions before job applications. The current implementation does not include a resume file, media upload, advanced traffic analytics or email notifications. For production hardening add spam prevention/rate limiting on public endpoints and TTL index on loginAttempts.expires; configure monitoring and backups.
