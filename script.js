const scenarios = document.querySelectorAll('.scenarios details');

scenarios.forEach((scenario, index) => {
  scenario.open = index === 0;
  scenario.addEventListener('toggle', () => {
    if (!scenario.open) return;

    scenarios.forEach((otherScenario) => {
      if (otherScenario !== scenario) otherScenario.open = false;
    });
  });
});

const slides = [...document.querySelectorAll('[data-slide]')];
const slideStatus = document.querySelector('#slide-status');
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => {
    const selected = position === currentSlide;
    slide.hidden = !selected;
    slide.classList.toggle('is-current', selected);
  });
  slideStatus.textContent = `${currentSlide + 1} de ${slides.length}`;
}

document.querySelector('#previous').addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('#next').addEventListener('click', () => showSlide(currentSlide + 1));
document.querySelector('.carousel-controls').hidden = false;
showSlide(0);

const videoPreference = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('revealed');
      observer.unobserve(target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));

  const startedAutomatically = new WeakSet();
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target: video, intersectionRatio }) => {
      if (intersectionRatio === 0) {
        video.pause();
      } else if (intersectionRatio >= 0.55 && !videoPreference.matches && !startedAutomatically.has(video)) {
        startedAutomatically.add(video);
        video.play().catch(() => {
          // Native controls remain available when autoplay is blocked.
        });
      }
    });
  }, { threshold: [0, 0.55] });

  document.querySelectorAll('video').forEach(video => videoObserver.observe(video));
}

const progress = document.querySelector('.reading-progress');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const fraction = scrollable > 0 ? Math.min(1, scrollY / scrollable) : 0;
  progress.style.setProperty('--progress', fraction);
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
addEventListener('load', updateProgress);
updateProgress();
