const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

if (cursor && ring) {
  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;

  document.addEventListener('mousemove', (event) => {
    mx = event.clientX;
    my = event.clientY;
    cursor.style.left = `${mx - 6}px`;
    cursor.style.top = `${my - 6}px`;
  });

  const animateRing = () => {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = `${rx - 18}px`;
    ring.style.top = `${ry - 18}px`;
    requestAnimationFrame(animateRing);
  };

  animateRing();
}

const reveals = document.querySelectorAll('.reveal');

if (reveals.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.skill-track').forEach((track) => track.classList.add('animated'));
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach((element) => revealObserver.observe(element));

  document.querySelectorAll('.bento-grid .bento-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.04}s`;
    card.classList.add('reveal');
    revealObserver.observe(card);
  });

  document.querySelectorAll('.phase-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.06}s`;
    card.classList.add('reveal');
    revealObserver.observe(card);
  });
}

document.querySelectorAll('.skill-track').forEach((track) => {
  const skillObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      track.classList.add('animated');
    }
  }, { threshold: 0.5 });

  skillObserver.observe(track);
});

const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack && !marqueeTrack.dataset.duplicated) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  marqueeTrack.dataset.duplicated = 'true';
}

const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const linkedSections = sectionLinks
  .map((link) => {
    const section = document.querySelector(link.getAttribute('href'));
    return section ? { link, section } : null;
  })
  .filter(Boolean);

if (linkedSections.length > 0) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const active = linkedSections.find((item) => item.section === entry.target);
      if (!active) {
        return;
      }

      sectionLinks.forEach((link) => link.classList.remove('is-active'));
      active.link.classList.add('is-active');
    });
  }, { threshold: 0.35, rootMargin: '-15% 0px -55% 0px' });

  linkedSections.forEach((item) => navObserver.observe(item.section));
}
