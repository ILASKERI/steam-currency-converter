// Steam Currency Converter — the beta page's demo.
//
// The spending summary of the beta, working on example data: the same example the main page
// shows as one figure (1 962 dollars in 1 842 purchases), here laid out by year so that the
// period can be changed. A year is chosen with a button, a category is looked at with the
// pointer or the arrow keys, and the ring, its centre and the list follow.
//
// The ring's geometry is the page's own: three circle elements whose arcs are set here from
// the data, so no arc is ever typed by hand.

// --- the example data -------------------------------------------------------------------
// A made-up account, by year, in US dollars. The years add up to the example the main page
// shows: 1 314.20 in games and DLC, 486.70 in in-game purchases, 161.10 in gifts, 1 842
// transactions. Counted by a script from shares per year, and checked below.
const YEARS = [
	{ year: 2016, games: 79.5, ingame: 5.5, gifts: 3.7, tx: 31 },
	{ year: 2017, games: 114.4, ingame: 12.8, gifts: 10.3, tx: 65 },
	{ year: 2018, games: 136.4, ingame: 20.2, gifts: 7.5, tx: 92 },
	{ year: 2019, games: 155.7, ingame: 31.2, gifts: 12.6, tx: 125 },
	{ year: 2020, games: 182.2, ingame: 56.8, gifts: 15.9, tx: 215 },
	{ year: 2021, games: 165.3, ingame: 69.7, gifts: 17.7, tx: 245 },
	{ year: 2022, games: 140.8, ingame: 80.7, gifts: 20.1, tx: 225 },
	{ year: 2023, games: 126.8, ingame: 75.2, gifts: 21.9, tx: 284 },
	{ year: 2024, games: 118.7, ingame: 64.2, gifts: 23.3, tx: 319 },
	{ year: 2025, games: 87.0, ingame: 68.7, gifts: 26.1, tx: 202 },
	{ year: 2026, games: 7.4, ingame: 1.7, gifts: 2.0, tx: 39 },
];
const CATS = ['games', 'ingame', 'gifts'];
const ROUND = (n) => Math.round(n * 10) / 10;

// the sums of all the years must be the example the main page shows, or the data is wrong
const sum = (key) => ROUND(YEARS.reduce((s, y) => s + y[key], 0));
const ADDS_UP = sum('games') === 1314.2 && sum('ingame') === 486.7 && sum('gifts') === 161.1
	&& YEARS.reduce((s, y) => s + y.tx, 0) === 1842;

// --- money, in rubles --------------------------------------------------------------------------------
// The example is written in dollars above, but this page shows it in rubles: everything else
// on the Russian page is tenge and rubles, and the ring on its main page says the same total
// in rubles.
//
// The rate is not typed here. The page carries it in a data attribute, and the script that
// fills the prices of the main page puts it there from app.ru.js: so there is one list of
// rates in the whole site, and this page cannot drift from the main one.
const RATE_EL = document.querySelector('[data-rate-usd-rub]');
const RUB = Number(RATE_EL?.dataset.rateUsdRub ?? 0);
const NB = '\u00A0';
const group = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, NB);
// dollars to whole rubles: every sum on the page goes through here, and nowhere else
const rub = (usd) => Math.round(usd * RUB);
// a whole number of rubles as the page shows it: "108 530 ₽"
const money = (rubles) => `${group(String(rubles))}${NB}₽`;
const count = (n) => group(String(n));

// --- the page ----------------------------------------------------------------------------------------
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const donut = document.getElementById('donut');
const totalEl = document.getElementById('demo-total');
const subEl = document.getElementById('demo-sub');
const sinceEl = document.getElementById('demo-since');
const txEl = document.getElementById('demo-tx');
const yearsEl = document.getElementById('years');
const catsEl = document.getElementById('cats');
const segs = CATS.map((cat) => donut.querySelector(`.donut-seg[data-cat="${cat}"]`));
const rows = CATS.map((cat) => catsEl.querySelector(`li[data-cat="${cat}"]`));
const sums = CATS.map((cat) => catsEl.querySelector(`[data-sum="${cat}"]`));
const pcts = CATS.map((cat) => catsEl.querySelector(`[data-pct="${cat}"]`));

// the ring's geometry, read from the stylesheet: the circle is r=80 in a 320-unit box
const R = 80;
const CIRC = 2 * Math.PI * R;
const TRACK = `${CIRC.toFixed(2)}px`;
donut.style.setProperty('--track', TRACK);

// --- the period buttons ------------------------------------------------------------------------------
const currentYear = new Date().getFullYear();
const periods = [{ id: 'all', label: 'За всё время' }, ...YEARS.map((y) => ({ id: String(y.year), label: String(y.year) }))];
// the current year is chosen to begin with, as the plugin does; all time if it is not there
let period = YEARS.some((y) => y.year === currentYear) ? String(currentYear) : 'all';

periods.forEach((p, i) => {
	const b = document.createElement('button');
	b.type = 'button';
	b.textContent = p.label;
	b.dataset.period = p.id;
	b.setAttribute('role', 'tab');
	b.setAttribute('aria-selected', String(p.id === period));
	// the tabs are one stop: the arrow keys move between them, as in any tab list
	b.tabIndex = p.id === period ? 0 : -1;
	yearsEl.appendChild(b);
});
const buttons = Array.from(yearsEl.querySelectorAll('button'));

// --- what is shown for a period ----------------------------------------------------------------------
const catsOf = (id) => {
	if (id === 'all') {
		return { games: sum('games'), ingame: sum('ingame'), gifts: sum('gifts') };
	}
	const y = YEARS.find((row) => String(row.year) === id);
	return y ? { games: y.games, ingame: y.ingame, gifts: y.gifts } : { games: 0, ingame: 0, gifts: 0 };
};
const txOf = (id) => (id === 'all' ? YEARS.reduce((s, y) => s + y.tx, 0) : (YEARS.find((y) => String(y.year) === id)?.tx ?? 0));

let view = { cats: { games: 0, ingame: 0, gifts: 0 }, total: 0 };
let hot = -1; // the category under the pointer, or -1 for none
let anim = 0;

// the number in the middle counts up to its value, in rubles; with reduced motion it is set
function setCentre(rubles, caption, line, countUp) {
	cancelAnimationFrame(anim);
	if (!countUp || REDUCED.matches) {
		totalEl.textContent = money(rubles);
	} else {
		// the count runs in rubles, so what is read back from the middle is rubles too
		const from = Number((totalEl.textContent.replace(/[^0-9]/g, '')) || 0);
		const started = performance.now();
		const tick = (now) => {
			const p = Math.min(1, (now - started) / 700);
			const eased = 1 - Math.pow(1 - p, 3);
			totalEl.textContent = money(Math.round(from + (rubles - from) * eased));
			if (p < 1) {
				anim = requestAnimationFrame(tick);
			}
		};
		anim = requestAnimationFrame(tick);
	}
	subEl.textContent = caption;
	sinceEl.textContent = line;
}

function render(countUp) {
	// the sums shown beside the ring, in whole rubles. The middle shows their total, counted
	// from these very numbers: rounding each row on its own can leave the middle one ruble
	// away from the sum of the rows, and a reader adds the rows up.
	const shown = CATS.map((cat) => rub(view.cats[cat]));
	const shownTotal = shown.reduce((s, v) => s + v, 0);

	// the ring: each arc as long as its share, each starting where the last one ended. The
	// shares are counted from the exact amounts, not from the rounded rows.
	let offset = 0;
	CATS.forEach((cat, i) => {
		const share = view.total > 0 ? view.cats[cat] / view.total : 0;
		// a gap of 3 degrees between the arcs, taken out of each arc
		const len = Math.max(0, (share - 3 / 360) * CIRC);
		segs[i].style.setProperty('--len', `${len.toFixed(2)}px`);
		segs[i].style.strokeDashoffset = `${(-offset * CIRC).toFixed(2)}px`;
		offset += share;
		// the list beside the ring
		pcts[i].textContent = `${Math.round(share * 100)}%`;
		sums[i].textContent = money(shown[i]);
	});
	txEl.textContent = count(txOf(period));

	// the middle: the category under the pointer, or the whole period
	if (hot >= 0) {
		const cat = CATS[hot];
		const names = { games: 'Игры и DLC', ingame: 'Покупки в играх', gifts: 'Подарки' };
		// the third line says only the share: "67%". The longer wording ("67% за период")
		// reached the ring with its ends, the way a wide line does while its middle looks clear
		setCentre(shown[hot], names[cat], `${Math.round((view.cats[cat] / view.total) * 100)}%`, false);
	} else if (period === 'all') {
		setCentre(shownTotal, 'за всё время', `с ${YEARS[0].year} года`, countUp);
	} else {
		setCentre(shownTotal, period, '', countUp);
	}
}

function choose(id, focus) {
	period = id;
	const cats = catsOf(id);
	view = { cats, total: ROUND(cats.games + cats.ingame + cats.gifts) };
	buttons.forEach((b) => {
		const on = b.dataset.period === id;
		b.setAttribute('aria-selected', String(on));
		b.tabIndex = on ? 0 : -1;
		if (on && focus) {
			b.focus();
		}
	});
	hot = -1;
	paintHot();
	render(true);
}

// --- looking at one category ----------------------------------------------------------------------------
function paintHot() {
	segs.forEach((seg, i) => seg.classList.toggle('is-hot', i === hot));
	rows.forEach((row, i) => row.classList.toggle('is-hot', i === hot));
	donut.classList.toggle('has-hot', hot >= 0);
	catsEl.classList.toggle('has-hot', hot >= 0);
}
const look = (i) => {
	if (i === hot) {
		return;
	}
	hot = i;
	paintHot();
	render(false);
};

buttons.forEach((b) => {
	b.addEventListener('click', () => choose(b.dataset.period, false));
	// the tab list is worked with the arrow keys: left and right move, home and end jump
	b.addEventListener('keydown', (event) => {
		const at = buttons.indexOf(b);
		let to = -1;
		if (event.key === 'ArrowRight') to = (at + 1) % buttons.length;
		else if (event.key === 'ArrowLeft') to = (at - 1 + buttons.length) % buttons.length;
		else if (event.key === 'Home') to = 0;
		else if (event.key === 'End') to = buttons.length - 1;
		if (to >= 0) {
			event.preventDefault();
			choose(buttons[to].dataset.period, true);
		}
	});
});

// the ring is one target: the angle under the pointer says which arc is meant
donut.addEventListener('mousemove', (event) => {
	const box = donut.getBoundingClientRect();
	const x = event.clientX - (box.left + box.width / 2);
	const y = event.clientY - (box.top + box.height / 2);
	const dist = Math.hypot(x, y);
	const ring = (box.width / 320) * R;
	if (view.total <= 0 || dist < ring * 0.62 || dist > ring * 1.38) {
		look(-1);
		return;
	}
	// the circles start at 3 o'clock and the first arc is turned to 12 o'clock
	let deg = (Math.atan2(y, x) * 180) / Math.PI + 90;
	if (deg < 0) {
		deg += 360;
	}
	let cursor = 0;
	for (let i = 0; i < CATS.length; i++) {
		cursor += (view.cats[CATS[i]] / view.total) * 360;
		if (deg < cursor) {
			look(i);
			return;
		}
	}
});
donut.addEventListener('mouseleave', () => look(-1));

// the list does the same with the pointer
rows.forEach((row, i) => {
	row.addEventListener('mouseenter', () => look(i));
	row.addEventListener('mouseleave', () => look(-1));
});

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

document.documentElement.classList.add('is-ready');
window.setTimeout(() => {
	const viewportHeight = window.innerHeight;
	document.querySelectorAll('.line__in, [data-intro], [data-intro-stage]').forEach((el) => {
		const box = el.getBoundingClientRect();
		if (box.top < viewportHeight && box.bottom > 0 && Number(getComputedStyle(el).opacity) < 0.05) {
			el.style.transition = 'none';
			el.style.opacity = '1';
			el.style.transform = 'none';
		}
	});
	document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
		const box = el.getBoundingClientRect();
		if (box.top < viewportHeight * 0.92 && box.bottom > 0) {
			el.style.transition = 'none';
			el.style.opacity = '1';
			el.style.transform = 'none';
			el.classList.add('is-in');
		}
	});
}, 2000);

// --- begin ---------------------------------------------------------------------------------------------
if (ADDS_UP) {
	choose(period, false);
} else {
	// the example no longer adds up to what the main page shows: say so, for whoever looks
	totalEl.textContent = '—';
	subEl.textContent = 'примерные данные нужно проверить';
	console.error('beta.ru.js: the years do not add up to the example the main page shows');
}
