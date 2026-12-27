# Jai Ganesh J — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js**, **JavaScript**, **HTML5**, and **CSS3** (powered by Vite and Lucide icons).

Designed to communicate three things clearly:
1. Practical **Full-Stack Development** experience (React.js, Node.js, Express.js, MySQL, MongoDB).
2. Active **Artificial Intelligence & Machine Learning** learning through the current internship at **Techno Versatile**.
3. A continuously learning **Computer Science Engineer** grounded in fundamentals and real-world problem solving.

## Profile Snapshot

- **Name:** Jai Ganesh J
- **Degree:** B.E. Computer Science and Engineering — Anna University (Regulation 2021)
- **College:** Karpaga Vinayaga College of Engineering and Technology
- **Academic Standing:** 3rd Year · 7.9 CGPA (No History of Arrears) · Class of 2028
- **Internships:**
  - Full-Stack Development Intern — **8Queens Software Technologies Private Limited**
  - Artificial Intelligence & Machine Learning Intern — **Techno Versatile** *(Currently Pursuing)*
- **Email:** jaiganeshjayamani@gmail.com
- **LinkedIn:** [linkedin.com/in/jai-ganesh-j-579456315](https://www.linkedin.com/in/jai-ganesh-j-579456315)
- **GitHub:** [github.com/Jaiganesh19](https://github.com/Jaiganesh19)

## Features

- Dark-first developer aesthetic with **light / dark mode toggle** (persisted in `localStorage`)
- **Responsive layout** for desktop, tablet, and mobile with slide-down mobile navigation
- **Smooth scrolling** with active section highlighting (scroll spy)
- **Filterable Technical Skills** across 5 categories (Languages, Frontend, Backend, Databases, AI & ML) with honest scope labels
- **Categorized Tools & Technologies** section with consistent Lucide icons (VS Code, Eclipse IDE, Jupyter Notebook, MySQL Workbench, MySQL Server, MongoDB, JSON Server)
- **Internship Experience Timeline** distinguishing active vs. completed roles
- **Filterable Featured Projects** with theme-aware vector workflow diagrams and an accessible **Project Details** modal
- **Education** section featuring college, current year, CGPA, arrears status, and graduation year
- **Contact Form** with client-side validation, honeypot spam protection, and `mailto:` fallback (plus optional Formspree / Web3Forms endpoint support)
- **Resume Download button** with clean modal guidance until your PDF is attached
- **Scroll-based reveal animations** (respects `prefers-reduced-motion`) and floating **Back-to-Top** button
- SEO & Open Graph metadata in `index.html`

## Featured Projects

1. **House Price Prediction Using Machine Learning** *(AI & ML)* — Simple Linear Regression workflow using Python, Pandas, NumPy, Matplotlib, Seaborn, and Scikit-learn.
2. **Student Performance Dataset – EDA** *(Data Analysis)* — Exploratory Data Analysis, missing value checks, statistical summaries, and correlation visualization in Jupyter Notebook.
3. **Dashboard Development** *(Full-Stack)* — Component-based responsive dashboard interface built with React.js, JavaScript, HTML5, and CSS3.
4. **React.js Web Applications** *(Frontend)* — Interactive UIs practicing React Hooks, dynamic data handling, and JSON Server mock API integration.
5. **Node.js Backend Projects** *(Backend)* — Server-side JavaScript, Express.js routing, MongoDB connectivity, and REST API fundamentals.

## Tech Stack

- **Frontend:** React 18, JavaScript (ES6+), HTML5, CSS3
- **Build Tool:** Vite 6
- **Icons:** `lucide-react`
- **Fonts:** Space Grotesk, Inter, JetBrains Mono

## Project Structure

```text
portfolio/
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── resume/
│       └── README.txt              # Place your resume PDF here
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── portfolioData.js        # Single source of truth for all content & links
    ├── hooks/
    │   ├── useTheme.js
    │   ├── useScrollSpy.js
    │   └── useReveal.js
    ├── styles/
    │   ├── tokens.css              # Design tokens (dark & light themes)
    │   ├── global.css              # Base styles, layout utilities, animations
    │   └── components.css          # Modular component styles
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Tools.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── ProjectVisual.jsx
        ├── ProjectModal.jsx
        ├── Education.jsx
        ├── Contact.jsx
        ├── ResumeModal.jsx
        ├── Footer.jsx
        └── BackToTop.jsx
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173/)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## Remaining Optional Setup

All editable content lives in **`src/data/portfolioData.js`**:

1. **Internship dates** — Replace `[Add Start Date]` / `[Add Internship Duration / Dates]` in `INTERNSHIPS`.
2. **Resume PDF** — Place your PDF at `public/resume/Jai_Ganesh_J_Resume.pdf` and set `resumeAvailable: true` inside `PERSONAL_INFO`.
3. **Project links** — Add real `githubUrl` / `liveUrl` values inside `PROJECTS` to enable Code / Demo buttons automatically.
4. **Direct form submissions** — Optionally paste a [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) URL into `CONTACT_INFO.formEndpoint`. Currently, submitting the form opens a pre-filled email draft to `jaiganeshjayamani@gmail.com`.
5. **Git & GitHub in Tools** — Add them to `TOOL_GROUPS` once practical usage is confirmed.

## License

This project is created for personal portfolio use by **Jai Ganesh J**.
