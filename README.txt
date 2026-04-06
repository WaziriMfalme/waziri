README.txt
Ubuntu Project – Assignment 3
CSCI1170 W26 – Wehbe and Yang
Author: Waziri Hassan Segawaa
=====================================


PROJECT STRUCTURE
-----------------
index.html    – Home page: hero/splash, stats strip (flexbox), deforestation facts,
                hover image, theme switcher, link to projects.
about.html    – About page: hero, styled images x3, biography, challenges/solutions,
                Get Involved contact FORM with textarea.
projects.html – Projects page: hero, initiatives, PHOTO GALLERY (CSS grid), TABLE,
                local video, embedded YouTube iframe.
style.css     – All styling: variables, themes, responsive breakpoints, selectors.
script.js     – All interactivity: theme switcher, age prompt, hover image,
                form validation, active nav highlight.
README.txt    – This file.

ASSET FILES (place in same folder as HTML files)
-------------------------------------------------
ubuntu.jpg       – Green hills and village in Uganda (home page hero + about)
ubuntu-2.WEBP    – Aerial forest canopy (gallery, projects hero, index link image)
ubuntu-3.JPG     – Dense forest canopy from above (about page hero + gallery)
ubuntu-4.AVIF    – Tree seedlings / agroforestry image (home hover image + gallery)
videos.mp4       – Local video of Ugandan nature (projects page)


=====================================
PART 1 & 2 – CSS SELECTORS (location in style.css)
=====================================

1. UNIVERSAL SELECTOR  (line ~22)
   Selector: *
   Usage:    Resets box-sizing, margin, and padding on every element.
   Location: style.css, "1. UNIVERSAL SELECTOR" section

2. MULTIPLE SELECTOR  (line ~130)
   Selector: h1, h2, h3, h4
   Usage:    Applies shared font-family, font-weight, and color to all heading levels.
   Location: style.css, "2. MULTIPLE SELECTOR" section

3. CHILD SELECTOR  (line ~215)
   Selector: header > nav
   Usage:    Targets only the <nav> that is a DIRECT child of <header>, adding a
             top border and padding. Does not affect any other nav elements.
   Location: style.css, "3. CHILD SELECTOR" section

4. SIBLING SELECTOR (general ~)  (line ~222)
   Selector: main h2 ~ p
   Usage:    Adds top margin to ANY <p> that follows an <h2> inside <main>.
             The tilde (~) matches non-adjacent siblings as well as adjacent ones.
   Location: style.css, "4. SIBLING SELECTOR" section

5. ADJACENT SIBLING SELECTOR (+)  (line ~228)
   Selector: p + p
   Usage:    Adds top margin between two consecutive <p> elements.
             Also used as: .form-group + .form-group to space consecutive form fields.
   Location: style.css, "5. ADJACENT SIBLING SELECTOR" section

6. ATTRIBUTE SELECTOR  (line ~235)
   Selector: a[target="_blank"]  and  input[type="text"]  and  input[type="email"]
   Usage:    Styles external links (bold), and text/email inputs with consistent padding,
             border, and focus ring. Also used in pseudo-element for ::after arrow icon.
   Location: style.css, "6. ATTRIBUTE SELECTOR" section

7. PSEUDO-ELEMENT SELECTOR  (line ~245)
   Selectors used:
     .section-title::before   – Inserts a 🌱 emoji before each section heading.
     .intro-text::first-line  – Makes the first line of intro paragraphs bold and green.
     input::placeholder        – Styles placeholder text in all input fields.
     textarea::placeholder     – Styles placeholder text in the textarea.
     a[target="_blank"]::after – Appends a small ↗ arrow after each external link.
     header::before            – Adds a decorative diagonal stripe overlay on the header.
   Location: style.css, "7. PSEUDO-ELEMENT SELECTORS" section


=====================================
PART 1 – CSS ELEMENTS
=====================================

THREE WEB PAGES:
  index.html, about.html, projects.html
  All share style.css and script.js.

NAVIGATION STRUCTURE:
  <nav> inside <header> on every page.
  Links: Home | About | Projects
  Active page highlighted with .active class (set by JS + CSS).

THREE STYLED IMAGES (border, padding, margin):
  All images using class="styled-img" receive:
    border:  3px solid var(--accent) — green border
    padding: 5px — space between image and border
    margin:  1.25rem auto — centred with top/bottom spacing
  Images styled: ubuntu.jpg (about.html), ubuntu-2.WEBP (about.html),
                 ubuntu-4.AVIF (about.html)

STYLED URLS:
  a { color: var(--link); text-decoration: underline; transition: ... }
  a:visited { color: var(--link-visited); }
  a[target="_blank"] { font-weight: bold; }   ← external links
  a[target="_blank"]::after { content: " ↗"; }  ← external link icon

STYLED LISTS:
  ul { list-style-type: disc; margin + padding set }
  ul ul { list-style-type: circle }
  ol { list-style-type: decimal }
  Location: style.css, "LISTS" section

TABLE:
  projects.html — "Forest Economy — Expected Benefits" table
  Styled with: thead background, alternating row colours (nth-child),
               hover highlight, overflow wrapper, border-collapse.
  Location: style.css, "TABLE" section


=====================================
PART 2 – ADDITIONAL CSS
=====================================

FORM (with TEXTAREA):
  Location: about.html — "Get Involved" section
  Fields: Full Name (text), Email (email), Area of Interest (select),
          Your Message (textarea), Submit button.
  Styled: .contact-form, .form-group, label, input, textarea, select,
          .form-submit, .form-message
  Validation: script.js initFormValidation() function.

FLEXBOX:
  Used in multiple places:
    nav                – flex, wrap, justify-content: center (navigation bar)
    .stats-strip       – flex, wrap, justify-content: center (stats on index.html)
    .card-row          – flex, column on mobile → row on tablet+ (content cards)
    .theme-buttons     – flex, wrap, justify-content: center (theme switcher)
    .form-group        – flex, column (label above input)
  Location: style.css throughout; breakpoints in @media sections.

GRID:
  .photo-gallery – CSS Grid layout for the photo gallery on projects.html.
    Mobile:  1 column
    Tablet:  2 columns (min-width: 768px)
    Desktop: 3 columns (min-width: 1024px)
  Location: style.css, "PHOTO GALLERY — CSS GRID" section


=====================================
PART 3 – DESKTOP, MOBILE, TABLET
=====================================

BREAKPOINTS:
  Mobile (default, < 768px):
    font-size: 16px; single-column layout; full-width images;
    1-column photo gallery; stacked card-row.

  Tablet (≥ 768px):
    font-size: 17px; main max-width: 90%; 2-column photo gallery;
    side-by-side card-row; larger nav links; more padding.

  Desktop (≥ 1024px):
    font-size: 18px; main max-width: 960px; 3-column photo gallery;
    increased header/footer padding; generous section spacing.

  Dynamic resizing: All widths use max-width + padding; images use
  max-width: 100%; height: auto; so they scale fluidly.

REQUIRED ELEMENTS:
  Three webpages:   index.html, about.html, projects.html ✓
  Table:            projects.html — Forest Economy table ✓
  Text area:        about.html — contact form textarea ✓
  Photo gallery:    projects.html — CSS Grid gallery ✓
  Hero/Splash:      All three pages — full-width hero with overlay text ✓


=====================================
PART 4 – ACCESSIBILITY
=====================================

  - Skip navigation link on every page (<a href="#main-content" class="skip-link">)
  - All images have descriptive alt attributes
  - All form inputs have associated <label> elements with for/id pairing
  - required + aria-required="true" on mandatory form fields
  - aria-label on nav, buttons, video, gallery
  - aria-current="page" on active nav link
  - aria-live="polite" on dynamic content areas (#greenMessage, #hoverDesc, #formMessage)
  - role="alert" on form message output
  - Colour contrast: all themes use high-contrast text/background pairs
  - Focus outlines on all interactive elements (a:focus, button:focus, input:focus)
  - Keyboard accessible: image reveal, hover description, form submission
  - Video has controls attribute; iframe has descriptive title
  - Table uses <caption>, <thead>, <th scope="col"> for screen readers
  - <html lang="en"> declared on all pages


=====================================
PART 5 – JAVASCRIPT FUNCTIONS (script.js)
=====================================

setTheme(theme)
  Purpose: Apply a colour theme to the document.
  Input:   theme {string} – "light" | "dark" | "nature"
  Output:  Sets data-theme on <html> and saves to localStorage.
  Example: setTheme("dark");

initTheme()
  Purpose: On load, restore saved theme or detect OS preference.
  Input:   localStorage and window.matchMedia
  Output:  Calls setTheme() with appropriate value.
  Dependent: setTheme()

agePrompt() [inline in DOMContentLoaded]
  Purpose: Prompt user for age; display age-appropriate environmental message.
  Input:   prompt() dialog (age as string)
  Output:  Updates innerHTML of #greenMessage.
  Example: Shows donate link for 18+, nature education message for 8–17.

initHoverImage() [inline in DOMContentLoaded]
  Purpose: Show/hide #hoverDesc when user hovers or focuses on #treeImg.
  Input:   mouseover, mouseout, focus, blur events
  Output:  Toggles display of #hoverDesc paragraph.
  Dependent: #treeImg and #hoverDesc elements (index.html).

imageClickReveal [inline in DOMContentLoaded]
  Purpose: Toggle visibility of #imageDesc when #mainImage is clicked.
  Input:   click and keydown (Enter/Space) events on #mainImage
  Output:  Toggles display of #imageDesc and aria-expanded attribute.
  Dependent: #mainImage and #imageDesc elements (about.html).

initFormValidation() [inline in DOMContentLoaded]
  Purpose: Validate and provide feedback for the Get Involved form.
  Input:   Click on #submitBtn; reads name, email, message field values.
  Output:  Shows .success or .error message in #formMessage; clears fields on success.
  Example: Empty name → error; invalid email format → error; all valid → success + clear.
  Dependent: #submitBtn, #contact-name, #contact-email, #contact-message, #formMessage

setActivePage() [inline in DOMContentLoaded]
  Purpose: Mark the current page's nav link as active.
  Input:   window.location.pathname
  Output:  Adds .active class and aria-current="page" to matching nav <a>.


=====================================
REFERENCES & ASSETS
=====================================

Photos:
  ubuntu.jpg      – Personal/project photo of Uganda landscape
  ubuntu-2.WEBP   – Personal/project aerial forest photo
  ubuntu-3.JPG    – Personal/project forest canopy photo
  ubuntu-4.AVIF   – Personal/project tree seedling photo

Video:
  videos.mp4      – Personal/project video of Ugandan nature

External links referenced:
  https://www.goldstandard.org/   – Gold Standard carbon crediting body
  https://verra.org/              – Verra – Verified Carbon Standard
  https://www.youtube.com/embed/u6JSr-3rEFo – External forest economy video

Fonts:
  Rockwell, "Roboto Slab", Georgia, "Times New Roman", serif
  (All system/web-safe fonts, no external font loading required)

=====================================
ASSIGNMENT REUSE NOTE
=====================================
This assignment builds directly upon and significantly improves the
Assignment 2 submission. The following improvements were made:
  - Added all required CSS selectors (universal, multiple, child,
    sibling, adjacent sibling, attribute, pseudo-element)
  - Added a contact form with textarea (about.html)
  - Added CSS Grid photo gallery (projects.html)
  - Added flexbox layouts throughout (stats, cards, nav, form)
  - Added hero/splash images on all three pages
  - Improved responsive design (mobile/tablet/desktop breakpoints)
  - Improved accessibility (skip links, aria attributes, focus styles,
    table semantics, form labels)
  - Fixed nav links to consistently use projects.html
  - Improved table with proper thead/th scope/caption
  - Improved video with accessible controls and fallback text
  - Fixed iframe embed URL for YouTube
=====================================
