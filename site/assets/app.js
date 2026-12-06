const $ = (id) => document.getElementById(id);
const text = (value) => typeof value === 'string' ? value : '';
const humanize = (value) => text(value).replace(/[_-]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
const color = (value, fallback = '#57d8ef') => /^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(value || '') ? value : fallback;
const route = (id) => `view.html?asset=${encodeURIComponent(id)}`;
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Selection still works without storage. */ } },
};

class ConnectionMap {
  constructor(canvas, stage, onSelect, onOpen) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.stage = stage;
    this.onSelect = onSelect;
    this.onOpen = onOpen;
    this.nodes = [];
    this.edges = [];
    this.positions = new Map();
    this.zoom = 1;
    this.pan = { x: 0, y: 0 };
    this.selected = null;
    this.hover = null;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.pointer = null;
    this.frame = null;
    this.ticks = 0;
    this.resize = this.resize.bind(this);
    if (typeof ResizeObserver === 'function') {
      this.observer = new ResizeObserver(this.resize);
      this.observer.observe(stage);
    } else {
      window.addEventListener('resize', this.resize);
    }
    canvas.addEventListener('pointerdown', (event) => this.pointerDown(event));
    canvas.addEventListener('pointermove', (event) => this.pointerMove(event));
    canvas.addEventListener('pointerup', (event) => this.pointerUp(event));
    canvas.addEventListener('pointercancel', () => { this.pointer = null; });
    canvas.addEventListener('pointerleave', () => { if (!this.pointer) { this.hover = null; this.draw(); } });
    canvas.addEventListener('dblclick', (event) => { const node = this.hit(event); if (node) this.onOpen(node.asset); });
    canvas.addEventListener('wheel', (event) => {
      event.preventDefault();
      this.setZoom(this.zoom * (event.deltaY < 0 ? 1.1 : 0.9));
    }, { passive: false });
    canvas.addEventListener('keydown', (event) => this.keyDown(event));
    this.resize();
  }

  resize() {
    const bounds = this.stage.getBoundingClientRect();
    this.width = Math.max(1, bounds.width);
    this.height = Math.max(1, bounds.height);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    this.ratio = ratio;
    this.draw();
  }

  setData(assets, connections, groups) {
    cancelAnimationFrame(this.frame);
    const groupIds = groups.map((group) => group.id);
    const groupColors = new Map(groups.map((group, index) => [group.id, color(group.color, ['#57d8ef', '#ff6f85', '#83e6b3'][index % 3])]));
    this.nodes = assets.map((asset, index) => {
      let point = this.positions.get(asset.id);
      const groupIndex = Math.max(0, groupIds.indexOf(asset.group));
      const groupAngle = groupIndex / Math.max(1, groups.length) * Math.PI * 2 - Math.PI / 2;
      const seed = [...asset.id].reduce((sum, letter) => ((sum * 31) + letter.charCodeAt(0)) >>> 0, 7);
      const angle = (seed % 360) * Math.PI / 180;
      const radius = 30 + seed % 70;
      if (!point) point = { x: Math.cos(groupAngle) * 150 + Math.cos(angle) * radius, y: Math.sin(groupAngle) * 120 + Math.sin(angle) * radius };
      const node = { asset, x: point.x, y: point.y, vx: 0, vy: 0, color: groupColors.get(asset.group) || '#57d8ef', groupAngle, index };
      this.positions.set(asset.id, node);
      return node;
    });
    const byId = new Map(this.nodes.map((node) => [node.asset.id, node]));
    this.edges = connections.filter((edge) => byId.has(edge.from) && byId.has(edge.to)).map((edge) => ({ ...edge, source: byId.get(edge.from), target: byId.get(edge.to) }));
    this.hover = null;
    this.ticks = 0;
    for (let i = 0; i < 90; i += 1) this.step();
    this.fit();
    if (!this.reducedMotion) this.animate();
    else this.draw();
  }

  step() {
    const nodes = this.nodes;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        const distance = Math.max(12, Math.hypot(dx, dy));
        if (!dx && !dy) { dx = 1; dy = 1; }
        const force = Math.min(2.4, 1450 / (distance * distance));
        a.vx += dx / distance * force;
        a.vy += dy / distance * force;
        b.vx -= dx / distance * force;
        b.vy -= dy / distance * force;
      }
    }
    for (const edge of this.edges) {
      const dx = edge.target.x - edge.source.x;
      const dy = edge.target.y - edge.source.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const force = (distance - (edge.type === 'reference' ? 75 : 100)) * 0.0018;
      edge.source.vx += dx / distance * force;
      edge.source.vy += dy / distance * force;
      edge.target.vx -= dx / distance * force;
      edge.target.vy -= dy / distance * force;
    }
    for (const node of nodes) {
      node.vx += (Math.cos(node.groupAngle) * 135 - node.x) * 0.0009 - node.x * 0.0006;
      node.vy += (Math.sin(node.groupAngle) * 100 - node.y) * 0.0009 - node.y * 0.0006;
      node.vx *= 0.78;
      node.vy *= 0.78;
      node.x += node.vx;
      node.y += node.vy;
    }
  }

  animate() {
    this.step();
    this.draw();
    this.ticks += 1;
    if (this.ticks < 85) this.frame = requestAnimationFrame(() => this.animate());
  }

  fit() {
    if (!this.nodes.length) { this.pan = { x: 0, y: 0 }; this.draw(); return; }
    const xs = this.nodes.map((node) => node.x);
    const ys = this.nodes.map((node) => node.y);
    const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
    this.zoom = Math.min(1.4, Math.max(0.35, Math.min((this.width - 90) / Math.max(120, right - left), (this.height - 75) / Math.max(100, bottom - top))));
    this.pan = { x: -(left + right) / 2 * this.zoom, y: -(top + bottom) / 2 * this.zoom };
    this.draw();
  }

  setZoom(zoom) {
    const next = Math.min(3.5, Math.max(0.25, zoom));
    const ratio = next / this.zoom;
    this.pan.x *= ratio;
    this.pan.y *= ratio;
    this.zoom = next;
    this.draw();
  }

  select(id) { this.selected = id; this.draw(); }

  draw() {
    const context = this.context;
    if (!context || !this.width) return;
    context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    context.clearRect(0, 0, this.width, this.height);
    context.save();
    context.translate(this.width / 2 + this.pan.x, this.height / 2 + this.pan.y);
    context.scale(this.zoom, this.zoom);
    for (const edge of this.edges) {
      const active = edge.from === this.selected || edge.to === this.selected;
      context.beginPath();
      context.moveTo(edge.source.x, edge.source.y);
      context.lineTo(edge.target.x, edge.target.y);
      context.strokeStyle = active ? (edge.type === 'reference' ? '#57d8efaa' : '#8298b27a') : (edge.type === 'reference' ? '#57d8ef3c' : '#53678135');
      context.lineWidth = (active ? 1.4 : 0.8) / this.zoom;
      context.setLineDash(edge.type === 'reference' ? [] : [3 / this.zoom, 4 / this.zoom]);
      context.stroke();
    }
    context.setLineDash([]);
    for (const node of this.nodes) {
      const active = node.asset.id === this.selected;
      const hovered = node.asset.id === this.hover;
      const radius = (active ? 7.5 : hovered ? 6 : 4.2) / this.zoom;
      if (active || hovered) {
        context.beginPath(); context.arc(node.x, node.y, radius + 6 / this.zoom, 0, Math.PI * 2);
        context.fillStyle = `${node.color}18`; context.fill();
        context.strokeStyle = `${node.color}77`; context.lineWidth = 1 / this.zoom; context.stroke();
      }
      context.beginPath(); context.arc(node.x, node.y, radius, 0, Math.PI * 2);
      context.fillStyle = node.color; context.globalAlpha = active || hovered ? 1 : 0.78; context.fill(); context.globalAlpha = 1;
      if (active || hovered || this.nodes.length <= 14) {
        const label = node.asset.title.length > 38 ? `${node.asset.title.slice(0, 36)}…` : node.asset.title;
        context.font = `${(active ? 11 : 9) / this.zoom}px system-ui, sans-serif`;
        context.textAlign = 'center';
        const y = node.y + radius + 16 / this.zoom;
        const width = context.measureText(label).width;
        context.fillStyle = '#0b121ee8'; context.fillRect(node.x - width / 2 - 5 / this.zoom, y - 10 / this.zoom, width + 10 / this.zoom, 15 / this.zoom);
        context.fillStyle = active ? '#eef3fa' : '#9aadc3'; context.fillText(label, node.x, y);
      }
    }
    context.restore();
  }

  position(event) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left - this.width / 2 - this.pan.x) / this.zoom, y: (event.clientY - rect.top - this.height / 2 - this.pan.y) / this.zoom };
  }

  hit(event) {
    const point = this.position(event);
    return this.nodes.reduce((nearest, node) => {
      const distance = Math.hypot(point.x - node.x, point.y - node.y);
      return distance < Math.max(11, 14 / this.zoom) && (!nearest || distance < nearest.distance) ? { ...node, distance } : nearest;
    }, null);
  }

  pointerDown(event) {
    if (event.button !== 0) return;
    this.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, panX: this.pan.x, panY: this.pan.y, moved: false };
    this.canvas.setPointerCapture(event.pointerId);
  }

  pointerMove(event) {
    if (this.pointer) {
      const dx = event.clientX - this.pointer.x, dy = event.clientY - this.pointer.y;
      if (Math.hypot(dx, dy) > 4) this.pointer.moved = true;
      if (this.pointer.moved) { this.pan.x = this.pointer.panX + dx; this.pan.y = this.pointer.panY + dy; this.draw(); }
    } else {
      const node = this.hit(event);
      const id = node?.asset.id || null;
      if (id !== this.hover) { this.hover = id; this.canvas.style.cursor = id ? 'pointer' : 'grab'; this.draw(); }
    }
  }

  pointerUp(event) {
    if (!this.pointer) return;
    const moved = this.pointer.moved;
    this.pointer = null;
    if (this.canvas.hasPointerCapture(event.pointerId)) this.canvas.releasePointerCapture(event.pointerId);
    if (!moved) { const node = this.hit(event); if (node) this.onSelect(node.asset.id); }
  }

  keyDown(event) {
    if (!this.nodes.length) return;
    let index = this.nodes.findIndex((node) => node.asset.id === this.selected);
    if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = this.nodes.length - 1;
      else index = (index + (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1) + this.nodes.length) % this.nodes.length;
      this.onSelect(this.nodes[index].asset.id);
    } else if (event.key === 'Enter' && index >= 0) { event.preventDefault(); this.onOpen(this.nodes[index].asset); }
    else if (event.key === '+' || event.key === '=') { event.preventDefault(); this.setZoom(this.zoom * 1.2); }
    else if (event.key === '-') { event.preventDefault(); this.setZoom(this.zoom / 1.2); }
  }
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

async function start() {
  const response = await fetch(new URL('catalog.json', import.meta.url));
  if (!response.ok) throw new Error('The collection catalog is unavailable. Please try again later.');
  const catalog = await response.json();
  if (!Array.isArray(catalog.assets) || !Array.isArray(catalog.groups) || !Array.isArray(catalog.connections)) throw new Error('The collection catalog could not be read.');
  const assets = catalog.assets.filter((asset) => asset && typeof asset.id === 'string' && typeof asset.title === 'string');
  const groups = catalog.groups;
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  const byGroup = new Map(groups.map((group, index) => [group.id, { ...group, color: color(group.color, ['#57d8ef', '#ff6f85', '#83e6b3'][index % 3]) }]));
  const connections = catalog.connections.filter((edge) => byId.has(edge.from) && byId.has(edge.to));
  let activeGroup = 'all';
  let query = '';
  let visible = assets;
  let selectedId = new URLSearchParams(location.search).get('asset') || storage.get('clearglass-library-selection');
  if (!byId.has(selectedId)) selectedId = assets.find((asset) => asset.id === 'clearglass-platform')?.id || assets[0]?.id;
  const graph = new ConnectionMap($('graph'), $('graph-stage'), (id) => select(id), (asset) => { location.href = route(asset.id); });
  $('asset-count').textContent = String(assets.length);

  const filterFragment = document.createDocumentFragment();
  for (const group of [{ id: 'all', label: 'All entries' }, ...groups]) {
    const button = element('button', 'filter-button');
    button.type = 'button';
    button.dataset.group = group.id;
    button.setAttribute('aria-pressed', String(group.id === activeGroup));
    if (group.id !== 'all') { const dot = element('span', 'group-dot'); dot.setAttribute('aria-hidden', 'true'); dot.style.setProperty('--group-color', byGroup.get(group.id).color); button.append(dot); }
    button.append(element('span', '', text(group.label) || humanize(group.id)), element('span', 'filter-count', String(group.id === 'all' ? assets.length : assets.filter((asset) => asset.group === group.id).length)));
    button.addEventListener('click', () => { activeGroup = group.id; update(); });
    filterFragment.append(button);
  }
  $('group-filters').replaceChildren(filterFragment);

  function related(asset) {
    return Array.isArray(asset.related) ? [...new Set(asset.related)].map((id) => byId.get(id)).filter(Boolean) : [];
  }

  function select(id, announce = true) {
    const asset = byId.get(id);
    if (!asset) return;
    selectedId = id;
    storage.set('clearglass-library-selection', id);
    graph.select(id);
    const group = byGroup.get(asset.group);
    const panel = $('selection');
    panel.replaceChildren();
    panel.append(element('p', 'eyebrow quiet', 'Selected entry'));
    const category = element('p', 'selection-category');
    category.style.setProperty('--group-color', group?.color || '#57d8ef');
    category.append(element('span', 'group-dot'), document.createTextNode(group?.label || humanize(asset.group)));
    panel.append(category);
    const title = element('h3', '', asset.title); title.id = 'selection-title'; panel.append(title);
    panel.append(element('p', 'selection-summary', text(asset.summary) || 'Open this entry to explore its content and source context.'));
    const status = element('p', 'selection-status'); status.append(element('span', '', 'Source status'), element('span', '', humanize(asset.status) || 'See entry')); panel.append(status);
    const open = element('a', 'primary-link'); open.href = route(asset.id); open.append(document.createTextNode('Open entry'), element('span', '', '↗')); panel.append(open);
    const links = related(asset).slice(0, 4);
    if (links.length) {
      const section = element('div', 'selection-related'); section.append(element('h4', '', 'Related connections'));
      for (const entry of links) { const link = element('a', '', entry.title); link.href = route(entry.id); section.append(link); }
      panel.append(section);
    }
    for (const card of $('asset-list').children) card.classList.toggle('is-selected', card.dataset.assetId === id);
    if (announce) $('results-status').textContent = `${visible.length} of ${assets.length} entries shown. Selected ${asset.title}.`;
  }

  function renderList() {
    const fragment = document.createDocumentFragment();
    for (const asset of visible) {
      const group = byGroup.get(asset.group);
      const card = element('article', `asset-card${asset.id === selectedId ? ' is-selected' : ''}`); card.dataset.assetId = asset.id;
      const top = element('div', 'card-topline');
      const category = element('p', 'card-category');
      const dot = element('span', 'group-dot'); dot.setAttribute('aria-hidden', 'true'); dot.style.setProperty('--group-color', group?.color || '#57d8ef');
      category.append(dot, document.createTextNode(group?.label || humanize(asset.group)));
      const locate = element('button', 'locate-button', '⌖'); locate.type = 'button'; locate.setAttribute('aria-label', `Locate ${asset.title} in the graph`);
      locate.addEventListener('click', () => { select(asset.id); $('explore').scrollIntoView({ behavior: graph.reducedMotion ? 'auto' : 'smooth', block: 'start' }); $('graph').focus({ preventScroll: true }); });
      top.append(category, locate); card.append(top);
      const heading = element('h3'); const link = element('a', '', asset.title); link.href = route(asset.id); heading.append(link); card.append(heading);
      card.append(element('p', 'card-summary', text(asset.summary) || 'Explore this collection entry and its related work.'));
      const footer = element('div', 'card-footer'); const count = related(asset).length;
      footer.append(element('span', 'card-status', humanize(asset.status) || humanize(asset.kind)), element('span', '', `${count} connection${count === 1 ? '' : 's'}`)); card.append(footer); fragment.append(card);
    }
    $('asset-list').replaceChildren(fragment);
    $('list-count').textContent = `${visible.length} ${visible.length === 1 ? 'entry' : 'entries'}`;
    $('list-empty').hidden = visible.length > 0;
  }

  function update() {
    visible = assets.filter((asset) => {
      const matchesGroup = activeGroup === 'all' || asset.group === activeGroup;
      const topics = Array.isArray(asset.topics) ? asset.topics : [];
      const searchFields = [asset.title, asset.originalName, asset.summary, byGroup.get(asset.group)?.label, ...topics];
      return matchesGroup && (!query || searchFields.some((value) => text(value).toLocaleLowerCase().includes(query)));
    });
    for (const button of $('group-filters').children) button.setAttribute('aria-pressed', String(button.dataset.group === activeGroup));
    if (!visible.some((asset) => asset.id === selectedId) && visible.length) selectedId = visible[0].id;
    renderList();
    graph.setData(visible, connections, groups);
    $('graph-empty').hidden = visible.length > 0;
    if (visible.length) { select(selectedId, false); }
    else { graph.select(null); $('selection').replaceChildren(element('p', 'eyebrow quiet', 'Selected entry')); const emptyTitle = element('h3', '', 'No matching entries'); emptyTitle.id = 'selection-title'; $('selection').append(emptyTitle, element('p', 'selection-summary', 'Try another search or choose a different category.')); }
    $('results-status').textContent = `${visible.length} of ${assets.length} entries shown${activeGroup !== 'all' ? ` in ${byGroup.get(activeGroup)?.label || activeGroup}` : ''}.`;
  }

  $('search').addEventListener('input', (event) => { query = event.target.value.trim().toLocaleLowerCase(); update(); });
  $('zoom-in').addEventListener('click', () => graph.setZoom(graph.zoom * 1.25));
  $('zoom-out').addEventListener('click', () => graph.setZoom(graph.zoom / 1.25));
  $('reset-graph').addEventListener('click', () => graph.fit());
  update();
}

start().catch((error) => {
  $('results-status').textContent = error instanceof Error ? error.message : 'The collection could not be loaded.';
  $('asset-count').textContent = '—';
  $('graph-empty').textContent = 'The catalog could not be loaded.';
  $('graph-empty').hidden = false;
  $('list-empty').textContent = 'The catalog could not be loaded. Please reload or visit the repository.';
  $('list-empty').hidden = false;
});
