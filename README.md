# Sakshi Gupta — Portfolio

A React + Vite + Tailwind CSS (v4) + GSAP personal portfolio, built from your resume and brief.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```
Output goes to `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com -> New Project -> import the repo.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. Deploy.

## Contact form (EmailJS)

The contact form works out of the box via a mailto fallback. To make it send emails directly:

1. Create a free account at https://www.emailjs.com
2. Add an email service + template.
3. Open `src/components/Contact.jsx` and replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY.

## Notes on content

- All facts (education, CGPA, experience, projects, achievements, certifications) are pulled directly from your resume.
- Skill Gap Analyzer and Game Recommendation were left out (no details existed yet). Add them to src/data/content.js -> projects whenever ready.
- GitHub stats widgets pull live from your GitHub username automatically.
- Update src/data/content.js any time your info changes -- everything on the site reads from that one file.
- Replace public/assets/Sakshi_Gupta_Resume.pdf if you update your resume, keeping the same filename.
