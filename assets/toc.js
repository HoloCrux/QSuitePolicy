// Highlights the section you are reading in the contents list. Optional: the page works without it.
(() => {
  const links = new Map();
  document.querySelectorAll('.toc a[href^="#"]').forEach((a) => links.set(a.hash.slice(1), a));
  const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if (!('IntersectionObserver' in window) || !sections.length) return;

  let current = null;
  const set = (id) => {
    if (id === current) return;
    if (current) links.get(current)?.removeAttribute('aria-current');
    links.get(id)?.setAttribute('aria-current', 'true');
    current = id;
  };

  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    const first = sections.find((s) => visible.has(s));
    if (first) set(first.id);
  }, { rootMargin: '-90px 0px -55% 0px' });

  sections.forEach((s) => io.observe(s));
})();
