# Bousy Abouelalamin — Portfolio, HR-focused update (December 2026)

Static GitHub Pages-ready portfolio with six project case studies, a dedicated HR excellence chapter, a learning archive and linked CV.

## Portfolio case studies
- HR Excellence & Transformation — real professional experience; generalized, non-confidential description
- HR Task Automation — Microsoft Lists + Power Automate + Power BI; development and controlled testing, not an organization-wide launch
- TalentSphere AI — personal Django HR platform, **in development**
- Beans Café — Flask/SQLite and Django learning builds
- AI Job Hunt Pipeline — Make + Google Sheets workflow with human review
- Shopping Cart API QA — Postman and Swagger learning/testing

## Preview
Open `index.html` locally in Chrome or use VS Code Live Server. Files are static HTML, CSS and JavaScript.

## GitHub Pages
Create a repo (e.g., `bousy-portfolio`), upload all contents of this folder, and choose Settings → Pages → Deploy from branch `main` and `/(root)`.

## Before publishing
- Add only verified public repo and demo URLs. Never invent links.
- Do not publish non-public employer workflows, data, employee information, internal screenshots, contact lists or personal records.
- The Microsoft pipeline is a staged prototype and must not be presented as a production rollout.
- TalentSphere AI is independent and unfinished.
- Review any private contact information contained in the attached CV PDF before publication.
- Confirm permission to publish any specific government work artifacts.

## Date corrections (verified by portfolio owner)
- Ajman Municipality, HR Excellence Specialist: December 2025 - Present.
- The Excellencors, HR manager/consultant: 2014 - November 2025 (manager 2014-2022; consultant 2022-November 2025).
- CV is a plain single-column ATS-friendly version; tailor it to each vacancy.

## Public-contact privacy
The included CV is a web-public variant that deliberately omits the applicant’s telephone number. The original full-contact ATS CV remains separate and should be used privately for applications.


## Nursery Finder addition (December 2026)
The site includes an independent **Nursery Finder** case-study tile, based on a repository visible in the owner's GitHub account. The link is `https://github.com/Bousyhalim/Nursery-Finder`. The repository is visible as public in the owner-provided screenshot, which also describes location/curriculum/price/review comparisons, smart filters and multilingual support. Those features have not been audited against the source files. No specific framework has been claimed. Review source and add precise technologies before presenting detailed implementation claims. The illustrated interface is conceptual, not an application screenshot.


## Privacy note
This ZIP contains a public CV copy without a personal telephone number. Keep any `.env`, API keys, private databases, internal organizational information, and personal data OUT of the public repository.


## Nursery Finder — source-verified case study (6 December 2026)
Reviewed the owner-provided `Nursery Finder.rar` source archive, excluding `.env`, virtual environments, SQLite database and Git metadata from all portfolio files. Verified: Flask + Flask-SQLAlchemy + SQLite, Python/JavaScript/templates, account signup/login/profile routes, nursery listing and detail routes, search/curriculum filter and rating/name/price ordering, English/Arabic/German UI labels, fixed-rates currency selection, and nursery/user/review models.

**Implementation limitations:** password reset has no email-sending logic; the `api` blueprint contains GET endpoints but is not registered in `app.py`. The Flask code uses a hard-coded development session key and `debug=True`, which must be secured before deployment. Existing public `Nursery-Finder` repository shows `.env`, which should be audited without sharing its content, with affected credentials rotated if present. Do not confuse GitHub Pages static portfolio hosting with live Flask application hosting.

Repository: https://github.com/Bousyhalim/Nursery-Finder
