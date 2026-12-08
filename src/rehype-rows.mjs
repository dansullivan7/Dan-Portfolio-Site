// Turns a case study's Markdown into the two-column row layout.
//  • "---" starts a new row
//  • a row with text + images → side by side (whichever comes first goes on the left)
//  • a row with only images → image grid
//  • a row that is only a "> " quote → coloured principle banner
// Each heading block and image fades up on scroll (class "reveal").

const el = (tagName, className, children = [], extra = {}) => ({
  type: 'element',
  tagName,
  properties: { className: className ? className.split(' ') : undefined, ...extra },
  children,
});
const isWs = (n) => n.type === 'text' && !n.value.trim();
const isEl = (n, tag) => n.type === 'element' && (!tag || n.tagName === tag);
const textOf = (n) => (n.type === 'text' ? n.value : (n.children || []).map(textOf).join(''));

const isMediaPara = (n) =>
  isEl(n, 'p') && n.children.some((c) => isEl(c, 'img')) && n.children.every((c) => isEl(c, 'img') || isWs(c));

function banner(quote) {
  const nodes = [];
  const walk = (n) => (n.children || []).forEach((c) => (isEl(c, 'p') ? walk(c) : nodes.push(c)));
  walk(quote);
  const img = nodes.find((n) => isEl(n, 'img'));
  const strong = nodes.find((n) => isEl(n, 'strong'));
  const rest = nodes.filter((n) => n !== img && n !== strong && !isEl(n, 'br')).map(textOf).join(' ').trim();
  return el('div', 'banner reveal', [
    ...(img ? [el('div', 'banner-art', [img])] : []),
    el('div', 'banner-text', [el('h3', '', strong ? strong.children : []), el('p', '', [{ type: 'text', value: rest }])]),
  ]);
}

function textColumn(nodes) {
  const blocks = [];
  let cur = null;
  for (const n of nodes) {
    if (!cur || isEl(n, 'h2')) blocks.push((cur = el('div', 'block reveal')));
    cur.children.push(n);
  }
  return el('div', 'col col-text', blocks);
}

export default function rehypeRows() {
  return (tree) => {
    const groups = [[]];
    for (const n of tree.children) {
      if (isEl(n, 'hr')) groups.push([]);
      else if (!isWs(n) && n.type !== 'comment') groups[groups.length - 1].push(n);
    }
    tree.children = groups
      .filter((g) => g.length)
      .map((g, i) => {
        const first = i === 0 ? ' first' : '';
        if (g.length === 1 && isEl(g[0], 'blockquote')) return el('section', 'row row-banner' + first, [banner(g[0])]);
        const media = [];
        const text = [];
        let mediaFirst = null;
        for (const n of g) {
          if (isMediaPara(n)) {
            if (mediaFirst === null) mediaFirst = true;
            n.children.filter((c) => isEl(c, 'img')).forEach((img) => media.push(el('figure', 'media reveal', [img])));
          } else {
            if (mediaFirst === null) mediaFirst = false;
            text.push(n);
          }
        }
        if (!text.length) return el('section', 'row row-media' + first, media);
        if (!media.length) return el('section', 'row row-text' + first, [textColumn(text)]);
        const cols = [textColumn(text), el('div', 'col col-media', media)];
        if (mediaFirst) cols.reverse();
        return el('section', `row row-split${mediaFirst ? ' media-left' : ''}${first}`, cols);
      });
  };
}
