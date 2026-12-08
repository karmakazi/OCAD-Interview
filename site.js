const links = Array.from(document.querySelectorAll('.rail a'));
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
const rail = document.querySelector('.rail');
let activeLink;

function updateSection() {
  const headerBottom = window.innerWidth <= 950 ? rail.getBoundingClientRect().bottom : 62;
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= headerBottom + 28);
  const next = links[Math.max(index, 0)];
  if (next === activeLink) return;

  activeLink?.removeAttribute('aria-current');
  next.setAttribute('aria-current', 'location');
  activeLink = next;

  if (window.innerWidth <= 950) {
    const linkBounds = next.getBoundingClientRect();
    const railBounds = rail.getBoundingClientRect();
    if (linkBounds.right > railBounds.right || linkBounds.left < railBounds.left) {
      rail.scrollLeft += linkBounds.left - railBounds.left - 12;
    }
  }
}

let scheduled = false;
function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    updateSection();
  });
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('load', scheduleUpdate);
updateSection();
