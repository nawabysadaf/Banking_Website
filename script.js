'use strict';

// elements
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const sections = document.querySelectorAll('.section');
const section1 = document.querySelector('#section--1');
const tabContainer = document.querySelector('.operations__tab-container');
const tabs = document.querySelectorAll('.operations__tab');
const tabContent = document.querySelectorAll('.operations__content');
const navLinks = document.querySelector('.nav__links');
const nav = document.querySelector('.nav');
const imageTargets = document.querySelectorAll('img[data-src]');
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const dotsContainer = document.querySelector('.dots');
// buttons
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const btnSliderLeft = document.querySelector('.slider__btn--left');
const btnSliderRight = document.querySelector('.slider__btn--right');

// Modal window
const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// smoth scrolling event
btnScrollTo.addEventListener('click', function () {
  section1.scrollIntoView({ behavior: 'smooth' });
});

// page navigation --> smooth scrolling event (event delegation)
navLinks.addEventListener('click', function (e) {
  e.preventDefault();
  // e.target is the target or element which this event happen
  // matching strategy
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

// click tabbed event
tabContainer.addEventListener('click', function (e) {
  const currentTab = e.target.closest('.operations__tab');
  // it return and avoid other code lines to happen when the button is not clicked or is false value
  if (!currentTab) return;
  // first remove active class from all of them and then add to the current one
  tabs.forEach(tab => tab.classList.remove('operations__tab--active'));
  currentTab.classList.add('operations__tab--active');

  tabContent.forEach(tab =>
    tab.classList.remove('operations__content--active')
  );
  document
    .querySelector(`.operations__content--${currentTab.dataset.tab}`)
    .classList.add('operations__content--active');
});

// fading animation
const mouseAnimation = function (e, opacity) {
  if (e.target.classList.contains('nav__link')) {
    const currentLink = e.target;
    const sibling = currentLink.closest('.nav').querySelectorAll('.nav__link');
    const logo = currentLink.closest('.nav').querySelector('img');

    sibling.forEach(el => {
      if (el !== currentLink) el.style.opacity = opacity;
    });
    logo.style.opacity = opacity;
  }
};

// fading animation event
nav.addEventListener('mouseover', function (e) {
  mouseAnimation(e, 0.5);
});

// unfading animation event
nav.addEventListener('mouseout', function (e) {
  mouseAnimation(e, 1);
});

// nav sticky event
window.addEventListener('scroll', function () {
  if (this.window.scrollY > 0) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
});

// reveal intersection --> loading sections
const revealSections = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
};

const sectionObserver = new IntersectionObserver(revealSections, {
  root: null,
  threshold: 0.15,
});

sections.forEach(section => {
  sectionObserver.observe(section);
  //section.classList.add('section--hidden');
});

// loading lazy images
const imageLoad = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.src = entry.target.dataset.src;

  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });

  // stop observing
  observer.unobserve(entry.target);
};

const imageObserver = new IntersectionObserver(imageLoad, {
  root: null,
  threshold: 0,
  rootMargin: '-200px',
});

imageTargets.forEach(img => imageObserver.observe(img));

// slider
let curSlide = 0;
const maxSlides = slides.length;

// slider function
const sliderToGo = function (slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
  );
};

// creating dots
const sliderDots = function () {
  slides.forEach(function (_, i) {
    dotsContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${i}"></button>`
    );
  });
};

// activate dots
const activateDots = function (slide) {
  document
    .querySelectorAll('.dots__dot')
    .forEach(dot => dot.classList.remove('dots__dot--active'));
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
};

const init = function () {
  sliderToGo(0);
  sliderDots();
  activateDots(0);
};
init();

// slider right
const nextSlide = function () {
  if (curSlide === maxSlides - 1) {
    curSlide = 0;
  } else {
    curSlide++;
  }
  sliderToGo(curSlide);
  activateDots(curSlide);
};
// slider left
const preSlide = function () {
  if (curSlide === 0) {
    curSlide = maxSlides - 1;
  } else {
    curSlide--;
  }
  sliderToGo(curSlide);
  activateDots(curSlide);
};

// slider events
btnSliderRight.addEventListener('click', nextSlide);
btnSliderLeft.addEventListener('click', preSlide);

// keyboard event for slider
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') preSlide();
});

// slider dots event
dotsContainer.addEventListener('click', function (e) {
  if (e.target.classList.contains('dots__dot')) {
    const slide = e.target.dataset.slide;
    sliderToGo(slide);
    activateDots(slide);
  }
});
