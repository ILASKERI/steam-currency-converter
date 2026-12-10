// Steam Currency Converter — landing page motion.
//
// Every animation answers something: the page arriving, a click, a hover, a block
// coming into view. All of it is switched off by the OS "reduce motion" setting.
//
// Price formatting is the plugin's own formatConverted() (webkit/index.tsx), carried over
// as-is, so the price looks exactly as it will in Steam.

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

// --- 1. the page arrives --------------------------------------------------------

// Everything hidden for the intro is hidden by the "js" class, which the inline script in
// <head> adds before first paint. "is-ready" reveals it, set synchronously at the end of
// this file. No frame, timer or observer is needed for the content to appear.
function arrive() {
	document.documentElement.classList.add('is-ready');
}

// --- 2. the price, live ---------------------------------------------------------

// per USD. The day's rates of the service the plugin itself asks (open.er-api.com), rounded
// to six places. They are a sample for the demo, not live quotes: the plugin fetches its own.
// All of them come from one answer, with USD as the base. The service gives slightly
// different figures for other base currencies, so rates from two answers must not be mixed.
const RATES = {
	RUB: 82.686263,
	KZT: 468.074468,
	USD: 1,
	EUR: 0.919055,
	GBP: 0.766716,
	JPY: 161.117008,
};

// true if the symbol goes before the amount ($19.99), false if after (999 ₽)
const CURRENCY = {
	RUB: { symbol: '₽', prefix: false },
	KZT: { symbol: '₸', prefix: false },
	USD: { symbol: '$', prefix: true },
	EUR: { symbol: '€', prefix: true },
	GBP: { symbol: '£', prefix: true },
	JPY: { symbol: '¥', prefix: true },
};

// The list price of the game shown in the demo, in tenge, as Steam lists it in Kazakhstan
// when there is no sale. The Russian page starts from tenge: the game is not sold in Russia,
// so its price there cannot be the starting point, and the tenge price is a real one.
// Check it against the store if the demo starts to disagree with the real page.
const BASE_PRICE_KZT = 15999;
// the same price in dollars, through the one set of rates, because the rates are per USD
const BASE_PRICE_USD = BASE_PRICE_KZT / RATES.KZT;
const FLIP_MS = 320;

// plugin code, with one difference: the spaces are the no-break kind (U+00A0). In the plugin
// the price sits inside Steam's own unbreakable price element; on the page it is on its own,
// so it must carry that itself. A price that breaks ("4 524,59" / "₽") is not a price.
function formatConverted(amount, currencyCode) {
	const info = CURRENCY[currencyCode];
	const symbol = info ? info.symbol : currencyCode;

	// the demo uses plain conversion, so there is no steamPricing rounding here
	let numStr = amount.toFixed(2).replace(/\.00$/, '');

	const parts = numStr.split('.');
	parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
	numStr = parts.join(info && info.prefix ? '.' : ',');

	if (info && info.prefix) {
		return `${symbol}${numStr}`;
	}
	return `${numStr}\u00A0${symbol}`;
}

const conv = document.getElementById('conv');
const convCur = document.getElementById('conv-cur');
const tabs = Array.from(document.querySelectorAll('.currencies button'));

// the "≈" belongs to the price: it is tied to the figure with the same no-break space
const priceText = (code) => `≈\u00A0${formatConverted(BASE_PRICE_USD * RATES[code], code)}`;

let current = 'RUB';

function show(code, animate) {
	const next = priceText(code);

	if (!animate || REDUCED.matches) {
		conv.textContent = next;
		convCur.textContent = code;
		return;
	}

	conv.classList.add('is-out');

	window.setTimeout(() => {
		conv.textContent = next;
		convCur.textContent = code;
		conv.classList.remove('is-out');
		conv.classList.add('is-in');
	}, FLIP_MS / 2);

	window.setTimeout(() => conv.classList.remove('is-in'), FLIP_MS);
}

tabs.forEach((btn) => {
	btn.addEventListener('click', () => {
		const code = btn.dataset.cur;
		tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
		if (code === current) {
			return;
		}
		current = code;
		show(code, true);
	});
});

show('RUB', false);

// --- 3. the donut draws itself when it scrolls into view -----------------------

// The ring's example total is 1962 US dollars (the three shares: 1314.2 + 486.7 + 161.1).
// On this page everything is tenge and rubles, so the ring says it in rubles: counted from
// the same rates the hero converts with, and written the way a price is written.
const DONUT_TOTAL_USD = 1962;
const DONUT_TOTAL_RUB = Math.round(DONUT_TOTAL_USD * RATES.RUB);
const DONUT_MS = 1100;
const donut = document.querySelector('.donut');
const totalEl = donut && donut.querySelector('.donut-total');
const segments = donut ? Array.from(donut.querySelectorAll('.donut-seg')) : [];
const legendWrap = document.querySelector('.legend');
const legend = legendWrap ? Array.from(legendWrap.children) : [];

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// the figure as the page shows a ruble amount: the grouping and the sign of formatConverted
const ringFigure = (n) => `${formatConverted(n, 'RUB')}`;

function countUp() {
	const start = performance.now();
	const tick = (now) => {
		const t = Math.min(1, (now - start) / DONUT_MS);
		totalEl.textContent = ringFigure(Math.round(DONUT_TOTAL_RUB * easeOut(t)));
		if (t < 1) {
			requestAnimationFrame(tick);
		}
	};
	requestAnimationFrame(tick);
}

// The ring is complete in the HTML, with its final figure. It is emptied only here, and only
// when it is about to be counted up again; with reduced motion, or without this script, the
// finished figure is what is seen.
if (donut && !REDUCED.matches) {
	totalEl.textContent = ringFigure(0);
}

// The ring is complete in the HTML. If the browser can watch for it and motion is allowed,
// it is emptied ("armed") and drawn again when it scrolls into view. If the watcher never
// fires — no IntersectionObserver, a hidden tab, anything — a fallback draws it after a
// moment anyway, so the ring can never stay empty.
function drawDonut() {
	if (donut.classList.contains('is-drawn')) {
		return;
	}
	donut.classList.add('is-drawn');
	if (!REDUCED.matches) {
		countUp();
	}
}

if (donut && 'IntersectionObserver' in window && !REDUCED.matches) {
	donut.classList.add('is-armed');
	const seen = new IntersectionObserver((entries) => {
		if (entries.some((e) => e.isIntersecting)) {
			seen.disconnect();
			drawDonut();
		}
	}, { threshold: 0.3 });
	seen.observe(donut);
	window.setTimeout(drawDonut, 4000); // safety net: an armed ring must not stay empty
}

// --- 4. hovering the ring or a legend item: that segment steps forward ---------

function highlight(index) {
	segments.forEach((seg, i) => seg.classList.toggle('is-hot', i === index));
	legend.forEach((item, i) => item.classList.toggle('is-hot', i === index));
	donut.classList.toggle('has-hot', index !== -1);
	legendWrap.classList.toggle('has-hot', index !== -1);
}

if (donut && legendWrap) {
	legend.forEach((item, i) => {
		item.addEventListener('mouseenter', () => highlight(i));
		item.addEventListener('mouseleave', () => highlight(-1));
	});

	// Shares of the example data (1314.2 / 486.7 / 161.1 of 1962).
	const AMOUNTS = [1314.2, 486.7, 161.1];
	const SUM = AMOUNTS.reduce((s, v) => s + v, 0);
	const SHARE = AMOUNTS.map((v) => v / SUM);
	const START = SHARE.map((_, i) => SHARE.slice(0, i).reduce((s, v) => s + v, 0));

	// The segments are thin rings, hard to hit with the mouse. The whole ring is one target,
	// and the angle under the cursor tells which segment is meant.
	donut.addEventListener('mousemove', (event) => {
		const box = donut.getBoundingClientRect();
		const x = event.clientX - (box.left + box.width / 2);
		const y = event.clientY - (box.top + box.height / 2);
		const dist = Math.hypot(x, y);
		const ring = (box.width / 320) * 80; // ring radius in screen pixels
		if (dist < ring * 0.72 || dist > ring * 1.3) {
			highlight(-1);
			return;
		}
		// SVG circles start at 3 o'clock; the first segment is rotated to 12 o'clock
		let deg = (Math.atan2(y, x) * 180) / Math.PI + 90;
		if (deg < 0) {
			deg += 360;
		}
		highlight(SHARE.findIndex((share, i) => deg / 360 < START[i] + share));
	});
	donut.addEventListener('mouseleave', () => highlight(-1));
}

// --- 5. blocks rise as they enter the viewport ----------------------------------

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

// --- 6. the navigation settles when the page is scrolled ------------------------

const nav = document.getElementById('nav');

function settle() {
	nav.classList.toggle('is-stuck', window.scrollY > 24);
}
window.addEventListener('scroll', settle, { passive: true });
settle();

arrive();

// Safety net: nothing that should be visible may stay hidden.
//  - Above the fold: the intro must have finished. Anything still transparent is shown at once.
//  - Below the fold: a block is only ever forced visible if it is already inside the viewport,
//    so blocks still waiting further down the page keep their scroll reveal.
const FORCED = (el) => {
	el.style.transition = 'none';
	el.style.opacity = '1';
	el.style.transform = 'none';
	el.classList.add('is-in');
};

window.setTimeout(() => {
	const viewportHeight = window.innerHeight;

	document.querySelectorAll('.line__in, [data-intro], [data-intro-stage]').forEach((el) => {
		const box = el.getBoundingClientRect();
		const aboveTheFold = box.top < viewportHeight && box.bottom > 0;
		if (aboveTheFold && Number(getComputedStyle(el).opacity) < 0.05) {
			FORCED(el);
		}
	});

	document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
		const box = el.getBoundingClientRect();
		const inView = box.top < viewportHeight * 0.92 && box.bottom > 0;
		if (inView) {
			FORCED(el);
		}
	});
}, 2000);
