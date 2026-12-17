# Thiranex Web Development Internship — Task 1

## Project
A four-page personal portfolio built with semantic HTML5, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About and education
- `projects.html` — Selected projects
- `contact.html` — Accessible contact form demo

## Run locally
1. Extract the ZIP file.
2. Open the `thiranex_task1_portfolio` folder.
3. Open `index.html` in a modern browser.

For a local development server, you can use the VS Code Live Server extension.

## Accessibility features implemented
- `lang="en"` and responsive viewport metadata.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- One descriptive `h1` per page and a logical heading hierarchy.
- Skip-to-main-content link.
- Navigation labels, current-page indication and accessible mobile menu state.
- Visible keyboard focus styles.
- Contact form labels, required-field cues, inline validation, `aria-invalid`, and live status feedback.
- Reduced-motion preference support.
- Decorative visual elements hidden from assistive technology.

## SEO features implemented
- Unique page titles and meta descriptions.
- Descriptive link text.
- Responsive viewport and theme metadata.
- Open Graph metadata on the home page.

## Important form note
The contact form is a front-end demonstration. It validates input in the browser but does not transmit or store messages. A backend or form service would be required for real message delivery.

## Before submission
- Replace or confirm all personal details.
- Add your preferred professional email address or social profile only if you want them public.
- Test all four pages at desktop and mobile widths.
- Run Lighthouse in Chrome DevTools for Accessibility and SEO.
- Fix any audit issues and capture screenshots of the final result.
- Do not claim a Lighthouse score until you have run the audit on the submitted build.


## Task 2 — Advanced CSS3 & Responsive Architecture

The portfolio now includes:
- CSS Grid and Flexbox layouts across the page sections.
- Responsive breakpoints for tablet and mobile layouts.
- A shared CSS custom-property theme system.
- Dark/light theme switching with the selected theme saved in `localStorage`.
- Accessible theme and mobile-navigation controls.
- Hover, focus, and transition effects with reduced-motion support.
- Existing contact form validation retained (the form is a front-end demonstration and does not send messages).

### Run locally
Open the project folder in Visual Studio Code. Open `index.html` in a browser, or use the VS Code Live Server extension and select **Open with Live Server**. Keep the `css` and `js` folders in the same locations as shown in the project structure.
