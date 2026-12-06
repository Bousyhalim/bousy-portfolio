'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('.project-details').forEach(button => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.getAttribute('aria-controls'));
    if (!target) return;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.querySelector('span').textContent = expanded ? '+' : '−';
    target.hidden = expanded;
  });
});
const lenses = {
  people: { num: '01', symbol: '◎', tag: 'PEOPLE / EMPATHY', title: 'Start with the human question.', description: 'Before building a dashboard or a system, I want to understand the people using it, the decisions they make and the friction they face.' },
  process: { num: '02', symbol: '⌘', tag: 'PROCESS / CLARITY', title: 'Make the invisible work visible.', description: 'I map decisions, handoffs and messy workflows so teams can see where quality gets lost — and where thoughtful redesign can help.' },
  technology: { num: '03', symbol: '✳', tag: 'TECHNOLOGY / POSSIBILITY', title: 'Build only what makes things better.', description: 'From Python and Django to AI-assisted workflows, I prototype practical solutions while keeping validation and human oversight in the loop.' }
};
const tabs = [...document.querySelectorAll('.lens-button')];
const panel = document.getElementById('lens-content');
const symbol = document.getElementById('lens-symbol');
const corner = document.querySelector('.lens-corner');
function setLens(name) {
  const item = lenses[name];
  if (!item || !panel) return;
  tabs.forEach(tab => {
    const selected = tab.dataset.lens === name;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', 'tab-' + name);
  panel.innerHTML = `<span class="lens-tag">${item.tag}</span><h3>${item.title}</h3><p>${item.description}</p>`;
  if (symbol) symbol.textContent = item.symbol;
  if (corner) corner.textContent = `VIEW ${item.num} / 03`;
}
tabs.forEach((button, idx) => {
  button.addEventListener('click', () => setLens(button.dataset.lens));
  button.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let index = idx;
    if (['ArrowRight', 'ArrowDown'].includes(event.key)) index = (idx + 1) % tabs.length;
    if (['ArrowLeft', 'ArrowUp'].includes(event.key)) index = (idx - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') index = 0;
    if (event.key === 'End') index = tabs.length - 1;
    setLens(tabs[index].dataset.lens);
    tabs[index].focus();
  });
});
