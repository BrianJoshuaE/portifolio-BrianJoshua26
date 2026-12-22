// Highlight the menu link for the section on screen.
const links = document.querySelectorAll('nav a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link =>
      link.classList.toggle('active', link.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));

// Terminal: visitors can type commands.
const out = document.getElementById('out');
const cmd = document.getElementById('cmd');
const replies = {
  'help': 'Commands: show profile, show skills, show projects, show contact, clear',
  'show profile': 'IT student and water engineer\nUganda Christian University',
  'show skills': 'HTML, CSS, JavaScript\nPython, Pandas, NumPy\nCisco IOS\nWater engineering',
  'show projects': 'Portfolio website\nTask manager app',
  'show contact': 'Email     bryanjelimu@gmail.com\nGitHub    BrianJoshuaE\nTelegram  Bryanz1'
};
function run(text) {
  const key = text.trim().toLowerCase();
  if (!key) return;
  if (key === 'clear') { out.textContent = ''; return; }
  const reply = Object.hasOwn(replies, key) ? replies[key] : '% Unknown command. Type "help".';
  out.append(`\n\nbrian# ${key}\n${reply}`);
  out.scrollTop = out.scrollHeight;
}
cmd.addEventListener('keydown', e => {
  if (e.key === 'Enter') { run(cmd.value); cmd.value = ''; }
});
document.querySelectorAll('.chips button').forEach(b =>
  b.addEventListener('click', () => run(b.textContent)));

// Moving network of nodes behind the hero.
const canvas = document.getElementById('net');
const ctx = canvas.getContext('2d');
let nodes = [];
function resize() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  nodes = Array.from({ length: Math.min(45, Math.floor(canvas.width / 22)) }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    dx: Math.random() * 0.4 - 0.2, dy: Math.random() * 0.4 - 0.2
  }));
  draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = ctx.strokeStyle = '#4cc9f0';
  nodes.forEach((a, i) => {
    ctx.fillRect(a.x - 2, a.y - 2, 4, 4);
    nodes.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > 130) return;
      ctx.globalAlpha = 1 - d / 130;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.globalAlpha = 1;
    });
  });
}
function animate() {
  nodes.forEach(n => {
    n.x += n.dx; n.y += n.dy;
    if (n.x < 0 || n.x > canvas.width) n.dx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.dy *= -1;
  });
  draw();
  requestAnimationFrame(animate);
}
window.addEventListener('resize', resize);
resize();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animate();
