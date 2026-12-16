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
      timeline.from('#hero-heading', { y: 16, opacity: .72, duration: .64, clearProps: clear }, 0)
        .from('.hero-role, .hero-desc, .hero-actions', { y: 12, opacity: .76, duration: .5, stagger: .08, clearProps: clear }, .12)
        .from('.stack-panel', { y: 16, opacity: .72, duration: .7, clearProps: clear }, .04)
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
          gsap.from(entry.target, { y: 17, opacity: .68, duration: .57, ease: 'power3.out', clearProps: clear });
        });
      }
    }, { threshold: .15, rootMargin: '0px 0px -24px 0px' });
    for (const target of document.querySelectorAll('.work-intro, .outcomes, .feature, .skills > div, .contact')) {
      if (target.getBoundingClientRect().top > window.innerHeight * .95) observe.observe(target);
    }
    return () => { observe.disconnect(); context.revert(); };
  });
}
