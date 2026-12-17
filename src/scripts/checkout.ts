// Demo registration, trial and payment. Everything stays in this browser tab (sessionStorage).
// To go live, replace the marked spots with calls to a backend and payment provider.
import { plans, rupiah, terms, trialBonus, type PlanId, type Term } from '../data/site';

type Order = { plan: PlanId; term: Term; start: string; name: string; phone: string; email: string };
type Paid = Order & { method: string; code: string; bonus?: boolean };
type Booking = { name: string; phone: string; date: string; time: string; code: string };

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const load = <T>(key: string): Partial<T> | null => {
  try { return JSON.parse(sessionStorage.getItem(key) ?? 'null'); } catch { return null; }
};
const save = (key: string, value: unknown) => { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ } };
const drop = (key: string) => { try { sessionStorage.removeItem(key); } catch { /* storage blocked */ } };

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ahead = (days: number) => { const d = new Date(); d.setDate(d.getDate() + days); return iso(d); };
const locale = document.documentElement.lang === 'id' ? 'id-ID' : 'en-GB';
const niceDate = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};
const code = () => 'DEMO-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

const ok: Record<string, (v: string) => boolean> = {
  name: (v) => v.trim().length >= 2,
  phone: (v) => /^(\+?62|0)8\d{7,11}$/.test(v.replace(/[\s().-]/g, '')),
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  date: (v) => v >= ahead(0) && v <= ahead(30),
  time: (v) => v !== '',
};

/** Checks one field, shows or clears its message, and reports whether it is valid. */
function check(input: HTMLInputElement | HTMLSelectElement) {
  const rule = input.dataset.rule!;
  const good = ok[rule](input.value);
  const box = document.getElementById(`${input.id}-error`)!;
  box.textContent = good ? '' : input.dataset.error!;
  if (good) input.removeAttribute('aria-invalid');
  else input.setAttribute('aria-invalid', 'true');
  return good;
}
function checkAll(root: ParentNode) {
  const bad = $$<HTMLInputElement>('[data-rule]', root).filter((i) => !check(i));
  bad[0]?.focus();
  return bad.length === 0;
}
const recheck = (root: ParentNode) => $$<HTMLInputElement>('[data-rule]', root).forEach((i) => {
  i.addEventListener('input', () => { if (i.hasAttribute('aria-invalid')) check(i); });
  if (i.type === 'date') { i.min = ahead(0); i.max = ahead(30); }
});
const put = (root: ParentNode, values: Record<string, string>) => {
  for (const [k, v] of Object.entries(values)) $$(`[data-out="${k}"]`, root).forEach((el) => { el.textContent = v; });
};
const isPlan = (v: unknown): v is PlanId => typeof v === 'string' && Object.hasOwn(plans, v);
const isTerm = (v: unknown): v is Term => terms.includes(Number(v) as Term);
const complete = (o: Partial<Order> | null): o is Order =>
  !!o && isPlan(o.plan) && isTerm(o.term) && ok.date(o.start ?? '') && ok.name(o.name ?? '') && ok.phone(o.phone ?? '') && ok.email(o.email ?? '');

/** True while a booked free day is today or still ahead, once per visitor. LIVE: check the booking on the server. */
const bonusDue = () => {
  const b = load<Booking>('ascend-trial');
  return trialBonus.days > 0 && !load<boolean>('ascend-bonus-used') && !!b?.code && (b.date ?? '') >= ahead(0);
};
const showBonus = (on: boolean) => $$('[data-bonus]').forEach((el) => { el.hidden = !on; });

/* Register ---------------------------------------------------------------- */
const reg = document.querySelector<HTMLFormElement>('#register');
if (reg) {
  const names = JSON.parse(reg.dataset.names!) as { plans: Record<string, string>; terms: Record<string, string>; month: string; paid: string };
  const steps = $$('[data-step]', reg);
  const marks = $$('[data-mark]');
  const saved = load<Order>('ascend-order') ?? {};
  const query = new URLSearchParams(location.search);
  const plan = query.get('plan') ?? saved.plan;
  const term = query.get('term') ?? saved.term;
  const field = (n: string) => reg.elements.namedItem(n) as HTMLInputElement & RadioNodeList;

  if (isPlan(plan)) field('plan').value = plan;
  if (isTerm(term)) field('term').value = String(term);
  field('start').value = saved.start && ok.date(saved.start) ? saved.start : ahead(0);
  for (const k of ['name', 'phone', 'email'] as const) if (saved[k]) field(k).value = saved[k]!;
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);

  const read = (): Order => ({
    plan: field('plan').value as PlanId, term: Number(field('term').value) as Term, start: field('start').value,
    name: field('name').value.trim(), phone: field('phone').value.trim(), email: field('email').value.trim(),
  });
  const sync = () => {
    const o = read();
    save('ascend-order', o);
    put(document, {
      plan: names.plans[o.plan], term: names.terms[o.term], total: rupiah(plans[o.plan].price[o.term]),
      start: ok.date(o.start) ? niceDate(o.start) : '', name: o.name, phone: o.phone, email: o.email,
    });
    for (const id of Object.keys(plans) as PlanId[]) put(reg, {
      [`price-${id}`]: `${rupiah(Math.round(plans[id].price[o.term] / o.term / 1000) * 1000)} ${names.month}`,
      [`full-${id}`]: fill(names.paid, { price: rupiah(plans[id].price[o.term]), term: names.terms[o.term] }),
    });
  };
  const show = (move: boolean) => {
    let n = Number(location.hash.replace('#step-', '')) || 1;
    const o = read();
    if (n > 1 && !ok.date(o.start)) n = 1;
    if (n > 2 && !complete(o)) n = 2;
    n = Math.min(Math.max(n, 1), 3);
    steps.forEach((s, i) => { s.hidden = i !== n - 1; });
    marks.forEach((m, i) => { if (i === n - 1) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current'); m.toggleAttribute('data-done', i < n - 1); });
    if (move) { scrollTo({ top: 0 }); $('h2', steps[n - 1]).focus({ preventScroll: true }); }
  };
  const go = (n: number) => { location.hash = `step-${n}`; };

  recheck(reg);
  reg.addEventListener('input', sync);
  addEventListener('hashchange', () => show(true));
  $$('[data-go]', reg).forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
  reg.addEventListener('submit', (e) => {
    e.preventDefault();
    const at = steps.findIndex((s) => !s.hidden);
    if (at < 2) { if (checkAll(steps[at])) go(at + 2); return; }
    const agree = field('agree');
    const box = document.getElementById('agree-error')!;
    box.textContent = agree.checked ? '' : agree.dataset.error!;
    if (!agree.checked) { agree.setAttribute('aria-invalid', 'true'); agree.focus(); return; }
    sync();
    location.href = reg.dataset.next!;
  });
  field('agree').addEventListener('change', () => { field('agree').removeAttribute('aria-invalid'); document.getElementById('agree-error')!.textContent = ''; });
  sync();
  showBonus(bonusDue());
  show(false);
}

/* Payment ----------------------------------------------------------------- */
const pay = document.querySelector<HTMLElement>('#payment');
if (pay) {
  const names = JSON.parse(pay.dataset.names!) as { plans: Record<string, string>; terms: Record<string, string>; methods: Record<string, string>; pay: string; done: string; doneTitle: string };
  const view = (v: string) => $$('[data-view]', pay).forEach((s) => { s.hidden = s.dataset.view !== v; });
  const fillIn = (o: Order) => put(pay, {
    plan: names.plans[o.plan], term: names.terms[o.term], start: niceDate(o.start), name: o.name,
    total: rupiah(plans[o.plan].price[o.term]), pay: fill(names.pay, { price: rupiah(plans[o.plan].price[o.term]) }),
  });
  const receipt = (p: Paid) => {
    fillIn(p);
    showBonus(p.bonus === true);
    put(pay, { method: names.methods[p.method], code: p.code, doneTitle: fill(names.doneTitle, { name: p.name.split(/\s+/)[0] }), done: fill(names.done, { date: niceDate(p.start) }) });
    view('done');
  };
  const order = load<Order>('ascend-order');
  const paid = load<Paid>('ascend-paid');
  if (complete(order)) {
    fillIn(order);
    showBonus(bonusDue());
    view('pay');
    const form = $<HTMLFormElement>('form', pay);
    const box = $('#method-error', form);
    form.addEventListener('change', () => { box.textContent = ''; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const method = new FormData(form).get('method');
      if (typeof method !== 'string') { box.textContent = form.dataset.error!; $<HTMLInputElement>('input', form).focus(); return; }
      // LIVE: create the payment with your provider here and wait for its confirmation.
      const p: Paid = { ...order, method, code: code(), bonus: bonusDue() };
      save('ascend-paid', p);
      if (p.bonus) save('ascend-bonus-used', true);
      drop('ascend-order');
      receipt(p);
      scrollTo({ top: 0 });
      $('[data-view="done"] h1', pay).focus({ preventScroll: true });
    });
  } else if (paid?.code && paid.start && isPlan(paid.plan) && isTerm(paid.term)) receipt(paid as Paid);
  else view('empty');
  $('[data-print]', pay).addEventListener('click', () => print());
}

/* Free trial -------------------------------------------------------------- */
const trial = document.querySelector<HTMLElement>('#trial');
if (trial) {
  const form = $<HTMLFormElement>('form', trial);
  const pass = $('[data-pass]', trial);
  const view = (done: boolean) => { $('[data-form]', trial).hidden = done; pass.hidden = !done; };
  const showPass = (b: Booking) => {
    put(trial, { title: fill(trial.dataset.title!, { name: b.name.split(/\s+/)[0] }), name: b.name, date: niceDate(b.date), time: b.time, code: b.code });
    view(true);
  };
  recheck(form);
  // Today, only times that are still to come can be picked.
  const day = $<HTMLInputElement>('[name="date"]', form), hour = $<HTMLSelectElement>('[name="time"]', form);
  const trimTimes = () => {
    const d = new Date(), now = `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
    for (const o of hour.options) o.disabled = o.value !== '' && day.value === ahead(0) && o.value <= now;
    if (hour.selectedOptions[0]?.disabled) hour.value = '';
  };
  for (const e of ['input', 'change']) day.addEventListener(e, trimTimes);
  trimTimes();
  const old = load<Booking>('ascend-trial');
  if (old?.code && old.name && old.time && ok.date(old.date ?? '')) showPass(old as Booking);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    trimTimes();
    if (!checkAll(form)) return;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k)).trim();
    // LIVE: send the booking to the gym here.
    const b: Booking = { name: get('name'), phone: get('phone'), date: get('date'), time: get('time'), code: code() };
    save('ascend-trial', b);
    // Carry the details over so registering later is quicker.
    save('ascend-order', { ...(load<Order>('ascend-order') ?? {}), name: b.name, phone: b.phone });
    showPass(b);
    scrollTo({ top: 0 });
    $('h1', pass).focus({ preventScroll: true });
  });
  $('[data-again]', trial).addEventListener('click', () => { drop('ascend-trial'); view(false); $<HTMLInputElement>('[name="date"]', form).focus(); });
}
