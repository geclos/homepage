// Dresses rendered posts: pencil-digit footnote markers and list numbers, a copy
// of each footnote beside the block that cites it (shown on wide screens), and
// hand-drawn quotes.
import { readFileSync } from 'node:fs';

const digits = Array.from({ length: 10 }, (_, n) => {
  const svg = readFileSync(`${process.cwd()}/src/assets/pencil-digits/digit-${n}.svg`, 'utf8');
  const path = svg.match(/<path [^>]*>/)[0];
  const attr = (name) => path.match(new RegExp(` ${name}="([^"]*)"`))[1];
  return { d: attr('d'), strokeWidth: attr('stroke-width'), filter: attr('filter') };
});

const el = (tagName, properties = {}, children = []) => ({
  type: 'element',
  tagName,
  properties,
  children
});

const svg = (className, viewBox, paths) =>
  el(
    'svg',
    { className: [className], viewBox, fill: 'none', stroke: 'currentColor', ariaHidden: 'true' },
    paths.map((path) => el('path', { strokeLinecap: 'round', strokeLinejoin: 'round', ...path }))
  );

const number = (value) =>
  el(
    'span',
    { className: ['pencil-number'], ariaHidden: 'true' },
    [...String(value)].map((n) => svg('pencil-digit', '0 0 12 18', [digits[n]]))
  );

// A number circled by hand.
const marker = (value) =>
  el('span', { className: ['pencil-marker'], ariaHidden: 'true' }, [
    svg('pencil-ring', '0 0 16 14', [
      {
        d: 'M8.6 1.1C12.6 1.2 15.3 3.7 15.2 7S12 13 7.8 12.9.7 10.4.8 7 3.9.9 8.2.9C9 .9 9.8 1.1 10.4 1.4',
        strokeWidth: '1',
        filter: 'url(#gc-pencil-ring)'
      }
    ]),
    number(value)
  ]);

const isElement = (node, tagName) => node.type === 'element' && (!tagName || node.tagName === tagName);

const walk = (node, visit) => {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
};

const find = (node, test) => {
  const found = [];
  walk(node, (child) => isElement(child) && test(child) && found.push(child));
  return found;
};

const isRef = (node) => node.properties.dataFootnoteRef !== undefined;
const isBackref = (node) => node.properties.dataFootnoteBackref !== undefined;
const isNotes = (node) => node.properties.dataFootnotes !== undefined;

// Ties each footnote marker to the word before it, so it never wraps alone.
const keepWithWord = (node) => {
  const children = node.children;
  if (!children || node.properties?.className?.includes('footnote-anchor')) return;
  for (let i = 1; i < children.length; i++) {
    const [before, sup] = [children[i - 1], children[i]];
    if (!isElement(sup, 'sup') || !sup.children.some((child) => isElement(child) && isRef(child))) continue;
    const word = before.type === 'text' && before.value.match(/\S+$/)?.[0];
    if (!word) continue;
    before.value = before.value.slice(0, -word.length);
    children[i] = el('span', { className: ['footnote-anchor'] }, [{ type: 'text', value: word }, sup]);
  }
  children.forEach(keepWithWord);
};

// A footnote's content without its backlinks and ids, led by its marker.
const sidenote = (item, value, href) => {
  const copy = structuredClone(item.children);
  const strip = (nodes) =>
    nodes
      .filter((node) => !(isElement(node) && isBackref(node)))
      .map((node) => {
        if (node.properties) delete node.properties.id;
        if (node.children) node.children = strip(node.children);
        return node;
      });
  const content = strip(copy).filter((node) => node.type !== 'text' || node.value.trim());
  const first = content.find((node) => isElement(node, 'p'));
  if (first) first.children.unshift(marker(value));
  else content.unshift(marker(value));
  return el('div', { className: ['sidenote'], dataNote: href }, content);
};

const footnotes = (tree) => {
  const notes = tree.children.find((node) => isElement(node) && isNotes(node));
  if (!notes) return;

  const items = find(notes, (node) => node.tagName === 'li' && String(node.properties.id).includes('fn-'));
  const numbers = new Map(items.map((item, index) => [`#${item.properties.id}`, index + 1]));
  const placed = new Set();
  let keepAtEnd = false;

  tree.children = tree.children.map((block) => {
    if (block === notes || !isElement(block)) return block;

    const beside = [];
    for (const ref of find(block, isRef)) {
      const href = ref.properties.href;
      const value = numbers.get(href);
      if (!value) continue;
      delete ref.properties.ariaDescribedBy;
      ref.properties.ariaLabel = `Footnote ${value}`;
      ref.children = [marker(value)];
      if (!placed.has(href)) {
        placed.add(href);
        beside.push(sidenote(items[value - 1], value, href));
      }
    }

    keepWithWord(block);

    // Headings keep their own spacing, so their notes stay at the end only.
    if (!beside.length || /^h[1-6]$/.test(block.tagName)) {
      if (beside.length) keepAtEnd = true;
      return block;
    }
    // The notes come first so they can float level with the top of the block.
    return el('div', { className: ['noted'] }, [el('aside', { className: ['sidenotes'] }, beside), block]);
  });

  if (!keepAtEnd && placed.size === items.length) {
    notes.properties.className = [...(notes.properties.className ?? []), 'in-margin'];
  }

  items.forEach((item, index) => item.children.unshift(marker(index + 1)));
  for (const backref of find(notes, isBackref)) {
    backref.children = [
      svg('pencil-return', '0 0 14 12', [{ d: 'M5 3 2 6l3 3M2.5 6H9a3 3 0 0 0 0-6H7.5', strokeWidth: '1.4' }])
    ];
  }
  notes.children.unshift(
    svg('pencil-dash', '0 0 120 6', [
      { d: 'M1 4.4C20 3 44 3.6 62 3.4S94 .8 104 1.4s11 1.8 15 3', strokeWidth: '1.3', filter: 'url(#gc-pencil-ring)' }
    ])
  );
};

const orderedLists = (tree) => {
  const visit = (node) => {
    if (isElement(node) && isNotes(node)) return;
    if (isElement(node, 'ol')) {
      let value = Number(node.properties.start ?? 1);
      node.properties.className = ['pencil-list'];
      node.properties.role = 'list';
      for (const item of node.children.filter((child) => isElement(child, 'li'))) {
        item.children.unshift(number(value++));
      }
    }
    node.children?.forEach(visit);
  };
  visit(tree);
};

const ASIDE = /^\s*\[!aside\]\s*/i;
const DASH = /^\s*(?:—|–|--)\s*/;

// Strips a leading pattern from a paragraph's text; says whether it was there.
const takePrefix = (paragraph, pattern) => {
  const text = paragraph?.children[0];
  if (text?.type !== 'text' || !pattern.test(text.value)) return false;
  text.value = text.value.replace(pattern, '');
  return true;
};

const isBlank = (node) => node.children.every((child) => child.type === 'text' && !child.value.trim());

// A blockquote becomes a figure: hand-drawn marks, the quote, and its source,
// taken from a last paragraph that starts with a dash. `[!aside]` on the first
// line moves it to the side column.
const quote = (node) => {
  const paragraphs = () => node.children.filter((child) => isElement(child, 'p'));
  const aside = takePrefix(paragraphs()[0], ASIDE);
  if (aside && isBlank(paragraphs()[0])) node.children.splice(node.children.indexOf(paragraphs()[0]), 1);

  let source;
  const last = paragraphs().at(-1);
  if (paragraphs().length > 1 && takePrefix(last, DASH)) {
    node.children.splice(node.children.indexOf(last), 1);
    source = el('figcaption', {}, last.children);
  }

  const marks = el(
    'span',
    { className: ['quote-marks'], ariaHidden: 'true' },
    [0, 1].map(() => svg('pencil-digit', '0 0 12 18', [digits[6]]))
  );
  const arrow =
    aside &&
    svg('quote-arrow', '0 0 40 26', [
      { d: 'M2 24C7 13 18 5.5 37 6', strokeWidth: '1.4', filter: 'url(#gc-pencil-ring)' },
      { d: 'M30 1.5 38 6.1 31 12', strokeWidth: '1.4', filter: 'url(#gc-pencil-ring)' }
    ]);

  return el(
    'figure',
    { className: aside ? ['quote', 'quote-aside'] : ['quote'] },
    [marks, arrow, el('blockquote', node.properties, node.children), source].filter(Boolean)
  );
};

const quotes = (node) => {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    quotes(child);
    return isElement(child, 'blockquote') ? quote(child) : child;
  });
};

export default function rehypePencil() {
  return (tree) => {
    quotes(tree);
    orderedLists(tree);
    footnotes(tree);
  };
}
