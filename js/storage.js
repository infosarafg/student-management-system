// Shared data layer (localStorage)
const DB = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  },
  set(key, data) { localStorage.setItem(key, JSON.stringify(data)); },
  save(key, item) {
    const list = this.get(key);
    const i = list.findIndex(x => x.id === item.id);
    if (i >= 0) list[i] = item;
    else list.push({ ...item, id: Date.now().toString() });
    this.set(key, list);
  },
  remove(key, id) { this.set(key, this.get(key).filter(x => x.id !== id)); }
};

// Each feature registers its render function here
const renderers = [];
const renderAll = () => renderers.forEach(render => render());
let messageTimer;
function showMessage(text, success = false) {
  const box = document.getElementById('message');
  box.textContent = text;
  box.className = success ? 'success' : '';
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => { box.textContent = ''; }, 3500);
}

// Builds a table row safely (textContent prevents HTML injection)
function makeRow(values, actions) {
  const tr = document.createElement('tr');
  values.forEach(v => { tr.insertCell().textContent = v; });
  const cell = tr.insertCell();
  actions.forEach(([label, handler, style]) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.className = style || '';
    btn.onclick = handler;
    cell.appendChild(btn);
  });
  return tr;
}
