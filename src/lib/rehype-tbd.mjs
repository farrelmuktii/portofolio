// Wraps unconfirmed content written as [square brackets] in <span class="tbd">,
// so placeholders stay visible until real, checked content replaces them.
const TBD = /\[[^\]\n]{1,400}\]/g;
const SKIP = new Set(['code', 'pre', 'script', 'style']);

function walk(node, parent) {
  if (node.type === 'element' && SKIP.has(node.tagName)) return;
  if (node.type === 'text' && parent && TBD.test(node.value)) {
    TBD.lastIndex = 0;
    const out = [];
    let last = 0;
    for (const m of node.value.matchAll(TBD)) {
      if (m.index > last) out.push({ type: 'text', value: node.value.slice(last, m.index) });
      out.push({
        type: 'element',
        tagName: 'span',
        properties: { className: ['tbd'] },
        children: [{ type: 'text', value: m[0] }],
      });
      last = m.index + m[0].length;
    }
    if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
    const i = parent.children.indexOf(node);
    parent.children.splice(i, 1, ...out);
    return;
  }
  if (node.children) [...node.children].forEach((c) => walk(c, node));
}

export function rehypeTbd() {
  return (tree) => walk(tree, null);
}
