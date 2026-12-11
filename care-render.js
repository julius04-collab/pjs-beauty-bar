/* Turns the owner's plain text into safe HTML. Used by /help and by the admin preview.
   Blank line = new paragraph, "- " = bullet, "## " = small heading, **text** = bold. */
window.PJS_RENDER = function (text) {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const out = [];
  let list = null, para = [];
  const flushPara = () => { if (para.length) { out.push('<p>' + para.map(inline).join('<br>') + '</p>'); para = []; } };
  const flushList = () => { if (list) { out.push('<ul>' + list.map((li) => '<li>' + inline(li) + '</li>').join('') + '</ul>'); list = null; } };
  String(text || '').replace(/\r/g, '').split('\n').forEach((raw) => {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); return; }
    if (/^##\s+/.test(line)) { flushPara(); flushList(); out.push('<h3>' + inline(line.replace(/^##\s+/, '')) + '</h3>'); return; }
    if (/^[-•*]\s+/.test(line)) { flushPara(); (list = list || []).push(line.replace(/^[-•*]\s+/, '')); return; }
    flushList(); para.push(line);
  });
  flushPara(); flushList();
  return out.join('');
};
