const root = document.documentElement;
const themeToggle = document.querySelector('#themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
// Target berikutnya: HUT ke-82 Republik Indonesia, 17 Agustus 2027.
const eventDate = new Date('2027-08-17T00:00:00+07:00').getTime();

themeToggle.addEventListener('click', () => {
  const night = root.getAttribute('data-theme') === 'night';
  root.setAttribute('data-theme', night ? 'day' : 'night');
  themeToggle.textContent = night ? 'Mode malam' : 'Mode siang';
  localStorage.setItem('hut-theme', night ? 'day' : 'night');
});
if (localStorage.getItem('hut-theme') === 'night') { root.setAttribute('data-theme', 'night'); themeToggle.textContent = 'Mode siang'; }

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => mainNav.classList.remove('open')));

const countdown = document.querySelector('#countdown');
function updateCountdown() {
  const remaining = Math.max(0, eventDate - Date.now());
  const values = [Math.floor(remaining / 86400000), Math.floor(remaining / 3600000) % 24, Math.floor(remaining / 60000) % 60, Math.floor(remaining / 1000) % 60];
  countdown.querySelectorAll('strong').forEach((node, index) => { node.textContent = String(values[index]).padStart(2, '0'); });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));