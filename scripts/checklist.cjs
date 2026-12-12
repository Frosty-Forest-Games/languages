// The new-language checklist (docs/00-APP-PLAN.md §15) in a phone-sized browser, for one or more
// languages. First `npm run build` and `npx vite preview --port 4177`, then:
//   npm run checklist -- sv no da        (no languages given = all of them)
// Needs Playwright's browser once: `npx playwright install chromium-headless-shell`.
// B=<address> tests another copy (e.g. the live app); SHOTS=<folder> keeps screenshots; V=1 shows every check.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const B = process.env.B || 'http://localhost:4177/';
const ROOT = path.join(__dirname, '../data/');
const SHOTS = process.env.SHOTS || fs.mkdtempSync(path.join(os.tmpdir(), 'checklist-'));
const shared = JSON.parse(fs.readFileSync(ROOT + '_shared/categories.json', 'utf8'));
let fails = 0;
const ok = (cond, msg) => { if (!cond || process.env.V) console.log((cond ? 'OK   ' : 'FAIL ') + msg); if (!cond) fails++; };

async function checkLang(browser, lang) {
  const cfg = JSON.parse(fs.readFileSync(`${ROOT}${lang}/config.json`, 'utf8'));
  const ctx = await browser.newContext({ ...devices['Pixel 7'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('dialog', (d) => d.accept());
  const open = async (hash) => { await page.goto(B + hash); await page.waitForTimeout(450); };
  const clear = () => page.evaluate(() => document.querySelectorAll('.toast').forEach((t) => t.remove()));
  const click = async (sel) => { await clear(); await page.locator(sel).first().click(); await page.waitForTimeout(220); };
  const label = () => page.locator('.progress-label').first().innerText().catch(() => '');
  const store = (k) => page.evaluate((k) => JSON.parse(localStorage.getItem('cards.' + k) || 'null'), k);
  const quiz = cfg.quiz !== false;
  let n0 = 0;
  const count = () => n0++;

  await open(`#/${lang}/${cfg.sections[0].id}`);
  const tabs = await page.locator('.tab-name').allInnerTexts();
  ok(tabs.includes('My packs') && tabs.at(-1) === 'Archive', `${lang} tabs: ${tabs.join(', ')}`);
  await page.screenshot({ path: `${SHOTS}/15-${lang}-home.png` });

  for (const s of cfg.sections) {
    // ---- the start row on every kind of deck
    const own = s.categories ?? [];
    const base = s.sharedCategories ? shared[s.sharedCategories] ?? [] : [];
    const cats = [...base.map((c) => own.find((o) => o.id === c.id) ?? c), ...own.filter((o) => !base.some((b) => b.id === o.id))];
    const keys = [s.layout === 'reading' ? 'all' : 'random'];
    if (s.learnFirst) keys.push('lf', ...(s.learnFirst.decks[0] ? [`lf.${s.learnFirst.decks[0].id}`] : []));
    for (const c of cats) { keys.push(`cat.${c.id}`); for (const d of c.subdecks ?? []) keys.push(`cat.${d.id}`); }
    let decks = 0;
    for (const key of keys) {
      await open(`#/${lang}/${s.id}/deck/${key}`);
      if (!page.url().includes('/deck/')) continue; // not a deck here
      if (await page.locator('.empty-state:has-text("No cards here yet")').count()) continue;
      decks++;
      const row = (await page.locator('.start-row').innerText().catch(() => '')).replace(/\s+/g, ' ');
      const practice = /numbers-practice(-\d+-\d+)?$/.test(key); // incl. a range deck such as numbers-practice-50-99
      ok(practice ? /In order Random|In order New numbers/.test(row) && !/only/.test(row) : /In order Random only \(\d+\)/.test(row), `${lang}/${s.id}/${key} start row: ${row}`);
      if (!practice && decks <= 40) {
        const cls = await page.locator('.card').first().getAttribute('class').catch(() => null);
        ok(cls && (await page.locator('[aria-label="Star this card"]').count()) === 1 && (await page.locator('[aria-label="Add to a pack"]').count()) === 1, `${lang}/${s.id}/${key}: ☆ 📌 on the ${cls} card`);
      }
      count();
    }
    ok(decks > 0, `${lang}/${s.id}: ${decks} decks with the start row`);

    // ---- every button, in Learn, Test and Quiz, on this section's cards
    await open(`#/${lang}/${s.id}/deck/${keys[0]}`);
    for (const l of ['Previous card', 'Star this card', 'Add to a pack', 'Archive this card']) {
      const bb = await page.locator(`[aria-label="${l}"]`).first().boundingBox();
      ok(bb && bb.width >= 44 && bb.height >= 44, `${lang}/${s.id} ${l} ${bb && Math.round(bb.width)}`);
    }
    const kind = (await page.locator('.card').first().getAttribute('class')).split(' ')[1];
    await page.locator('.segmented button:has-text("Test")').click(); await page.waitForTimeout(200);
    ok(await page.locator('.card.front').count() === 1 && await page.locator('[aria-label="Star this card"]').count() === 1, `${lang}/${s.id} Test front (${kind}) has ☆`);
    if (quiz) {
      await page.locator('.segmented button:has-text("Quiz")').click(); await page.waitForTimeout(300);
      const opts = await page.locator('.option').count();
      ok(opts < 2 || await page.locator('.controls [aria-label="Star this card"], .controls [aria-label="Starred: tap to unstar"]').count() === 1, `${lang}/${s.id} Quiz has ☆ (${opts} options)`);
    } else ok(await page.locator('.segmented button.later').count() === 1, `${lang} Quiz greyed out`);
    await page.locator('.segmented button:has-text("Learn")').click(); await page.waitForTimeout(200);
    // star it, then pack it (one pack for the whole language)
    await click('[aria-label="Star this card"]');
    ok(await page.locator('.card.is-starred .star-badge').count() === 1, `${lang}/${s.id} starred ${kind} card highlighted`);
    await click('[aria-label="Add to a pack"]');
    if (await page.locator('.pack-check').count()) await page.locator('.pack-check input').first().check();
    else await page.locator('.sheet .name-form button').click();
    await page.waitForTimeout(200);
    await page.locator('[aria-label="Close"]').click(); await page.waitForTimeout(200);
    ok(await page.locator('.pin-btn.on').count() === 1, `${lang}/${s.id} filled 📌`);
  }

  // ---- the test pack
  const packs = await store(`${lang}.packs`);
  ok(packs.length === 1 && packs[0].name === 'Pack 1' && packs[0].cardIds.length === cfg.sections.length, `${lang} Pack 1 has ${packs[0]?.cardIds.length} cards from ${cfg.sections.length} sections`);
  await open(`#/${lang}/packs`);
  const mine = (await page.locator('.home').innerText()).replace(/\s+/g, ' ');
  ok(/Starred/.test(mine) && /Pack 1/.test(mine), `${lang} My packs: ${mine.slice(0, 120)}`);
  await page.screenshot({ path: `${SHOTS}/15-${lang}-packs.png` });
  await page.locator('.tile-main:has-text("Pack 1")').click(); await page.waitForTimeout(450);
  ok((await label()) === `1 of ${cfg.sections.length}`, `${lang} pack opens: ${await label()}`);
  await click('.start-btn:has-text("Random")');
  await click('.start-btn.star-only');
  ok((await label()) === `1 of ${cfg.sections.length}`, `${lang} ☆ only in the pack: ${await label()}`);
  await click('.start-btn.star-only');
  if (quiz) {
    await page.locator('.segmented button:has-text("Quiz")').click(); await page.waitForTimeout(300);
    ok(await page.locator('.option, .empty-state').count() > 0, `${lang} pack quiz opens`);
    await page.locator('.segmented button:has-text("Learn")').click(); await page.waitForTimeout(200);
  }
  await click('.start-btn:has-text("In order")');
  await click('[aria-label="Archive this card"]');
  ok(/Archived/.test(await page.locator('.card-marks').innerText().catch(() => '')) && await page.locator('[aria-label="Restore this card to your decks"]').count() === 1, `${lang} archived card stays in the pack with 📦`);
  await page.locator('[aria-label^="Edit this pack"]').click(); await page.waitForTimeout(250);
  await page.locator('.sheet .name-form input').fill('Test pack');
  await page.locator('.sheet .name-form button').click(); await page.waitForTimeout(200);
  await page.locator('.remove-btn').last().click(); await page.waitForTimeout(200);
  await page.locator('[aria-label="Close"]').click(); await page.waitForTimeout(450);
  ok((await page.locator('.subbar-title').innerText()).includes('Test pack') && (await label()) === `1 of ${cfg.sections.length - 1}`, `${lang} renamed and ✕: ${await label()}`);
  await open(`#/${lang}/packs`);
  await page.locator('.pack-row:has-text("Test pack") .tile-edit').click(); await page.waitForTimeout(250);
  await page.locator('.sheet .btn.danger').click(); await page.waitForTimeout(450);
  ok(!/Test pack/.test(await page.locator('.home').innerText()) && (await store(`${lang}.starred`)).length === cfg.sections.length, `${lang} pack deleted, stars kept`);
  // unstar everything from the Starred pack: it disappears
  await open(`#/${lang}/packs/deck/starred`);
  for (let i = 0; i < cfg.sections.length; i++) if (await page.locator('[aria-label="Starred: tap to unstar"]').count()) await click('[aria-label="Starred: tap to unstar"]');
  await open(`#/${lang}/packs`);
  ok(!/Starred/.test(await page.locator('.home').innerText()), `${lang} Starred hidden when empty`);

  // ---- variants: an onlyIn card of a hidden variant still shows in a pack, with a note
  if (cfg.variants?.length) {
    const full = cfg.variants.filter((v) => !v.partial).map((v) => v.code);
    const main = full[0];
    let onlyCard;
    for (const dir of fs.readdirSync(`${ROOT}${lang}`)) {
      if (!fs.statSync(`${ROOT}${lang}/${dir}`).isDirectory()) continue;
      for (const f of fs.readdirSync(`${ROOT}${lang}/${dir}`)) {
        const cards = JSON.parse(fs.readFileSync(`${ROOT}${lang}/${dir}/${f}`, 'utf8'));
        onlyCard ??= Array.isArray(cards) ? cards.find((c) => c.onlyIn && !c.onlyIn.includes(main)) : undefined;
      }
    }
    if (onlyCard) {
      await page.evaluate(([lang, main, id]) => {
        localStorage.setItem(`cards.${lang}.settings`, JSON.stringify({ variants: { show: [main], main } }));
        localStorage.setItem(`cards.${lang}.packs`, JSON.stringify([{ id: 'pv', name: 'Variants', cardIds: [id], createdAt: new Date().toISOString() }]));
      }, [lang, main, onlyCard.id]);
      await open(`#/${lang}/packs/deck/pv`);
      const note = await page.locator('.card-marks').innerText().catch(() => '');
      ok(/hidden by your variant settings/.test(note), `${lang} onlyIn ${onlyCard.id} (${onlyCard.onlyIn}) in a pack: ${note}`);
      await page.screenshot({ path: `${SHOTS}/15-${lang}-variant.png` });
    } else console.log(`(${lang}: no onlyIn card outside the main variant)`);
  }
  // ---- 🔗 sister languages (§13): a linked card shows its sisters, and they go when switched off
  if (cfg.sisters) {
    const sisters = fs.readdirSync(ROOT).filter((d) => d !== lang && !d.startsWith('_') && fs.existsSync(`${ROOT}${d}/config.json`)
      && JSON.parse(fs.readFileSync(`${ROOT}${d}/config.json`, 'utf8')).sisters === cfg.sisters);
    await page.evaluate(() => localStorage.removeItem('cards.languages'));
    await open(`#/${lang}/words/deck/cat.numbers-0-20`);
    await click('.start-btn:has-text("In order")');
    const n = await page.locator('button.sister').count();
    ok(n === sisters.length, `${lang} 🔗 shows ${n} of ${sisters.length} sister languages`);
    await page.screenshot({ path: `${SHOTS}/13-${lang}-sisters.png` });
    await page.evaluate((off) => localStorage.setItem('cards.languages', JSON.stringify({ order: [], off })), sisters);
    await open(`#/${lang}/words/deck/cat.numbers-0-20`);
    await click('.start-btn:has-text("In order")');
    ok(await page.locator('.sisters').count() === 0, `${lang} 🔗 hidden with the sister languages switched off`);
    await page.evaluate(() => localStorage.removeItem('cards.languages'));
  }

  // ---- 🔍 search: opens from the top bar on the tab's filter, finds a card without its accents,
  // opens it with all its buttons, and Back keeps the query. Archived cards are found too, with 📦.
  {
    const fold = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ß/g, 'ss');
    const sec = cfg.sections.find((x) => x.id === 'words') ?? cfg.sections[0];
    const files = fs.readdirSync(`${ROOT}${lang}/${sec.id}`).sort();
    const sample = files.flatMap((f) => JSON.parse(fs.readFileSync(`${ROOT}${lang}/${sec.id}/${f}`, 'utf8'))).find((c) => c.text && c.text.length >= 3 && !/[\/(]/.test(c.text));
    await open(`#/${lang}/${sec.id}`);
    await click('.topbar [aria-label="Search"]');
    ok(page.url().endsWith(`#/${lang}/search`) && await page.evaluate(() => document.activeElement?.classList.contains('search-input')), `${lang} 🔍 opens search with the keyboard ready`);
    ok((await page.locator('.search-filters button.on').innerText()) === sec.name, `${lang} search starts on the ${sec.name} filter`);
    const q = fold(sample.text).toUpperCase();
    await page.locator('.search-input').fill(q); await page.waitForTimeout(250);
    const first = await page.locator('.search-item .target').first().innerText().catch(() => '');
    ok(first === sample.text || (await page.locator(`.search-item .target:text-is("${sample.text}")`).count()) > 0, `${lang} search "${q}" finds “${sample.text}” (first: ${first})`);
    await page.screenshot({ path: `${SHOTS}/search-${lang}.png` });
    await page.locator(`.search-item:has(.target:text-is("${sample.text}"))`).first().click(); await page.waitForTimeout(400);
    ok(page.url().includes(`/search/card/`) && await page.locator('.card').count() === 1 && await page.locator('[aria-label="Star this card"], [aria-label="Starred: tap to unstar"]').count() === 1
      && await page.locator('[aria-label="Add to a pack"], [aria-label^="In a pack"]').count() === 1, `${lang} search result opens the card with ☆ 📌 📦`);
    await page.screenshot({ path: `${SHOTS}/search-${lang}-card.png` });
    await click('.subbar [aria-label="Back"]'); await page.waitForTimeout(250);
    ok(page.url().endsWith(`#/${lang}/search`) && (await page.locator('.search-input').inputValue()) === q && await page.locator('.search-item').count() > 0, `${lang} Back keeps the query "${q}"`);
    await page.locator('.search-input').fill('qqzzxxqq'); await page.waitForTimeout(200);
    ok(/No results/.test(await page.locator('.search-results').innerText()), `${lang} search: No results`);
    const archived = (await store(`${lang}.archive`)) ?? [];
    if (archived.length) {
      await page.locator('.search-filters button:has-text("All")').click();
      const card = cfg.sections.flatMap((x) => fs.existsSync(`${ROOT}${lang}/${x.id}`) ? fs.readdirSync(`${ROOT}${lang}/${x.id}`).flatMap((f) => JSON.parse(fs.readFileSync(`${ROOT}${lang}/${x.id}/${f}`, 'utf8'))) : []).find((c) => c.id === archived[0]);
      const t = card && (card.text ?? card.letter ?? card.pattern);
      if (t) {
        await page.locator('.search-input').fill(t); await page.waitForTimeout(250);
        ok(await page.locator('.search-item.is-archived').count() > 0, `${lang} search finds the archived “${t}” with 📦`);
      }
    }
    await click('.subbar [aria-label="Back"]'); await page.waitForTimeout(250);
    ok(page.url().endsWith(`#/${lang}/${sec.id}`), `${lang} Back from search returns to ${sec.name}`);
  }

  // ---- 🙋 About me (§19): the pinned tile, "All about me", Level chips, a 📜 story
  if (cfg.sections.some((s) => (s.categories ?? []).some((c) => c.id === 'about-me'))) {
    await open(`#/${lang}/phrases`);
    ok(await page.locator('.pinned-grid .tile-title:text-is("About me")').count() === 1, `${lang} 🙋 About me is a pinned tile in Phrases`);
    await open(`#/${lang}/phrases/menu/cat.about-me`);
    ok(/All about me/.test(await page.locator('.home').innerText()), `${lang} About me menu starts with "All about me"`);
    await open(`#/${lang}/phrases/deck/cat.me-who`);
    await click('.start-btn:has-text("In order")');
    ok(await page.locator('.level-chip').count() === 4, `${lang} Level chips 1 · 2 · 3 · All`);
    ok(/Level 1/.test(await page.locator('.card').innerText()), `${lang} In order starts at Level 1`);
    await click('.level-chip:text-is("3")');
    ok(await page.locator('.card.story').count() === 1, `${lang} Level 3 shows a 📜 story`);
    await click('.story-sentence');
    ok(await page.locator('.story-panel .pron').count() === 1 && await page.locator('.story-sentence.on').count() === 1, `${lang} a tapped sentence shows its readings`);
    ok(await page.locator('.story-play').count() === 1, `${lang} the story has ▶ Play all`);
    await page.screenshot({ path: `${SHOTS}/19-${lang}-story.png` });
    await click('.level-chip:text-is("All")');
    await open(`#/${lang}/words/deck/cat.about-me`);
    ok(await page.locator('.level-chip').count() === 0, `${lang} About me words: no Level chips (all Level 1)`);
  }

  ok(errors.length === 0, `${lang} no errors ${errors.join(' | ')}`);
  console.log(`${lang}: checked ${n0} decks`);
  await ctx.close();
}

(async () => {
  // Playwright's own browser, or else any headless Chromium already downloaded.
  const browser = await chromium.launch().catch(() => {
    const cache = path.join(os.homedir(), '.cache/ms-playwright');
    const dir = fs.readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().at(-1);
    if (!dir) throw new Error('No browser: run `npx playwright install chromium-headless-shell` once.');
    return chromium.launch({ executablePath: path.join(cache, dir, 'chrome-headless-shell-linux64/chrome-headless-shell') });
  });
  const langs = process.argv.slice(2);
  const all = fs.readdirSync(ROOT).filter((d) => fs.existsSync(`${ROOT}${d}/config.json`));
  for (const lang of langs.length ? langs : all) await checkLang(browser, lang);
  console.log(`Screenshots: ${SHOTS}`);
  console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
  process.exitCode = fails ? 1 : 0;
  await browser.close();
})();
