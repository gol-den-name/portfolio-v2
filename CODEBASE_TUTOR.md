# Codebase Tutor & Sanitized Content Index

A factual, sanitized map of this static portfolio repository for onboarding, maintenance, and resume/JD tailoring.

> **Sanitization Notice:** Personal contact details (email, phone, home/PG address), government/ID numbers, API tokens/project IDs, local OS paths, and raw certificate/PDF contents are omitted or replaced with `[REDACTED]` / placeholders.

---

## 1. Repository Map & Architecture

### File & Folder Structure
```text
.
├── index.html                  # Single-page portfolio markup, Bootstrap 5 layout, inline JS, modals, Voiceflow loader
├── style.css                   # Custom theme variables, dark/light overrides, card hover physics, section backgrounds
├── .gitignore                  # Ignores CODEBASE_TUTOR.md, OS/editor clutter, .env/keys, and temp/draft files
├── photo_pic.png               # Circular profile avatar referenced by #about
├── Cert/                       # 15 certificate PDFs (PrepInsta Prime & project certificates)
│   └── certificate_*_[REDACTED_ID].pdf
├── images/
│   ├── certs/                  # 16 PNG previews rendered in #certificates (TCS NQT + 15 technical certificates)
│   └── transitive bg/          # 14 dark/light JPEG section backgrounds (*-dark.jpeg, *-light.jpeg)
└── CODEBASE_TUTOR.md           # This codebase guide and sanitized content index (ignored via .gitignore)
```

### GitHub Pages & Repo Config
- **Hosting Model:** Zero-build static HTML/CSS/JS site designed for GitHub Pages (`main` branch, root `/`).
- **Relative Assets:** `index.html` and `style.css` use relative paths (`style.css`, `photo_pic.png`, `images/certs/...`, `images/transitive bg/...`) so assets resolve under a repository subpath.
- **Missing / Unverified Repo Config:**
  - `[TODO]` `CNAME` (no custom domain file in root).
  - `[TODO]` `.github/workflows/` (no GitHub Actions CI/CD workflows configured).
  - `[TODO]` `README.md`, `LICENSE` (not present in root; `.gitignore` added).
  - `[TODO]` `resume.pdf` (referenced by `#jumpModal`, not yet added to repository root).

---

## 2. How Each Section & Script Works

### Styling & Theme System (`style.css` + Inline Theme Script)
- **Dark/Light Mode:** `<body>` initializes with `class="dark-mode"` and `data-bs-theme="dark"`. An inline script binds `#themeToggle` to switch between `dark-mode` and light overrides (`body:not(.dark-mode)`), persisting the choice in `localStorage` under the `"theme"` key.
- **Visual Tokens:** `:root` defines slate/sky-blue CSS custom properties (`--bg-dark-base`, `--bg-dark-alt`, `--bg-dark-card`, `--color-accent-neon`, `--border-color-dark`, `--transition-speed`).
- **Section Backgrounds:** `#home`, `#about`, `#academics`, `#projects`, `#skills`, `#certificates`, and `#contact` layer linear gradients over dark/light images from `images/transitive bg/`.
- **Card Physics:** `.dynamic-card` and `.cert-card` apply translate/shadow/border transitions on hover, with subtle image zoom inside `.image-box`.

### Hero, Typed Text & Interest Counter (`#home`)
- **Typed.js:** Reads comma-separated roles from `.typed[data-typed-items]` and animates typing at `typeSpeed: 60`, `backSpeed: 30`, `loop: true`.
- **Interest Counter (`#interest-btn`):** Fetches/increments a public CounterAPI endpoint (`https://api.counterapi.dev/v1/<namespace>/<counter>`), disables the button after click, smooth-scrolls to `#contact`, and temporarily highlights `#linkedin-contact-btn`.
- **Page Views Badge:** Embeds a GitHub profile/repo views counter image targeting `gol-den-name/portfolio`.

### Certificates Filter & Preview Modal (`#certificates` + `#certModal`)
- **Category Filter (`#cert-filters`):** Four Bootstrap buttons (`All`, `Backend & Data`, `Frontend & UI`, `Assessments`) toggle `.active` on the selected button and `d-none` on `.col` items inside `#certificates .row` based on `data-category`.
  - *Note:* In `index.html`, the trailing C and C++ certificate `.col` blocks do not currently carry a `data-category` attribute (`[TODO]` assign `data-category` if they should appear under a filtered tab).
- **Preview Modal (`#certModal`):** Uses event delegation on `#certificates` listening for `.card a` clicks. Prevents default navigation when `window.bootstrap` is loaded, extracts title (`h6`), issuer/date (`p`), image (`img`), and link (`a`), and populates `#certModal` with **Prev/Next** cycling across visible cards (`.col:not(.d-none) .card`). Links fall back to normal `target="_blank" rel="noopener noreferrer"` opening if JS fails.

### Quick Jump Modal (`#jumpModal`)
- **Keyboard Trigger:** Pressing `Ctrl+K` or `Cmd+K` toggles `#jumpModal` (`z-index: 1040` so it remains below floating chat launchers).
- **Actions:** Provides quick links to `#certificates`, `#projects`, `resume.pdf` (`[TODO]` add file), and `#copyEmailBtn` (copies `data-email` placeholder `[REDACTED_EMAIL]` and reveals inline `"Copied"` text for 1.5s).

### Voiceflow AI Chatbot Integration
- **Loader:** An inline script at the bottom of `<body>` asynchronously injects `https://cdn.voiceflow.com/widget-next/bundle.mjs` and calls `window.voiceflow.chat.load(...)`.
- **Credentials / Config:** Uses `verify: { projectID: '[REDACTED_VOICEFLOW_PROJECT_ID]' }`, runtime `https://general-runtime.voiceflow.com`, and voice API `https://runtime-api.voiceflow.com`.

---

## 3. Content Provider Index (Sanitized)

### Candidate Profile Summary (for Resume / JD Tailoring)
- **Name:** Rochan H. Patwardhan
- **Target Roles:** Backend Engineering Intern / Entry-Level Developer (Backend Services, Cloud Scaling, Automated Data Engines, Full-Stack Python/Web)
- **Location:**  MH, India *(street/local landmark details `[REDACTED]`)*
- **Contact Placeholders:**
  - Email: `[REDACTED_EMAIL]`
  - Phone: `[REDACTED_PHONE]`
  - Address: `[REDACTED_ADDRESS]`
  - LinkedIn: `https://www.linkedin.com/in/rhp99/`
  - GitHub: `https://github.com/gol-den-name`

### Education (`#academics`)
| Period | Degree / Certificate | Score / Aggregate | Institution & University |
| :--- | :--- | :--- | :--- |
| 2021 – 2023 | Masters in Computer Application (MCA) | 75.11% (CGPA 8.05) | D.Y Patil Institute of Management and Computer Applications, Pune (Savitribai Phule Pune University) |
| 2018 – 2021 | BBA in Computer Application (Formerly BCA) | 77.25% | D.Y Patil College of Arts Commerce and Science, Pune (Savitribai Phule Pune University) |
| 2018 | Higher Secondary Certificate (HSC) | 54.46% | Indrayani Mahavidyalaya, Pune (Maharashtra State Board) |
| 2016 | Secondary School Certificate (SSC) | 66.60% | Jain English School, Pune (Maharashtra State Board) |

### Technical Skills Matrix (`#skills`)
- **Backend Infrastructure:** Python Core (OOPs, data types), Django, Node.js Core, Express.js, Java Standard SDK, C, C++.
- **Databases & Analytics:** SQL (complex subqueries, indexing, inner/outer joins), SQLite, MongoDB, MariaDB, Firebase Realtime / JSON handling, Power BI.
- **Frontend Capabilities:** Semantic HTML5, CSS3 (Flexbox & Grid), Bootstrap 5, ES6 JavaScript (DOM manipulation), jQuery.

### Project Summaries (`#projects`)
1. **Little Lemon Restaurant Web App**
   - *Summary:* Dynamic restaurant web platform with custom view templates, URL routing, database models, and server-side asset rendering.
   - *Stack:* Python, Django, SQLite, HTML5, CSS3.
   - *Repo:* `https://github.com/gol-den-name/little-lemon-project-django`
2. **Online Book Shopping Web-System**
   - *Summary:* E-commerce web application supporting book catalogs, user sessions, and document storage workflows.
   - *Stack:* Python, Django, MongoDB, ES6 JS.
   - *Repo:* `https://github.com/gol-den-name/bookstore-python`
3. **Online E-Selling Platform**
   - *Summary:* Merchant-focused storefront application enabling standard digital catalog and shopping workflows.
   - *Stack:* JavaScript, HTML, PHP, MariaDB.
   - *Repo:* `https://github.com/gol-den-name/online-shopping-system-web`
4. **Doctor's OPD Client & Host Infrastructure**
   - *Summary:* Android application split into physician interfaces and patient scheduling panels tracking live clinic queues.
   - *Stack:* Java Core, Android SDK, Firebase Realtime.
   - *Repo:* `https://github.com/gol-den-name/doctors-appointment`
5. **Spotify Music Dashboard Clone**
   - *Summary:* Lightweight frontend audio player handling track queues, array parsing, shuffle routines, and responsive layouts.
   - *Stack:* Vanilla JS, CSS Grid, HTML5.
   - *Repo:* `https://github.com/gol-den-name/pet-spotify-project`
6. **Optimized Static Web Portfolio**
   - *Summary:* Zero-framework static portfolio built with semantic HTML5, CSS custom properties, Bootstrap 5, and vanilla JS for GitHub Pages.
   - *Stack:* HTML5, CSS Variables, Bootstrap 5, JS.

### Credentials Index (12 Primary Credentials: TCS NQT + 11 Dated Certificates)
*All raw scorecard identifiers, candidate IDs, and embedded PDF personal fields are excluded.*

| # | Title | Issuer | Date | Filter Category | Image Asset (`images/certs/`) | PDF Asset (`Cert/`) |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | TCS National Qualifier Test (NQT) | Tata Consultancy Services | Aug 2026 | `assessments` | `images/certs/tcs_nqt_cet.png` | `[TODO]` |
| 2 | Advanced Python Engine Routing | PrepInsta Prime | Sept 2024 | `backend` | `images/certs/Python.png` | `Cert/certificate_Python Course_[REDACTED_ID].pdf` |
| 3 | Relational Database Infrastructure (SQL) | PrepInsta Prime | Jan 2025 | `backend` | `images/certs/SQL.png` | `Cert/certificate_SQL_[REDACTED_ID].pdf` |
| 4 | JavaScript Algorithms & ES6 Syntaxes | freeCodeCamp Verification | June 2025 | `frontend` | `images/certs/javascript.png` | `Cert/certificate_Java Script Es6_[REDACTED_ID].pdf` *(unverified if PrepInsta vs freeCodeCamp `[TODO]`)* |
| 5 | NodeJS Backend Runtime Operations | PrepInsta Prime | Jan 2025 | `backend` | `images/certs/nodeJs.png` | `[TODO]` |
| 6 | Semantic Markup Engine (HTML5) | PrepInsta Prime | Mar 2025 | `frontend` | `images/certs/HTML.png` | `Cert/certificate_HTML_[REDACTED_ID].pdf` |
| 7 | Advanced Styling Architectures (CSS3) | PrepInsta Prime | Mar 2025 | `frontend` | `images/certs/CSS.png` | `Cert/certificate_CSS_[REDACTED_ID].pdf` |
| 8 | Dynamic UI Formatting (CSS Flexbox) | PrepInsta Prime | Apr 2025 | `frontend` | `images/certs/Flexbox.png` | `Cert/certificate_Flexbox_[REDACTED_ID].pdf` |
| 9 | Fluid Grid Scaffolding (Bootstrap 5) | PrepInsta Prime | Apr 2025 | `frontend` | `images/certs/bootstrap.png` | `Cert/certificate_Bootstrap_[REDACTED_ID].pdf` |
| 10 | DOM Animation Scripts (jQuery Framework) | PrepInsta Prime | June 2025 | `frontend` | `images/certs/jQuery.png` | `Cert/certificate_jQuery_[REDACTED_ID].pdf` |
| 11 | Business Intelligence Systems & Power BI | PrepInsta Prime | Nov 2024 | `backend` | `images/certs/Power BI.png` | `Cert/certificate_Power BI & Business Intelligence_[REDACTED_ID].pdf` |
| 12 | Foundational Algorithmic Coding in Python | PrepInsta Prime | Apr 2025 | `backend` | `images/certs/basic coding in python.png` | `Cert/certificate_Basic Coding in Python_[REDACTED_ID].pdf` |

#### Additional Undated Credentials Present in Repository
These cards/assets also exist in `index.html`, `images/certs/`, and `Cert/`:
- **NoSQL Document Databases (MongoDB)** — PrepInsta Prime (`[TODO]` date) · `backend` · `images/certs/MongoDB.png` · `Cert/certificate_Mongo DB_[REDACTED_ID].pdf`
- **Backend Web Framework (Express.js)** — PrepInsta Prime (`[TODO]` date) · `backend` · `images/certs/espressJs.png` · `Cert/certificate_ExpressJs_[REDACTED_ID].pdf`
- **Structured Systems Programming (C)** — PrepInsta Prime (`[TODO]` date) · `[TODO]` category · `images/certs/cProgramming.png` · `Cert/certificate_C Programming_[REDACTED_ID].pdf`
- **Object-Oriented Programming (C++)** — PrepInsta Prime (`[TODO]` date) · `[TODO]` category · `images/certs/CPP.png` · `Cert/certificate_CPP_[REDACTED_ID].pdf`
- **Spotify Clone Project Certificate PDF** — `Cert/certificate_Spotify Clone Project_[REDACTED_ID].pdf` *(present in `Cert/`, not linked as a card in `#certificates` `[TODO]`)*

---

## 4. Security Audit & Fixes

| Severity | File / Area | Root Cause | Fix Applied / Action Needed | Verification |
| :--- | :--- | :--- | :--- | :--- |
| **High** | `.gitignore` (Repo Root) | Missing `.gitignore` risked committing `CODEBASE_TUTOR.md`, `.env`, OS junk, or draft HTML files. | Created `.gitignore` ignoring `CODEBASE_TUTOR.md`, `.env*`, `*.pem`, `*.key`, OS/editor files, and `3.html`; confirmed `CODEBASE_TUTOR.md` is untracked (`git check-ignore -v`). | Verified via `git ls-files` and `git check-ignore -v`. |
| **High** | `images/certs/tcs_nqt_cet.png` | Public scorecard image exposes registration number, scores, and verification QR code (also in commit `8b0a0f1`). | `[TODO]` Manual image blur/redaction + optional `git filter-repo` history purge if public redaction is desired. | Visual inspection confirmed exposure in image asset. |
| **Medium** | `index.html` (`#certModal`, `#jumpModal`) | Duplicate `#certModal` and `#jumpModal` markup/scripts caused duplicate DOM IDs and double `Ctrl/Cmd+K` listeners. | Removed the duplicate second copy of `#certModal` and `#jumpModal` in `index.html`. | Verified single `#certModal` and `#jumpModal` block remains. |
| **Medium** | `index.html` (`target="_blank"` links) | 18 external/asset links had `target="_blank"` without `rel="noopener noreferrer"` (2 had `rel="noopener"` only). | Added `rel="noopener noreferrer"` to all 20 `target="_blank"` anchors across projects, certificates, contact, and modals. | Verified via `Select-String` across `index.html`. |
| **Medium** | `index.html` (CDN `<link>` / `<script>`) | Bootstrap 5.3.3 CSS/JS, FontAwesome 6.4.0 CSS, and Typed.js 2.0.12 lacked SRI `integrity` and `crossorigin="anonymous"`. | Computed SHA-384 hashes directly from pinned CDN assets and added `integrity` + `crossorigin="anonymous"`. Voiceflow `bundle.mjs` left unpinned per Voiceflow launcher requirement; restrict allowed origins in Voiceflow dashboard. | Verified SHA-384 digests match live CDN files. |
| **Medium** | `Cert/certificate_*_[REDACTED_ID].pdf` & `images/certs/*.png` | PDFs in `Cert/` are tracked in Git (`c966f74`) despite being unlinked, and filenames/footers contain certificate IDs/UIDs. | Redacted IDs in `CODEBASE_TUTOR.md`; `[TODO]` decide whether to untrack/purge `Cert/` from Git history (`git filter-repo`). | Verified `Cert/` is not referenced in `index.html`. |
| **Low** | `index.html` (`#interest-btn` handler) | `interestBtn.innerHTML` interpolated `data.count` from external `api.counterapi.dev` JSON. | Replaced `innerHTML` with `Number(data.count)` validation and `.textContent` updates on existing child `<span>` elements. | Verified zero `innerHTML` sinks remain in `index.html`. |
| **Low** | `index.html` (`#jumpModal`) | Contained a broken `resume.pdf` link (404) and placeholder `contact@example.com` button. | Replaced both with a clean `#contact` link and removed the unused clipboard handler. | Verified no broken links or placeholders remain in `#jumpModal`. |
| **Low** | `index.html` (`komarev.com` badge) | Third-party view pixel exposes visitor IP/referrer. | Kept minimal non-breaking static UI. | Verified via file listing. |

### Sanitization Confirmation
- Checked `CODEBASE_TUTOR.md` for PII, personal emails, phone numbers, street addresses, local OS paths/usernames, API tokens, and unredacted certificate IDs: **none present**.
