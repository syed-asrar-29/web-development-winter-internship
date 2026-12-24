# Personal Portfolio Website – Web Development Winter Internship

A responsive personal portfolio developed progressively over four weeks using HTML, CSS and JavaScript. The project demonstrates semantic webpage structure, responsive design, interactive front-end features and deployment using GitHub Pages.

## Author

**Syed Asrar C**  
B.Tech. – Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning

## Internship roadmap

| Week | Task | Main outcome |
| --- | --- | --- |
| 1 | Build the Page Structure | Semantic HTML portfolio |
| 2 | Style It with CSS | Responsive layout and visual styling |
| 3 | Add JavaScript | Theme switching, email validation and Back to Top |
| 4 | Publish Your Website | GitHub Pages deployment and performance evaluation |

## Week 1 – HTML

Created the initial portfolio structure with:

- Header and navigation links
- About Me section with a profile photograph and alternative text
- Technical Skills list
- Projects section containing three semantic project cards
- Contact form with name, email and message fields
- Footer and semantic HTML elements

**Learning reference:** [MDN – Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)

## Week 2 – CSS

Created an external stylesheet, `style.css`, to enhance the existing page.

- Professional blue, white and navy colour scheme
- Poppins typography from Google Fonts, with local font fallbacks
- Consistent margins, padding, borders and rounded cards
- Circular profile photograph
- Hover effects, transitions and visible keyboard focus indicators
- Flexbox for navigation and skills
- CSS Grid for the three project cards
- A media query at 760px to stack project cards vertically on smaller screens
- Reduced-motion support

## Week 3 – JavaScript

Created `script.js` and an additional stylesheet, `week3.css`, to introduce interactivity.

### Dark / Light Mode

A click event toggles the `dark-mode` class on the document body. CSS variables and additional rules update the colour scheme, and the button label changes to indicate the available action.

### Contact Form Validation

A submit event checks whether the email address is missing or incorrectly formatted using a regular expression and native field validity. An error message is displayed for invalid email addresses. When all required fields are valid, the form displays a success message.

**Note:** This is a front-end demonstration. No contact messages are transmitted or stored.

### Back to Top

A scroll event listener displays a floating button when the user scrolls at least 250 pixels from the top. Clicking the button returns the user to the top of the page.

**Learning reference:** [MDN – Dynamic scripting with JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting)

## Featured projects

| Project | Description |
| --- | --- |
| Virtual Memory Simulator | Python-based simulation of three page replacement algorithms, with a command-line interface and a dashboard for visualizing page requests and memory frames. |
| NetPulse | Adaptive network congestion detection and rate control system designed to monitor network congestion and dynamically adjust traffic rates. |
| SyncPay | Real-time leave and salary coordination system using an event-driven backend and live dashboard updates. |

The portfolio presents summaries of these projects; their independent application source code is not part of this static portfolio.

## Technologies

- HTML5 – semantic structure and form elements
- CSS3 – styling, CSS Grid, Flexbox and media queries
- JavaScript (ES6+) – DOM manipulation, event listeners and validation
- Google Fonts – Poppins
- Git and GitHub – source control and repository hosting
- GitHub Pages – static website hosting
- Chrome DevTools and Google PageSpeed Insights – browser and performance evaluation

## Project structure

```text
portfolio/
├── index.html    # Semantic webpage structure
├── style.css     # Responsive layout and styling
├── week3.css     # Dark-mode and interactive controls
├── script.js     # JavaScript functionality
├── profile.jpg   # Profile photograph (use the actual image filename)
└── README.md    # Project documentation
```

## Running locally

1. Download or clone the repository.
2. Keep the HTML, CSS, JavaScript and profile image files together in the same folder.
3. Confirm that the HTML image source matches the photograph's actual filename.
4. Ensure the following lines appear inside the HTML `<head>`:

```html
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="week3.css">
<script src="script.js" defer></script>
```

5. Open `index.html` in a modern web browser.

No package installation, build command, database or backend server is required. An internet connection is needed to load the Google Font; otherwise, the page uses its fallback font.

## Week 4 – Deployment with GitHub Pages

The completed portfolio is ready for static deployment. Follow these steps to publish the final website:

1. Upload the final project files to a public GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder if the website files are located in the repository root.
5. Save and wait for the deployment to complete.
6. Open **Visit site** in Pages settings and copy the generated live URL.

**Live website:** Add the generated GitHub Pages URL after deployment.

**Official guide:** [GitHub Pages – Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Testing and performance evaluation

The JavaScript logic passed simulated functional tests. Complete the final browser checks on the deployed website and record the results.

| Test | Expected result |
| --- | --- |
| Desktop layout | Three project cards displayed side by side |
| Mobile layout (375px and 390px) | Project cards stacked in a single column |
| Dark / Light Mode | Theme changes in both directions |
| Empty email | Email-required error message |
| Incorrect email | Invalid-email error message |
| Valid contact fields | Validation success without sending a message |
| Scrolling down | Back to Top button appears |
| Clicking Back to Top | Page returns to the top |

### Google PageSpeed Insights

Open [PageSpeed Insights](https://pagespeed.web.dev/), enter the published website URL and analyze both mobile and desktop versions. Record the actual results below after running the tests.

| Metric | Mobile | Desktop |
| --- | --- | --- |
| Performance | Pending | Pending |
| Accessibility | Pending | Pending |
| Best Practices | Pending | Pending |
| SEO | Pending | Pending |

## Future improvements

1. Compress the profile photograph and use WebP to reduce image loading time.
2. Improve accessibility through contrast checks, keyboard navigation and screen reader testing.
3. Optimize font loading and minify CSS and JavaScript files.
4. Integrate a secure backend or contact service for actual message delivery.
5. Add SEO metadata, social sharing tags and a favicon.

## Learning outcomes

This project demonstrates the practical development of a complete static website, from semantic HTML structure and responsive CSS to JavaScript interactivity and static web deployment. It also introduces version control, browser-based testing and website performance evaluation.

---

Developed by **Syed Asrar C** as part of the Web Development Winter Internship..

