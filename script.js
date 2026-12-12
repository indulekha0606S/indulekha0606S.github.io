// Smooth keyboard navigation between slides (ArrowDown / ArrowUp)
const sections = Array.from(document.querySelectorAll('.slide-section'));

document.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const currentIdx = sections.findIndex((sec) => {
    const rect = sec.getBoundingClientRect();
    return rect.top >= -rect.height * 0.4 && rect.top <= window.innerHeight * 0.5;
  });
  if (currentIdx === -1) return;
  const nextIdx = e.key === 'ArrowDown'
    ? Math.min(sections.length - 1, currentIdx + 1)
    : Math.max(0, currentIdx - 1);
  if (nextIdx !== currentIdx) {
    e.preventDefault();
    sections[nextIdx].scrollIntoView({ behavior: 'smooth' });
  }
});
