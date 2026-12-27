# MD. Seum Sarker — Portfolio Website

A responsive, single-page professional portfolio built with **HTML, CSS and vanilla JavaScript**. No backend, database, build step or framework is required.

## Project structure

```text
seum-sarker-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── documents/
│   │   └── Seum_Sarker_CV.pdf
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
└── README.md
```

## Before publishing

1. **Add the real profile photo.** The hero currently contains a designed initials placeholder. To use a photo, replace the `.portrait-placeholder` element in `index.html` with:
   ```html
   <img class="profile-photo" src="assets/images/profile.jpg" alt="MD. Seum Sarker">
   ```
   Then add this CSS:
   ```css
   .profile-photo {
     display: block;
     width: 100%;
     height: 430px;
     object-fit: cover;
     object-position: center 25%;
   }
   ```
2. **Add the PDF CV** at `assets/documents/Seum_Sarker_CV.pdf`. The download button points to this exact filename.
3. **Add the LinkedIn URL** once it is confirmed. The CV supplied a LinkedIn label but no actual profile URL, so no guessed link has been added.
4. Confirm that the candidate consents to publishing the email, WhatsApp number and referee's contact details.
5. Review all dates, names and qualification titles against original certificates and employment records before making the website public.

## Run locally

Open `index.html` in a browser. For a local development server, use the VS Code Live Server extension. No installation or build command is needed.

## Deploy with GitHub + Vercel

1. Create a GitHub repository, for example `seum-sarker-portfolio`.
2. Upload or push the contents of this folder to the repository root (so `index.html` is at the root).
3. In Vercel, choose **Add New → Project**, import the GitHub repository.
4. Choose **Other** as the framework preset.
5. Leave Build Command and Install Command empty. Set Output Directory to `.` if Vercel requests it.
6. Deploy. Future pushes to the connected branch trigger automatic deployments.

## Notes

- This is a static website; no backend is needed.
- Google Fonts are loaded from Google Fonts. If external font loading is unavailable, fallback fonts are used.
- The CV PDF is not included because it was not supplied as a file.
- The page is responsive and includes a mobile navigation menu, semantic sections, accessible skip link, reduced-motion support and basic search/social metadata.
