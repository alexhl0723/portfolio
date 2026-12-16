export function setupPortfolioLab() {
  const room = document.querySelector<HTMLElement>('[data-room]');
  const controls = room?.querySelector<HTMLElement>('.lab-controls');
  const desk = room?.querySelector<SVGGElement>('.lab-desk');
  const status = room?.querySelector<HTMLElement>('.lab-status-text');
  if (!room || !controls || !desk || !status) return;
  const buttons = Array.from(controls.querySelectorAll<HTMLButtonElement>('button[data-position]'));
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let animation: (desk: SVGGElement, y: number) => void = (node, y) => { node.style.transform = `translateY(${y}px)`; };
  if (motion.matches) {
    import('gsap').then(({ gsap }) => {
      animation = (node, y) => {
        if (motion.matches) gsap.to(node, { y, duration: .62, ease: 'power3.out', overwrite: true });
        else { gsap.killTweensOf(node); gsap.set(node, { y }); }
      };
    }).catch(() => { /* The diagram also works without the motion package. */ });
  }

  controls.hidden = false;
  buttons.forEach((button) => button.addEventListener('click', () => {
    const next = button.dataset.position;
    if ((next !== 'blocked' && next !== 'clear') || next === room.dataset.position) return;
    room.dataset.position = next;
    animation(desk, next === 'blocked' ? 236 : 0);
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    status.textContent = (next === 'blocked' ? room.dataset.blockedMessage : room.dataset.clearMessage) ?? '';
  }));
}
