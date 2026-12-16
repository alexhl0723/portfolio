import { gsap } from 'gsap';

export function animatePortfolio(query: string) {
  const media = gsap.matchMedia();
  media.add(query, () => {
    const hero = document.querySelector('.hero');
    const diagram = hero?.querySelector('.stack-diagram');
    const points = gsap.utils.toArray<HTMLElement>('.stack-point', diagram);
    const signal = diagram?.querySelector('.stack-signal');
    const visibleHero = hero && hero.getBoundingClientRect().bottom > 0;
    const clear = 'transform,opacity';
    if (visibleHero) {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('#hero-heading', { y: 34, opacity: .55, duration: .82, clearProps: clear }, 0)
        .from('.hero-role, .hero-desc, .hero-actions', { y: 12, opacity: .76, duration: .5, stagger: .08, clearProps: clear }, .12)
        .from('.stack-panel', { y: 23, opacity: .66, duration: .79, clearProps: clear }, .04)
        .from('.hero-orbit', { rotate: -12, scale: .92, opacity: .22, duration: 1.15, stagger: .08, clearProps: clear }, 0);
      if (signal && points.length > 1) {
        timeline.fromTo(signal, { opacity: 0, y: 0 }, { opacity: 1, duration: .2, ease: 'power1.out' }, .3)
          .to(signal, { y: () => points.at(-1)!.getBoundingClientRect().top - points[0].getBoundingClientRect().top, duration: .7, ease: 'power2.inOut' }, .34)
          .to(signal, { opacity: 0, duration: .24, clearProps: clear }, 1.01);
        points.forEach((point, i) => {
          timeline.fromTo(point, { scale: 1 }, { scale: 1.38, duration: .17, yoyo: true, repeat: 1, clearProps: 'transform' }, .32 + i * .32);
        });
      }
    }

    if (!('IntersectionObserver' in window)) return;
    // Enter once with visible defaults. Jumping to a section never waits for motion.
    const context = gsap.context(() => {});
    const observe = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observe.unobserve(entry.target);
        if (!entry.target.getBoundingClientRect().height) continue;
        context.add(() => {
          const node = entry.target;
          if (node.matches('.case-file')) {
            const steps = node.querySelectorAll('.flow-marker');
            const trace = node.querySelector('.case-line');
            const sequence = gsap.timeline({ defaults: { ease: 'power3.out' } });
            sequence.from(node, { y: 22, opacity: .73, duration: .62, clearProps: clear });
            sequence.from(trace, { scaleX: 0, transformOrigin: 'left', duration: .7, clearProps: 'transform,transformOrigin' }, .12);
            sequence.from(steps, { scale: .78, opacity: .55, duration: .36, stagger: .13, clearProps: clear }, .18);
          } else if (node.matches('.room-lab')) {
            gsap.from(node, { y: 20, clipPath: 'inset(5% 0 5% 0 round 14px)', opacity: .76, duration: .74, ease: 'power3.out', clearProps: 'transform,opacity,clipPath' });
          } else {
            gsap.from(node, { y: 21, opacity: .72, duration: .61, ease: 'power3.out', clearProps: clear });
          }
        });
      }
    }, { threshold: .15, rootMargin: '0px 0px -24px 0px' });
    for (const target of document.querySelectorAll('.work-intro, .outcomes, .case-file, .feature, .lab-copy, .room-lab, .skills > div, .contact')) {
      if (target.getBoundingClientRect().top > window.innerHeight * .95) observe.observe(target);
    }
    return () => { observe.disconnect(); context.revert(); };
  });
}
