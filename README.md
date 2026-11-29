# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

Beyond the brief, I also added:

- Closing the share panel by clicking outside it or pressing Escape
- Keyboard support, with visible focus outlines on the share button and links
- Screen reader support through `aria-expanded` on the share button
- Working share links that open Facebook, Twitter and Pinterest with the article's title and URL
- Reduced motion for users who have it turned on in their system settings

### Screenshot

<<<<<<< HEAD
![Screenshot of the article preview component](./screenshot.jpg)
=======
[Screenshot of the article preview component](./screenshot.png)
>>>>>>> 4adf5781a57a650bda9c17e72d1003025f9e0044

### Links

- Solution URL: https://github.com/Agbenyefia600/article-preview-component.git
- Live Site URL: https://agbenyefia600.github.io/article-preview-component/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework
- [Styled Components](https://styled-components.com/) - For styles

### What I learned

**1. Recoloring an SVG icon with `currentColor`**

Instead of using the share icon as an `<img>`, I put the SVG directly in the HTML and set its fill to `currentColor`. The icon then takes its color from the button's `color` property, so one CSS rule handles the active state:

​```html
<path fill="currentColor" d="..."/>
​```

​```css
.share-btn.is-active {
  background-color: var(--desaturated-dark-blue);
  color: var(--white); /* the icon turns white too */
}
​```

**2. One element, two layouts**

The share panel is a single element that looks completely different by screen size. On mobile, `position: absolute; inset: 0` stretches it over the author footer. On desktop, a media query turns it into a tooltip above the button:

​```css
@media (min-width: 768px) {
  .share {
    inset: auto;
    bottom: calc(100% + 18px);
    width: 248px;
  }
}
​```

The JavaScript stays the same at every size; it only toggles a class.

**3. Drawing a tooltip arrow with borders**

The triangle under the tooltip is a pseudo-element with no width or height. Two transparent side borders and one colored top border meet to form a triangle:

​```css
.share::after {
  content: "";
  position: absolute;
  bottom: -11px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 12px solid transparent;
  border-right: 12px solid transparent;
  border-top: 12px solid var(--very-dark-grayish-blue);
}
​```

**4. Hiding elements so they can still animate**

`display: none` can't be transitioned, so the panel uses `opacity` and `visibility` together. `visibility: hidden` also keeps the hidden links out of the keyboard tab order:

​```css
.share { opacity: 0; visibility: hidden; transition: opacity 0.25s, visibility 0.25s; }
.share.is-open { opacity: 1; visibility: visible; }
​```

**5. `overflow: hidden` vs. a tooltip**

On mobile the card uses `overflow: hidden` to clip the image to the rounded corners. On desktop, that same rule would cut off the tooltip, since it sits outside the card. The fix was to set `overflow: visible` on the card at the desktop breakpoint and move the clipping onto the image wrapper only.

**6. Closing a popup the expected way**

Users expect a popup to close when they click outside it or press Escape. I used `event.stopPropagation()` so clicks on the button and panel don't reach the document-level "click outside" listener. I also kept `aria-expanded` in sync so screen readers announce whether the panel is open.

### AI Collaboration

**Tools used:** Claude (Anthropic)

**How I used it:**
- **Generating the initial build:** I gave Claude the design screenshots (desktop and mobile, default and active states) and the SVG icon files, and asked it to build the component as separate HTML, CSS and JavaScript files that adapt to all screen sizes.
- **Structure and accessibility:** Claude produced semantic HTML (`article`, `footer`, `button`) with ARIA attributes (`aria-expanded`, `aria-controls`, `aria-hidden`) for the share toggle.
- **Responsive layout:** It used a mobile-first approach with one breakpoint at 768px. On mobile, the share panel replaces the author footer. On desktop, it becomes a tooltip with a CSS-triangle arrow.
- **JavaScript behavior:** It wrote the toggle logic, including closing the panel on outside clicks and the Escape key, and real share URLs for Facebook, Twitter and Pinterest.

**What worked well:**
- Claude matched the design closely from the screenshots alone, including colors, font (Manrope), spacing and both active states.
- Inlining the share icon as an SVG with `currentColor` was a good solution. It lets the arrow switch from gray to white with CSS alone, without needing a second icon file.
- It added touches I hadn't asked for: keyboard support, focus-visible outlines and `prefers-reduced-motion` handling.

**What didn't work as well / what I had to handle myself:**
- Claude couldn't access the image files (the dresser photo, avatar and favicon) directly, only the SVGs. I had to create the `images` folder and name the files to match the paths in the HTML.
- The tooltip position is set with fixed pixel offsets, so I checked it at different screen widths to make sure it doesn't clip on smaller desktops.
- I reviewed and tested the code in the browser rather than assuming it was correct.

## Author

- Frontend Mentor - [@Agbenyefia600](https://www.frontendmentor.io/profile/Agbenyefia600)
