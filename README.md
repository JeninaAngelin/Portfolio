# Jenina Angelin — Portfolio

<p align="center">
  <b>AI & Data Science | Data Engineering | Machine Learning</b>
</p>

<p align="center">
  <a href="https://jeninaangelind.vercel.app/">🌐 Live Portfolio</a>
  ·
  <a href="https://www.linkedin.com/in/jenina-angelin/">LinkedIn</a>
  ·
  <a href="https://github.com/JeninaAngelin/Personal-Portfolio">GitHub</a>
</p>

<p align="center">
  <img src="./Images/readme-img.png" alt="Jenina Angelin Portfolio" />
</p>

---

## 👩‍💻 About

Hi! I'm **Jenina Angelin**, an Artificial Intelligence and Data Science graduate
and Data Engineer interested in building data-driven and intelligent systems.

This portfolio showcases my professional experience, technical skills,
projects, research, and achievements.

## Acknowledgements

This portfolio was initially developed using the open-source React portfolio
project created by Soumyajit Behera (@soumyajit4419).

The original project provided the initial portfolio structure and served as
the foundation for this website.

The current version has been customized and extended with my own:

- 🏠 Personal introduction and landing page
- 👩‍💻 About Me
- 💼 Professional Experience
- 🚀 Projects
- 📄 Resume
- 🛠️ Technical Skills
- 📱 Responsive design
- ✨ Interactive UI and animations
- 🐙 GitHub integration

A sincere thank you to Soumyajit Behera for making the original project
available as a starting point for customization.

Original project:
https://github.com/soumyajit4419/Portfolio

## 🛠️ Built With

- React.js
- JavaScript
- React Bootstrap
- CSS3
- React Router
- React Icons
- React Parallax Tilt
- React Chrono
- Typewriter Effect
- Vercel

## 📂 Portfolio Sections

### Home
Introduction and overview of my professional profile.

### About
My background, technical skills, tools, and technologies.

### Experience
My professional experience and internships.

### Projects
Descriptions of selected projects.

### Resume
My current resume for downloading.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/JeninaAngelin/Portfolio.git
cd Personal-Portfolio
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

### Production Build

To create an optimized production build:

```bash
npm run build
```

The production-ready files will be generated in the `build/` directory.

## Development — Node.js, npm, and dependency maintenance

Recommended repository hygiene and developer guidance:

- Keep `.gitignore` tracked in the repository (already present). It should exclude `node_modules/` (do not commit), any personal `.env` files, and build/coverage artefacts. Keep `package-lock.json` committed so installs are reproducible.
- Add a Node version file so contributors use the same Node runtime. This repo includes a `.nvmrc` with Node 18. If you use nvm:

  ```bash
  nvm use
  # or explicitly
  nvm use 18
  ```

- The `engines` field is now present in `package.json` to indicate the supported Node/npm versions.

Install and start (local development):

```bash
# recommended for CI and reproducible installs
npm ci
# or for local development where you want measured upgrades
npm install
npm start
```

Dependency maintenance and updates:

- Check outdated packages:

```bash
npm outdated
```

- Run security audit and attempt fixes:

```bash
npm audit
npm audit fix
```

- To upgrade across major/minor versions, consider using `npm-check-updates` (ncu):

```bash
npx npm-check-updates -u
npm install
```

- Keep `package-lock.json` in the repo and prefer `npm ci` in CI to ensure deterministic installs.

Automation and CI suggestions:

- Enable automated dependency updates via GitHub Dependabot or a similar service to keep dependencies fresh and secure.
- Add a simple CI workflow to run `npm ci` and `npm test` on PRs so upgrades are validated automatically.

Environment variables:

- Use `.env.example` (added) to document environment variables expected for local development. Do not commit a real `.env` with secrets.

## Deployment

This repo includes a manual GitHub Actions workflow at `.github/workflows/deploy.yml`.

- The workflow is triggered only manually via `workflow_dispatch`.
- It deploys to Vercel by sending a POST request to the URL stored in the secret `VERCEL_DEPLOY_HOOK`.
- This is useful when you want to control deployments from `main` only.

To deploy from GitHub Actions:

1. Push your changes to `main` or open a PR if you want review first.
2. In GitHub, go to the `Actions` tab and choose `Manual Deploy to Vercel`.
3. Click `Run workflow` and select the branch to deploy.

To deploy directly from Vercel instead:

- In Vercel project settings, set the production branch to `main`.
- Disable automatic preview deployments for other branches if you do not want branch previews.
- Use `vercel --prod` or the Vercel dashboard to trigger production deployments manually.

Recommended Vercel settings for manual control:

- Production branch: `main`
- Disable automatic preview deployments for feature branches
- Disable automatic production deployment if you want all production releases to be manual

## Notes on Vercel preview deployments

Vercel may still create preview deployments for feature branches if GitHub integration is enabled and preview deployments are turned on. That is expected behavior.

If you want only the main production deployment to be active:

- Keep the `main` production branch configured in Vercel.
- Turn off preview deployments for branches you do not want deployed automatically.
- Delete or keep feature branches as needed; closing a PR does not automatically remove the branch or its existing preview deployments.

If you want, I can also help add a second workflow that runs `npm ci` and `npm test` on every PR before manual deployment.

