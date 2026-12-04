# Satyajit Sahoo — Portfolio

A responsive personal portfolio built with React, showcasing skills, experience, projects and education.

**Live:** https://portfolio-sage-sigma-60.vercel.app

## Sections

- Hero, with a resume download
- About
- Skills
- Experience
- Projects
- Education
- Contact

## Tech

React 18 · CSS3 · React Icons · Create React App

## Getting Started

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build in build/
```

## Project Structure

```
public/            static assets (index.html, resume PDF, profile photo, SEO files)
src/
  components/      one component + stylesheet per section
  data/            portfolio content (defaultPortfolio.js)
  utils/helpers.js shared hooks
  App.js
  index.js
```

To update content, edit `src/data/defaultPortfolio.js`.
