import { createGlobalStyle } from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const GlobalStyles = createGlobalStyle`
:root {

  --color-brand-50: #eff6ff;  /* Tailwind Blue 50 */
  --color-brand-100: #dbeafe; /* Tailwind Blue 100 */
  --color-brand-200: #bfdbfe; /* Tailwind Blue 200 */
  --color-brand-500: #3b82f6; /* Tailwind Blue 500 (Primary) */
  --color-brand-600: #2563eb; /* Tailwind Blue 600 */
  --color-brand-700: #1d4ed8; /* Tailwind Blue 700 */
  --color-brand-800: #1e40af; /* Tailwind Blue 800 */
  --color-brand-900: #1e3a8a; /* Tailwind Blue 900 (Darker tone) */

  &, &.light-mode {

    --color-grey-0: #ffffff;     /* Pure white */
    --color-grey-50: #f9fafb;    /* Lightest grey */
    --color-grey-100: #f3f4f6;   /* Very light grey */
    --color-grey-200: #e5e7eb;   /* Light grey */
    --color-grey-300: #d1d5db;   /* Slightly darker light grey */
    --color-grey-400: #9ca3af;   /* Medium grey */
    --color-grey-500: #6b7280;   /* Neutral grey */
    --color-grey-600: #4b5563;   /* Darker grey */
    --color-grey-700: #374151;   /* Dark grey */
    --color-grey-800: #1f2937;   /* Very dark grey */
    --color-grey-900: #111827;   /* Darkest grey */

    

    --color-blue-100: #d0ebff;   /* Lighter and fresher blue */
    --color-blue-700: #1d4ed8;   /* Richer, vibrant blue */

    --color-green-100: #ccfbf1;  /* Softer, minty green */
    --color-green-700: #10b981;  /* Bright, energizing green */

    --color-yellow-100: #fff4cc; /* Warmer and more subtle yellow */
    --color-yellow-700: #f59e0b; /* Bolder and more golden yellow */

    --color-silver-100: #f3f4f6; /* Light, clean silver */
    --color-silver-700: #6b7280; /* Modern, slightly lighter grey */

    --color-indigo-100: #e0e7ff; /* Keeping indigo light but softer */
    --color-indigo-700: #6366f1; /* Punchier, more vibrant indigo */


    

    --color-red-100: #fee2e2;  /* Tailwind Red 100 */
    --color-red-700: #b91c1c;  /* Tailwind Red 700 */
    --color-red-800: #991b1b;  /* Tailwind Red 800 */

    

    --backdrop-color: rgba(0, 0, 0, 0.5);  /* Semi-transparent black */

    
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
    --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
    --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);
    --shadow-xl: 0 3.2rem 4.8rem rgba(0, 0, 0, 0.16);


    .slick-prev:before, .slick-next:before {
    display: none !important;
  }
  }

  
&.dark-mode {
    /* Greys: Darker backgrounds, lighter text */
    --color-grey-0: #18212f;     /* Very dark background */
    --color-grey-50: #111827;    /* Dark background */
    --color-grey-100: #1f2937;   /* Lighter dark background */
    --color-grey-200: #374151;   /* Medium dark background */
    --color-grey-300: #4b5563;   /* Dark grey for dividers or borders */
    --color-grey-400: #6b7280;   /* Grey text or subtle borders */
    --color-grey-500: #9ca3af;   /* Medium light grey for text */
    --color-grey-600: #d1d5db;   /* Light grey text or accent */
    --color-grey-700: #e5e7eb;   /* Lighter grey for contrast */
    --color-grey-800: #f3f4f6;   /* Very light grey, for subtle backgrounds */
    --color-grey-900: #f9fafb;   /* Almost white (for text or highlights) */

    /* Blues: Darker blues for backgrounds, lighter blues for text and accents */
    --color-blue-100: #075985;   /* Deep blue for background */
    --color-blue-700: #e0f2fe;   /* Light blue for accents or highlights */

    /* Greens: Darker greens for backgrounds, lighter greens for accents */
    --color-green-100: #166534;  /* Dark green background */
    --color-green-500: #22c55e   /* PRIMARY GREEN COLOR */
    --color-green-700: #dcfce7;  /* Light green for success text or highlights */

    /* Yellows: Darker yellows for accents, lighter for backgrounds */
    --color-yellow-100: #854d0e; /* Dark yellow for warning text */
    --color-yellow-700: #fef9c3; /* Light yellow for subtle warning backgrounds */

    /* Silvers: Darker silvers for backgrounds, lighter silvers for text */
    --color-silver-100: #374151; /* Darker silver for dividers or text */
    --color-silver-700: #f3f4f6; /* Lighter silver for background or accent */

    /* Indigos: Dark indigo for backgrounds, light indigo for accents */
    --color-indigo-100: #3730a3; /* Dark indigo background */
    --color-indigo-700: #e0e7ff; /* Light indigo for text or highlights */

    /* Reds: Darker reds for backgrounds, lighter reds for accents */
    --color-red-100: #fee2e2;    /* Light red for error backgrounds */
    --color-red-700: #b91c1c;    /* Strong red for error text */
    --color-red-800: #991b1b;    /* Darker red for warnings */

    /* Backdrop for modals or overlays: Darker but still semi-transparent */
    --backdrop-color: rgba(0, 0, 0, 0.3);

--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
--shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
--shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);

--image-grayscale: 10%;
--image-opacity: 90%;

  }

  --border-radius-tiny: 3px;
  --border-radius-sm: 5px;
  --border-radius-md: 7px;
  --border-radius-lg: 9px;

  /* For dark mode */
  --image-grayscale: 0;
  --image-opacity: 100%;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;

  /* Creating animations for dark mode */
  transition: background-color 0.3s, border 0.3s;
}

html {
  font-size: 75%;
  scroll-behavior: smooth;
  overflow-x: hidden;
}

body {
  font-family: "Montserrat", sans-serif;
  color: var(--color-grey-800);
  overflow-x: hidden;

  transition: color 0.3s, background-color 0.3s;
  min-height: 100vh;
  line-height: 1.5;
  font-size: 1.6rem;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-grey-200);
  color: var(--color-grey-500);
}

input:focus,
button:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-brand-600);
  outline-offset: -1px;
}

/* Parent selector, finally 😃 */
button:has(svg) {
  line-height: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  hyphens: auto;
}

img {
  max-width: 100%;

  /* For dark mode */
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
}


`;

export default GlobalStyles;
