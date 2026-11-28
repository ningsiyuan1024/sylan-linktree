const scene = document.querySelector('#scene');
const plane = document.querySelector('.tree-plane');
const dialog = document.querySelector('#contact-dialog');
const motion = document.querySelector('#motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const contactStatus = document.querySelector('#copy-status');
document.querySelector('[data-action=wechat]').addEventListener('click', () => {
  contactStatus.textContent = '';
  dialog.showModal();
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
document.querySelector('#copy-contact').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('#contact-id').textContent);
    contactStatus.textContent = '已复制';
  } catch {
    contactStatus.textContent = '请长按或选中上方文字复制';
  }
});


if (document.documentElement.dataset.view === 'x-player') {
  for (const link of document.querySelectorAll('a.branch')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}
const petals = document.querySelector('.petals');
for (let i = 0; i < 13; i++) {
  const petal = document.createElement('i');
  petal.style.left = ((i * 37 + 7) % 100) + '%';
  petal.style.animationDelay = (-i * 2.39) + 's';
  petal.style.animationDuration = (7 + i % 5) + 's';
  petals.append(petal);
}
function setPaused(value) {
  motion.setAttribute('aria-pressed', String(value));
  motion.textContent = value ? '开启动效' : '暂停动效';
  petals.hidden = value;
}
setPaused(preference.matches);
preference.addEventListener('change', e => setPaused(e.matches));
motion.addEventListener('click', () => setPaused(!petals.hidden));
let angle = 0, gesture;
function turn(degrees) {
  angle = Math.max(-15, Math.min(15, degrees));
  plane.style.transform = 'perspective(850px) rotateY(' + angle + 'deg)';
}
scene.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !e.isPrimary || e.target.closest('.branch')) return;
  gesture = { id:e.pointerId, x:e.clientX, start:angle };
  scene.setPointerCapture(e.pointerId);
  plane.classList.add('dragging');
});
scene.addEventListener('pointermove', e => {
  if (gesture?.id === e.pointerId) turn(gesture.start + (e.clientX - gesture.x) * .15);
});
scene.addEventListener('lostpointercapture', () => {
  gesture = null;
  plane.classList.remove('dragging');
});
document.querySelector('#reset').addEventListener('click', () => turn(0));
