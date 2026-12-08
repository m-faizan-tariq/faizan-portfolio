# Muhammad Faizan Tariq Portfolio

Personal portfolio website hosted on GitHub Pages.

> Data Analyst based in England, UK (Willing to Relocate), specialising in SQL, Google BigQuery, Power BI, Looker Studio, Python and Advanced Excel.

Live site: https://m-faizan-tariq.github.io/faizan-portfolio/

## About

Data Analyst with over seven years of commercial experience across UK transport and supply chain logistics, UK local government, and e-commerce analytics. Holds an MSc Data Science and Analytics (Distinction) from the University of Hertfordshire and a Bachelor of Electrical Engineering from NUST.

All portfolio content is aligned with the approved two-page UK Master CV. Contact details used are faizantariq44444@gmail.com, the public LinkedIn and GitHub profiles, and the UK location. No home address or confidential employer information is published.

## SEO, structured data & tracking

- Canonical URL, Open Graph/Twitter metadata and a 1200×630 social image point at the GitHub Pages site.
- schema.org JSON-LD (Person, WebSite, WebPage) declares the factual title "Data Analyst"; the Person `sameAs` array lists only the external LinkedIn and GitHub profiles.
- `robots.txt` and `sitemap.xml` use the live GitHub Pages URLs.
- Outbound links use `utm_source=portfolio&utm_medium=website&utm_campaign=jobsearch`.
- `app.js` captures UTM parameters and fires `cv_download`, `linkedin_click`, `github_click`, `email_click` and `project_expand` events. Analytics is opt-in via `ANALYTICS_CONFIG` (Cloudflare Web Analytics token or GA4 measurement ID); unconfigured means zero network calls.
- The hero offers the approved two-page CV download: `Muhammad Faizan Tariq CV.pdf`.

## Sections

| Section | Description |
|---------|-------------|
| About Me | Professional profile aligned with the Master CV |
| Featured Projects | House Prices in England and Wales using AI, Bitcoin Price Dynamics using R |
| Relevant Experience | Unipart Logistics at Jaguar Land Rover GPLC, Torbay Council, AlSouq |
| Additional UK Experience | Uber and Amazon Flex, Recruit4Staff, N2O |
| Education | MSc Data Science and Analytics (Distinction), NUST, GCU, DPS |
| Key Skills | BigQuery, Looker Studio, Power BI, SQL Server, SAP, Python, R, Excel |
| Certifications | Microsoft Azure AI Fundamentals AI-900, SIEMENS PLC |
| Contact | Email, LinkedIn, GitHub and England, UK location |

## Projects

- Predicting and Visualizing House Prices in England and Wales using AI: machine learning and deep learning models using HM Land Registry and Energy Performance Certificate data (Python, Pandas, NumPy, Scikit-learn, TensorFlow/Keras, XGBoost). Project Page, GitHub Repo and Final Project Report PDF linked.
- Analysing Bitcoin Price Dynamics using R: statistical analysis of three years of historical Bitcoin data (R, zoo). Project Page and GitHub Repo linked.

## Tech Stack

- Frontend: HTML, CSS, vanilla JavaScript
- Hosting: GitHub Pages (primary); Cloudflare Pages / Netlify fallback

## Deploy

The public repo is the GitHub Pages deploy target: copy the public static files from the source `career-seo-hub` repo (`index.html`, `styles.css`, `app.js`, `og-image.png`, `robots.txt`, `sitemap.xml`, `404.html`) into the repo root, leave the CV PDF in place, do not copy Cloudflare-only `_headers` or any private/tracker/audit files, then commit and push to `main` with Settings → Pages → Deploy from a branch (`main`, `/ (root)`).

Full Google Search Console and analytics setup steps are in the source repo's `README.md`.

## Contact

- GitHub: https://github.com/m-faizan-tariq
- LinkedIn: https://www.linkedin.com/in/muhammad-faizan-tariq/
- Email: faizantariq44444@gmail.com
- Location: England, UK (Willing to Relocate)