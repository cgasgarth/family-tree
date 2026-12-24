const LINES = {
  gasgarth: 'Gasgarth', overman: 'Overman', austin: 'Austin', datz: 'Datz',
  babul: 'Babul', houston: 'Houston', rich: 'Rich', link: 'Link (provisional)',
  spouse: 'Other spouses and their families',
};
const CONFIDENCE = {
  high: 'Confirmed. Records back up this place in the family.',
  medium: 'Likely, but not confirmed. One more record would settle it.',
  low: 'Only a guess so far. No record has confirmed it yet.',
};
const GENERATIONS = ['You', 'Parents', 'Grandparents', 'Great-grandparents', 'Great-great-grandparents'];
const DARK_TEXT_LINES = new Set(['overman', 'link']);

const ROOT = 1;
const CARD_HEIGHT = 64, CARD_GAP = 10, COUPLE_GAP = 8;
const PARTNER_GAP = 8, PARTNER_INDENT = 14, BRANCH_HEIGHT = 40;
const CHART_TOP = 34, OLDER_WIDTH = 30;

const $ = id => document.getElementById(id);
const tree = $('tree'), scroller = $('scroller'), panel = $('person');
const picture = $('big'), searchBox = $('q'), hits = $('hits');
const narrow = matchMedia('(max-width:900px)');

const { people, ancestorIds, relativeIds, spouseAncestorIds, parentsOf, childrenOf, generationOf, anchorOf, pathTo } = family;
const allIds = [...ancestorIds, ...relativeIds];
const siblings = family.siblingsOf(ROOT);
const isAncestor = id => typeof id === 'number';
const parseId = value => /^\d+$/.test(value) ? Number(value) : value;
const otherPartners = id => family.partnersOf(id).filter(partner => isAncestor(partner) !== isAncestor(id));

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = value => String(value).replace(/[&<>"]/g, c => ENTITIES[c]);
const color = id => `--c:var(--${people[id].line})`;
const roleAndYears = id => {
  const { role, years, open } = people[id];
  return [open ? 'Unconfirmed ' + role : role, years].filter(Boolean).join(', ');
};

/* A couple whose two children both appear on the chart is listed once. */
const seen = new Set();
const listedAncestors = ancestorIds.filter(id => {
  const { name, years } = people[id], key = name + years;
  if (years && seen.has(key)) return false;
  seen.add(key);
  return true;
});

/* Chart */

let focus = ROOT, selected = ROOT, drawnWidth = 0;
let lastColumn;
let spots = new Map();

const partnerHeight = id => CARD_HEIGHT + (parentsOf(id).length ? BRANCH_HEIGHT : 0);
const blockHeight = id => otherPartners(id).reduce((sum, partner) => sum + PARTNER_GAP + partnerHeight(partner), CARD_HEIGHT);

function placeCards() {
  spots = new Map();
  let cursor = CHART_TOP;

  function place(id, col) {
    const parents = col < lastColumn ? parentsOf(id) : [];
    parents.forEach(parent => place(parent, col + 1));
    const y = parents.length
      ? Math.round((spots.get(parents[0]).y + spots.get(parents.at(-1)).y) / 2)
      : cursor;
    spots.set(id, { col, y });
    cursor = Math.max(cursor + (parents.length ? COUPLE_GAP : 0), y + blockHeight(id) + CARD_GAP);
  }
  place(focus, 0);

  if (focus === ROOT) {
    const group = [ROOT, ...siblings];
    const height = group.reduce((sum, id) => sum + blockHeight(id) + CARD_GAP, -CARD_GAP);
    let y = Math.max(CHART_TOP, Math.round(spots.get(ROOT).y + (CARD_HEIGHT - height) / 2));
    for (const id of group) {
      spots.set(id, { col: 0, y });
      y += blockHeight(id) + CARD_GAP;
    }
  }
}

function cardHTML(id, x, y, width, extraClass = '', extraStyle = '') {
  const p = people[id];
  const classes = ['card', DARK_TEXT_LINES.has(p.line) && 'dark', p.open && 'open', p.conf === 'low' && 'low', extraClass];
  const status = p.open ? 'Unconfirmed' : p.branch && ({ medium: 'Likely', low: 'Possible' })[p.conf];
  const lastLine = id === ROOT || siblings.includes(id) ? p.role : [p.partnerRole, p.years, status].filter(Boolean).join(', ');
  const label = [p.name, roleAndYears(id), !p.open && status].filter(Boolean).join(', ');
  return `<button class="${classes.filter(Boolean).join(' ')}" data-id="${id}" style="${color(id)};left:${x}px;top:${y}px;width:${width}px;${extraStyle}" aria-label="${esc(label)}">
    <b>${esc(p.given)}</b><span class="last">${esc(p.last)}</span>${lastLine ? `<span>${esc(lastLine)}</span>` : ''}
    ${p.face ? `<img src="records/${p.face}.jpg" alt="">` : ''}</button>`;
}

function partnersHTML(id, x, y, width) {
  const left = x + PARTNER_INDENT, cardWidth = width - PARTNER_INDENT, cardBottom = y + CARD_HEIGHT;
  let top = cardBottom + PARTNER_GAP;
  return otherPartners(id).map(partner => {
    const hasParents = parentsOf(partner).length > 0;
    const card = cardHTML(partner, left, top, cardWidth, hasParents ? 'partner joined' : 'partner',
      `--rise:${top + CARD_HEIGHT / 2 - cardBottom}px`);
    const branch = hasParents ? `<button class="branch" data-focus="${partner}" style="${color(partner)};left:${left}px;top:${top + CARD_HEIGHT}px;width:${cardWidth}px;height:${BRANCH_HEIGHT}px" aria-label="Show the ancestors of ${esc(people[partner].name)}">Show ancestors</button>` : '';
    top += partnerHeight(partner) + PARTNER_GAP;
    return card + branch;
  }).join('');
}

function drawTree() {
  drawnWidth = scroller.clientWidth;
  // Leave enough room for names, connectors and the last column’s arrows.
  const minCardWidth = 190, minGap = 28;
  const fittingColumns = Math.floor((drawnWidth - OLDER_WIDTH - 16 + minGap) / (minCardWidth + minGap));
  lastColumn = Math.max(2, Math.min(fittingColumns - 1, 4));
  placeCards();
  const shown = [...spots.keys()];
  const columns = Math.max(...shown.map(id => spots.get(id).col)) + 1;
  const continued = shown.filter(id => spots.get(id).col === lastColumn && parentsOf(id).length);
  const olderWidth = continued.length ? OLDER_WIDTH : 0;

  const padding = getComputedStyle(scroller);
  const room = drawnWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight) - olderWidth;
  let width = Math.min(220, Math.floor((room - (columns - 1) * 28) / columns));
  if (width < (columns === 2 && !continued.length ? 158 : 186)) width = 190;
  const gap = columns > 1 ? Math.max(28, Math.min(88, Math.floor((room - columns * width) / (columns - 1)))) : 0;
  const left = id => spots.get(id).col * (width + gap);
  const middle = id => spots.get(id).y + CARD_HEIGHT / 2;

  const edges = shown.flatMap(child => parentsOf(child)
    .filter(parent => spots.get(parent)?.col === spots.get(child).col + 1)
    .map(parent => {
      const { open, conf } = people[parent], x = left(child) + width;
      return `<path class="edge${open || conf === 'low' ? ' loose' : ''}" data-link="${child}>${parent}" d="M${x} ${middle(child)}H${x + Math.round(gap / 2)}V${middle(parent)}H${left(parent)}"/>`;
    })).join('');

  const captions = Array.from({ length: columns }, (_, i) => {
    const generation = generationOf(focus) + i;
    const first = !isAncestor(focus) ? 'Married couple' : siblings.length ? 'Your generation' : GENERATIONS[0];
    const name = generation === 0 ? first : GENERATIONS[generation] ?? `${generation - 2}× great-grandparents`;
    return `<p class="gen" style="left:${i * (width + gap)}px">${name}</p>`;
  }).join('');

  const cards = shown.map(id => {
    const x = left(id), { y } = spots.get(id);
    return cardHTML(id, x, y, width) + partnersHTML(id, x, y, width);
  }).join('');

  const older = continued.map(id =>
    `<button class="older" data-focus="${id}" title="Show their ancestors" style="left:${left(id) + width + 6}px;top:${middle(id) - 22}px" aria-label="Show the ancestors of ${esc(people[id].name)}"></button>`).join('');

  tree.style.width = columns * width + (columns - 1) * gap + olderWidth + 'px';
  tree.style.height = Math.max(...shown.map(id => spots.get(id).y + blockHeight(id))) + 8 + 'px';
  tree.innerHTML = `<svg aria-hidden="true">${edges}</svg>${captions}${cards}${older}`;
  $('bar').hidden = focus === ROOT;
  $('where').textContent = parentsOf(focus).length
    ? `Showing ${people[focus].name} and their ancestors.`
    : `Showing ${people[focus].name} and their partner.`;
}

function markSelection() {
  const line = pathTo(selected);
  const links = new Set(siblings.includes(selected)
    ? parentsOf(selected).map(parent => `${selected}>${parent}`)
    : line.slice(1).map((parent, i) => `${line[i]}>${parent}`));
  tree.querySelectorAll('[data-id]').forEach(el => el.setAttribute('aria-pressed', String(parseId(el.dataset.id) === selected)));
  tree.querySelectorAll('.edge').forEach(el => el.classList.toggle('on', links.has(el.dataset.link)));
  tree.querySelectorAll('.edge.on').forEach(el => el.parentNode.append(el));

  const card = tree.querySelector('[aria-pressed=true]'), x = card.offsetLeft - scroller.scrollLeft;
  if (x < 0 || x + card.offsetWidth > scroller.clientWidth) {
    scroller.scrollLeft = card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
  }
}

/* Person panel */

const nameButton = (id, label = people[id].name) => `<button class="go" data-id="${id}">${esc(label)}</button>`;
const paragraphs = list => list.map(text => `<p>${esc(text)}</p>`).join('');
const sourceLinks = sources => sources.map(([title, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>`).join(', ');
const section = (title, body) => body ? `<h3>${title}</h3>${body}` : '';

function photosHTML(photos, extraClass = '') {
  if (!photos.length) return '';
  return `<div class="photos ${extraClass}">${photos.map(([file, caption, kind = '']) =>
    `<button class="${kind}" data-photo="${file}" data-caption="${esc(caption)}" aria-label="Enlarge picture: ${esc(caption)}"><img src="records/${file}.jpg" alt="${esc(caption)}" loading="lazy"></button>`).join('')}</div>`;
}

function pathHTML(person) {
  const path = pathTo(person);
  const items = path.map((id, i) => {
    const label = id === ROOT ? 'You' : people[id].given;
    const married = people[path[i + 1]]?.partnerRole ? ' class="married"' : '';
    return `<li${married}>${id === selected ? `<b>${esc(label)}</b>` : nameButton(id, label)}</li>`;
  });
  return `<ol class="path" aria-label="How you connect to ${esc(people[person].name)}">${items.join('')}</ol>`;
}

function placeHTML(id) {
  if (id === ROOT || siblings.includes(id)) return '';
  return pathHTML(id);
}

function familyHTML(id) {
  const partnerLink = k => {
    const { partnerRole } = people[k];
    return nameButton(k) + (partnerRole ? ` (${esc(partnerRole.toLowerCase())})` : '');
  };
  const row = (one, many, ids, link = k => nameButton(k)) => ids.length
    ? `<div><dt>${ids.length > 1 ? many : one}: </dt><dd>${ids.map(link).join(', ')}</dd></div>` : '';
  const parentLink = k => nameButton(k) + (people[k].open ? ' (unconfirmed)' : '');
  const rows = row('Parent', 'Parents', parentsOf(id), parentLink) + row('Partner', 'Partners', family.partnersOf(id), partnerLink)
    + row(people[id].open ? 'Possible child' : 'Child', 'Children', childrenOf(id)) + row('Sibling', 'Siblings', family.siblingsOf(id));
  return rows && `<dl class="kin">${rows}</dl>`;
}

function proofHTML({ conf, familyConfirmation, next, src }) {
  const evidence = familyConfirmation ?? CONFIDENCE[conf];
  const body = (evidence ? `<p>${esc(evidence)}</p>` : '')
    + (next ? `<p><b>Still to find:</b> ${esc(next)}</p>` : '')
    + (src ? `<p><b>Sources:</b> ${sourceLinks(src)}</p>` : '');
  return body && `<div class="proof">${body}</div>`;
}

const leadHTML = ({ chain, note, src, conf, photos = [] }) => `<div class="lead">
  <b>${conf === 'medium' ? 'Likely match' : 'Research lead'}</b>
  <ol class="chain">${chain.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
  <p>${esc(note)}</p>${photosHTML(photos, 'records')}
  ${src ? `<p>${sourceLinks(src)}</p>` : ''}</div>`;

function personHTML(id) {
  const p = people[id], photos = p.photos ?? [];
  const canClimb = id !== focus && !siblings.includes(id) && parentsOf(id).length > 0 && (spots.get(id)?.col ?? 2) >= 2;
  const events = (p.events ?? []).map(([year, text]) => `<li><b>${esc(year)}</b><span>${esc(text)}</span></li>`).join('');
  return `<button class="btn back" data-up>Back to the chart</button>
    <h2 tabindex="-1">${esc(p.name)}</h2><p class="role">${esc(roleAndYears(id))}</p>${placeHTML(id)}
    ${photosHTML(photos.filter(([, , kind]) => !kind))}
    ${p.story ? `<div class="story">${paragraphs(p.story)}</div>` : ''}
    ${section('Life events', events && `<ol class="events">${events}</ol>`)}
    ${section('Records', photosHTML(photos.filter(([, , kind]) => kind), 'records'))}
    ${section('Family', familyHTML(id))}
    ${canClimb ? `<p><button class="btn" data-focus="${id}">Show their ancestors</button></p>` : ''}
    ${section('How we know', proofHTML(p))}
    ${section('Open questions', (p.leads ?? []).map(leadHTML).join(''))}`;
}

/* Moving around */

const isShown = id => spots.has(id) || otherPartners(id).some(partner => spots.has(partner));

function chartFor(id) {
  const { branch } = people[id], start = branch ? id : anchorOf(id);
  if (generationOf(start) <= lastColumn) return branch ?? ROOT;
  return childrenOf(childrenOf(start)[0])[0];
}

function show(id, addToHistory = true) {
  selected = id;
  if (!isShown(id)) {
    focus = chartFor(id);
    drawTree();
  }
  markSelection();
  panel.style.setProperty('--c', `var(--${people[id].line})`);
  panel.innerHTML = personHTML(id);
  panel.scrollTop = 0;
  if (addToHistory) history.pushState({ focus }, '', id === ROOT ? location.pathname : '#' + people[id].key);
}

function pick(id) {
  show(id);
  if (narrow.matches || panel.getBoundingClientRect().bottom < 100) panel.scrollIntoView({ block: 'start' });
}

function reroot(id) {
  focus = id;
  drawTree();
  show(id);
  if (scroller.getBoundingClientRect().top < 0) scroller.scrollIntoView({ block: 'start' });
}

function showFromHistory() {
  const key = location.hash.slice(1);
  const id = allIds.find(id => people[id].key === key) ?? ROOT;
  const saved = history.state?.focus;
  // A shared link should open on that person's family, even on a small screen.
  focus = people[saved] ? saved : people[id].branch ?? (people[id].partner ? id : ROOT);
  drawTree();
  show(id, false);
}

/* Search: every word must appear somewhere in the person's record. */

const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const searchIndex = [...listedAncestors, ...relativeIds].map(id => {
  const { name, years, role, story = [], events = [], photos = [], leads = [] } = people[id];
  const details = id === ROOT ? [] : [years, role, ...story, ...events.flat()];
  const captions = photos.map(([, caption]) => caption);
  const questions = leads.flatMap(lead => [...lead.chain, lead.note]);
  return { id, name: plain(name), all: plain([name, ...details, ...captions, ...questions].join(' ')) };
});
let activeHit = -1;

function closeHits() {
  hits.hidden = true;
  activeHit = -1;
  searchBox.setAttribute('aria-expanded', 'false');
  searchBox.removeAttribute('aria-activedescendant');
}

function search() {
  const words = plain(searchBox.value).split(/\s+/).filter(Boolean);
  if (!words.length) return closeHits();
  const byName = [], byDetail = [];
  for (const entry of searchIndex) {
    if (words.every(word => entry.name.includes(word))) byName.push(entry);
    else if (words.every(word => entry.all.includes(word))) byDetail.push(entry);
  }
  const found = [...byName, ...byDetail];
  hits.innerHTML = found.map(({ id }, i) => `<li role="option" id="hit${i}" data-id="${id}" aria-selected="false" style="${color(id)}">
    <i class="dot"></i><div><b>${esc(people[id].name)}</b><span>${esc(roleAndYears(id))}</span></div></li>`).join('')
    || '<li class="none">Nobody matches. Try a surname, a place or a job.</li>';
  hits.hidden = false;
  searchBox.setAttribute('aria-expanded', 'true');
  moveHit(0);
}

function moveHit(index) {
  const options = hits.querySelectorAll('[data-id]');
  if (!options.length) {
    activeHit = -1;
    searchBox.removeAttribute('aria-activedescendant');
    return;
  }
  activeHit = (index + options.length) % options.length;
  options.forEach((option, i) => option.setAttribute('aria-selected', String(i === activeHit)));
  searchBox.setAttribute('aria-activedescendant', 'hit' + activeHit);
  options[activeHit].scrollIntoView({ block: 'nearest' });
}

function onSearchKey(event) {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    moveHit(activeHit + (event.key === 'ArrowDown' ? 1 : -1));
  } else if (event.key === 'Enter' && activeHit >= 0) {
    const id = parseId($('hit' + activeHit).dataset.id);
    searchBox.value = '';
    closeHits();
    searchBox.blur();
    pick(id);
  } else if (event.key === 'Escape') {
    searchBox.value = '';
    closeHits();
    event.stopPropagation();
  }
}

/* Lists around the chart */

function listEntry(id, detail) {
  return `<li><button data-id="${id}" style="${color(id)}"><i class="dot"></i><div><b>${esc(people[id].name)}</b><span>${esc(detail)}</span></div></button></li>`;
}

function listSection(title, count, entries, hint = '') {
  return `<details><summary>${title} <span>${count}</span></summary>${hint && `<p class="hint">${hint}</p>`}<ul class="cols">${entries.join('')}</ul></details>`;
}

function portraitGallery() {
  const portraits = [...listedAncestors, ...relativeIds].filter(id => people[id].face);
  const cards = portraits.map(id => {
    const { name, face } = people[id];
    return `<button data-id="${id}"><img loading="lazy" src="records/${face}.jpg" alt=""><span>${esc(name)}</span></button>`;
  });
  return `<details><summary>Family portraits <span>${cards.length} people</span></summary>
    <div class="portraits">${cards.join('')}</div></details>`;
}

function drawLists() {
  $('legend').insertAdjacentHTML('afterbegin', Object.entries(LINES)
    .map(([line, name]) => `<li><i class="dot" style="--c:var(--${line})"></i>${name}</li>`).join(''));
  const ancestors = listedAncestors.filter(id => id !== ROOT);
  const siblingsAndSpouses = relativeIds.filter(id => !people[id].branch);
  const questions = allIds.flatMap(id => (people[id].leads ?? []).map(lead => listEntry(id, lead.chain.join(' to '))));
  $('more').innerHTML = portraitGallery()
    + listSection('Your ancestors', ancestors.length + ' people', ancestors.map(id => listEntry(id, roleAndYears(id))))
    + listSection('Siblings and additional spouses', siblingsAndSpouses.length + ' people', siblingsAndSpouses.map(id => listEntry(id, roleAndYears(id))))
    + (spouseAncestorIds.length ? listSection('Ancestors of additional spouses', spouseAncestorIds.length + ' people', spouseAncestorIds.map(id => listEntry(id, roleAndYears(id)))) : '')
    + listSection('Open questions', questions.length + ' possible links to check', questions, 'These might be true, but no record has proved them.');
}

function enlarge({ dataset, classList }) {
  const img = picture.querySelector('img');
  img.src = `records/${dataset.photo}.jpg`;
  img.alt = dataset.caption;
  picture.querySelector('.zoom').classList.toggle('wide', classList.contains('strip'));
  picture.querySelector('p').textContent = dataset.caption;
  picture.showModal();
}

function onClick({ target }) {
  document.querySelectorAll('.key[open]').forEach(key => { if (!key.contains(target)) key.open = false; });
  const photo = target.closest('[data-photo]'), climb = target.closest('[data-focus]'), person = target.closest('[data-id]');
  if (photo) enlarge(photo);
  else if (climb) reroot(parseId(climb.dataset.focus));
  else if (target.closest('[data-up]')) $('chart').scrollIntoView({ block: 'start' });
  else if (person) {
    if (hits.contains(person)) searchBox.value = '';
    closeHits();
    pick(parseId(person.dataset.id));
  } else if (target === picture) picture.close();
  else if (!target.closest('.find')) closeHits();
}

drawLists();
showFromHistory();

searchBox.addEventListener('input', search);
searchBox.addEventListener('focus', search);
searchBox.addEventListener('keydown', onSearchKey);
$('home').addEventListener('click', () => reroot(ROOT));
document.addEventListener('click', onClick);
addEventListener('popstate', showFromHistory);
new ResizeObserver(() => {
  if (scroller.clientWidth === drawnWidth) return;
  drawTree();
  show(selected, false);
}).observe(scroller);
