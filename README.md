# Bhuvana R: accessible portfolio

## Run
Open index.html, or run `python -m http.server` and visit http://localhost:8000

## Task checklist
- Semantic tags: header, nav, main, section, article, aside, footer
- ARIA: labelled landmarks, aria-current, aria-labelledby, aria-describedby, aria-invalid, role="status"
- SEO: unique title and description per page, Open Graph tags, robots.txt
- Contact form: visible labels, keyboard navigable, error messages, focus moves to first error
- Extras: skip link, visible focus, responsive layout, dark mode

## Test
1. Deploy (GitHub Pages or Netlify), then add the canonical link noted in each page's head.
2. Chrome DevTools > Lighthouse > Accessibility and SEO. Test all four pages and save screenshots.
3. Use Tab / Shift+Tab / Enter through every page; try a screen reader such as NVDA.

The contact form is a demo: it validates in the browser and sends nothing.


## Responsive and theme features
- Grid: skills, featured work, project cards, About split (repeat + minmax)
- Flexbox: header, navigation, hero, buttons, tags, footer
- Mobile-first breakpoints: 481px, 768px, 1024px, 1441px
- Light/dark toggle saved in localStorage; follows the system until you choose
