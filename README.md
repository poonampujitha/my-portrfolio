# Poonam Pujitha — SDE Portfolio

A responsive, editable React + Vite portfolio for software engineering and technology job applications.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`
6. Output directory: `dist`
7. Select **Deploy**.

The included `vercel.json` supports SPA routing. Every future push to the connected production branch will trigger a new deployment, keeping the same public URL.

## Update your content

Edit the data files in `src/data/`:
- `profile.js` — headline, summary, contact links and profile details.
- `projects.js` — project descriptions, features, technologies and links.
- `skills.js` — technical skills.
- `education.js` — education, certifications and achievements.

## Before publishing

Replace the placeholder GitHub and LinkedIn URLs in `src/data/profile.js` and `src/data/projects.js` with your actual profile/repository links. Add verified live demo URLs if available. Review the project descriptions so they accurately reflect what is implemented. The resume PDF in `public/resume.pdf` is the uploaded resume; replace it whenever you update your resume.
