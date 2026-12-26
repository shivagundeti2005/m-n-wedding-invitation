(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden','true');
  document.body.appendChild(progress);
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  updateProgress(); window.addEventListener('scroll', updateProgress, {passive:true});
  const header = $('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 35);
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  // A refined cursor-follow parallax, disabled on touch and reduced-motion devices.
  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    const hero = $('.hero');
    hero?.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      const sky = $('.hero-sky');
      if (sky) sky.style.transform = `scale(1.1) translate3d(${x*-10}px,${y*-8}px,0)`;
    });
    hero?.addEventListener('pointerleave',()=>{const sky=$('.hero-sky');if(sky)sky.style.transform='';});
  }

  // Add ornamental corner details to paper-like sections without extra image dependencies.
  document.querySelectorAll('.invitation-intro,.family-section,.events-section,.gallery-section').forEach(section=>{
    section.classList.add('ornamented-section');
  });

  // Gentle image reveal, using native IntersectionObserver and no animation library.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const images = document.querySelectorAll('.event-image img,.story-image img,.gallery-item img,.family-photo img');
    const imageObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('image-in-view');imageObserver.unobserve(entry.target);}
    }),{threshold:.18});
    images.forEach(img=>imageObserver.observe(img));
  }

  // Small tactile feedback for primary controls.
  document.querySelectorAll('.open-invitation,.gold-button,.share-button,.music-toggle').forEach(button=>{
    button.addEventListener('pointerdown',()=>button.classList.add('pressed'));
    ['pointerup','pointerleave','blur'].forEach(type=>button.addEventListener(type,()=>button.classList.remove('pressed')));
  });
})();
