# Dynamic Toggle Navigation

An interactive, responsive navigation menu built with **HTML5**, **CSS3**, and **vanilla JavaScript**. Designed to demonstrate smooth open/close toggle animations, mobile hamburger drawer transitions, dropdown menus, scroll-spy active links, and accessible keyboard navigation.

## Features

- **Animated Hamburger Toggle**: Three-bar icon smoothly morphs into a close (`×`) button using CSS `transform` and `opacity` driven by `aria-expanded`.
- **Responsive Mobile Drawer**: Slide-over navigation drawer with staggered link transitions, dimmed backdrop overlay, outside-click dismissal, and background scroll lock.
- **Desktop Dropdown & Mobile Accordion**: Interactive submenu toggles that close automatically on outside click or when pressing `Escape`.
- **Hover & Active Link States**: Smooth directional underline reveal on hover plus `IntersectionObserver` scroll-spy to highlight the active section.
- **Light / Dark Theme Switch**: Persists preference in `localStorage`.
- **Accessibility First**: Semantic HTML landmarks, skip-to-content link, visible focus rings, focus restoration on close, and `prefers-reduced-motion` support.

## Folder Structure

```text
dynamic-toggle-navigation/
├── index.html   # Semantic HTML5 markup & ARIA attributes
├── style.css    # Responsive layout, CSS variables & smooth transitions
├── script.js    # Event listeners, DOM manipulation & scroll-spy logic
└── README.md    # Project documentation
```

## How to Run Locally

1. Clone or download this folder.
2. Open `index.html` directly in any modern web browser (no build tools or packages required).
3. Resize the browser window below `768px` (or open DevTools device view) to test the mobile hamburger drawer.

## Skills Learned

- **Event Listeners** (`click`, `scroll`, `keydown`, `resize`, `submit`)
- **CSS Transitions** (`cubic-bezier` easing on GPU-friendly `transform` and `opacity`)
- **Responsive Navigation** (CSS media queries, sticky frosted header, mobile drawer)
- **DOM Manipulation** (`classList`, `setAttribute`, dynamic tab switching, `localStorage`)

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g., `dynamic-toggle-navigation`).
2. Upload the four files in this folder (`index.html`, `style.css`, `script.js`, `README.md`) to the repository root.
3. Open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
4. Copy your live GitHub Pages URL into your project submission form.
