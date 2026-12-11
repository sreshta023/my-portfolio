# Developer Portfolio

A dark premium React portfolio built with Vite, GSAP + ScrollTrigger, and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Personalize before publishing

Edit `src/data.js`:
- Confirm your name and introduction.
- Add your public email and LinkedIn URL.
- Confirm skills and project descriptions.
- Add your accurate education details and CGPA if you want to display them.
- Add more projects and their individual repository/demo URLs.

Put your PDF resume at `public/resume.pdf`. If you do not want a resume download yet, remove the Resume links from `Navbar.jsx`.

## Build for deployment

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Project structure

```text
dev-portfolio/
├── public/
│   └── resume.pdf             # Add your resume here
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Journey.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── data.js                # Edit your personal information here
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

The current portfolio content is a starting point based on previously shared project and skill details. Review every detail before publishing. In particular, replace placeholder contact links and confirm education dates, grades, and project descriptions.

current working portfolio: https://myportfolio-olive-one-69.vercel.app/
