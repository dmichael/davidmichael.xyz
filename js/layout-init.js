/**
 * Minimal layout initialization for the grid system.
 * Sets CSS variables that the grid system's calc() cascade depends on.
 */

// Add classes that CSS rules depend on
document.documentElement.classList.add('client-side');
document.body.classList.add('client-side');

// Detect scrollbar and set the appropriate class
const hasScrollbar = window.innerWidth > document.documentElement.clientWidth;
const scrollbarClass = hasScrollbar ? 'scrollbar-setting-true' : 'scrollbar-setting-false';
document.documentElement.classList.add(scrollbarClass);
document.body.classList.add(scrollbarClass);

// Scrollbar width detection and --screen-width
function setScrollbarWidth() {
  const w = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scrollbar-width', `${w}px`);
  document.documentElement.style.setProperty('--screen-width', `calc(100vw - ${w}px)`);
}
setScrollbarWidth();
window.addEventListener('resize', setScrollbarWidth);

// Set --static-vh for mobile browsers where 100vh includes the URL bar
function setStaticVh() {
  document.documentElement.style.setProperty('--static-vh', `${window.innerHeight}px`);
}
setStaticVh();
window.addEventListener('resize', setStaticVh);

// Device detection - add class to html element for CSS targeting
function setDevice() {
  const html = document.documentElement;
  html.classList.remove('is-mobile', 'is-tablet', 'is-desktop');
  if (window.matchMedia('(max-width: 767.98px)').matches) {
    html.classList.add('is-mobile');
  } else if (window.matchMedia('(max-width: 991.99px)').matches) {
    html.classList.add('is-tablet');
  } else {
    html.classList.add('is-desktop');
  }
}
setDevice();
window.addEventListener('resize', setDevice);
