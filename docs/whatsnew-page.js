// Steam Currency Converter — the pages under "What's new": the blocks rise as they enter
// the viewport, and nothing that should be visible may stay hidden.
//
// On the beta's page the demo has a script of its own. This one is shared by every page of
// the section and only answers for the appearing of the page.

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

document.documentElement.classList.add('is-ready');

// --- the blocks rise as they enter the viewport --------------------------------------------------------
const targets = Array.from(document.querySelectorAll('[data-reveal]'));

if ('IntersectionObserver' in window && !REDUCED.matches) {
	const seen = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-in');
				observer.unobserve(entry.target);
			}
		});
	}, { rootMargin: '0px 0px -8% 0px' });
	targets.forEach((el) => seen.observe(el));
} else {
	targets.forEach((el) => el.classList.add('is-in'));
}

// The navigation settles when the page is scrolled.
const nav = document.getElementById('nav');
const settle = () => {
	nav.classList.toggle('is-stuck', window.scrollY > 24);
};
window.addEventListener('scroll', settle, { passive: true });
settle();

// Safety net: nothing that should be visible may stay hidden.
//  - Above the fold: the intro must have finished. Anything still transparent is shown at once.
//  - Below the fold: a block is only ever forced visible if it is already inside the viewport,
//    so blocks still waiting further down the page keep their scroll reveal.
window.setTimeout(() => {
	const viewportHeight = window.innerHeight;

	document.querySelectorAll('.line__in, [data-intro], [data-intro-stage]').forEach((el) => {
		const box = el.getBoundingClientRect();
		const aboveTheFold = box.top < viewportHeight && box.bottom > 0;
		if (aboveTheFold && Number(getComputedStyle(el).opacity) < 0.05) {
			el.style.transition = 'none';
			el.style.opacity = '1';
			el.style.transform = 'none';
		}
	});

	document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
		const box = el.getBoundingClientRect();
		const inView = box.top < viewportHeight * 0.92 && box.bottom > 0;
		if (inView) {
			el.style.transition = 'none';
			el.style.opacity = '1';
			el.style.transform = 'none';
			el.classList.add('is-in');
		}
	});
}, 2000);
