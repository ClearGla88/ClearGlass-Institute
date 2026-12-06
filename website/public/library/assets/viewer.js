import { mountAsset } from './sandbox.js';

const $ = (id) => document.getElementById(id);
const humanize = (value) => typeof value === 'string' ? value.replace(/[_-]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : '';
const route = (id) => `view.html?asset=${encodeURIComponent(id)}`;
const siteBase = new URL('../', import.meta.url);
let currentCatalog = null;

function fail(message) {
  $('viewer-title').textContent = 'Entry unavailable';
  $('load-status').textContent = 'This entry could not be opened.';
  $('viewer-error-message').textContent = message;
  $('viewer-error').hidden = false;
  $('frame-shell').hidden = true;
  document.title = 'Entry unavailable · ClearGlass Institute';
}

function navLink(node, asset) {
  if (asset) { node.href = route(asset.id); node.setAttribute('aria-disabled', 'false'); node.title = asset.title; }
  else { node.removeAttribute('href'); node.setAttribute('aria-disabled', 'true'); node.removeAttribute('title'); }
}

async function start() {
  const response = await fetch(new URL('assets/catalog.json', siteBase));
  if (!response.ok) throw new Error('The collection catalog is unavailable. Return to the library and try again.');
  const catalog = await response.json();
  if (!Array.isArray(catalog.assets) || !Array.isArray(catalog.groups)) throw new Error('The collection catalog could not be read.');
  currentCatalog = catalog;
  const assets = catalog.assets;
  const id = new URLSearchParams(location.search).get('asset');
  const index = assets.findIndex((asset) => asset.id === id);
  if (index < 0) throw new Error(id ? 'This entry is not in the collection. Choose an entry from the library.' : 'Choose an entry from the library to open it here.');
  const asset = assets[index];
  const group = catalog.groups.find((item) => item.id === asset.group);
  document.title = `${asset.title} · ClearGlass Institute`;
  $('viewer-title').textContent = asset.title;
  $('viewer-summary').textContent = typeof asset.summary === 'string' ? asset.summary : '';
  $('viewer-group').textContent = group?.label || humanize(asset.group);
  $('viewer-status').textContent = humanize(asset.status) || 'See source context';
  $('viewer-kind').textContent = humanize(asset.kind) || 'Collection entry';
  $('entry-position').textContent = `${index + 1} of ${assets.length}`;
  $('asset-frame').title = asset.title;
  navLink($('previous-entry'), assets[index - 1]);
  navLink($('next-entry'), assets[index + 1]);

  const byId = new Map(assets.map((entry) => [entry.id, entry]));
  const related = Array.isArray(asset.related) ? [...new Set(asset.related)].map((key) => byId.get(key)).filter(Boolean) : [];
  for (const entry of related.slice(0, 9)) {
    const link = document.createElement('a'); link.className = 'related-card'; link.href = route(entry.id);
    const title = document.createElement('strong'); title.textContent = entry.title;
    const status = document.createElement('span'); status.textContent = humanize(entry.status) || humanize(entry.kind);
    link.append(title, status); $('related-entries').append(link);
  }
  $('related-empty').hidden = related.length > 0;
  try { localStorage.setItem('clearglass-library-selection', asset.id); } catch { /* Navigation works without storage. */ }
  const iframe = $('asset-frame');
  const mounted = await mountAsset(iframe, asset, siteBase);
  if (asset.kind === 'reference' && mounted?.mode === 'reference') {
    const expected = new URL(asset.path, siteBase);
    const source = new URL(mounted.sourceURL);
    if (!['http:', 'https:'].includes(source.protocol) || source.origin !== siteBase.origin ||
        !source.pathname.startsWith(siteBase.pathname) || source.href !== expected.href ||
        source.username || source.password || !currentCatalog.assets.some((entry) => entry.id === asset.id)) {
      throw new Error('The reference download is outside this education library.');
    }
    const download = document.createElement('a');
    download.id = 'download-reference';
    download.className = 'primary-link';
    download.href = source.href;
    download.download = `${asset.id}.txt`;
    download.textContent = 'Download reference';
    $('load-status').parentElement.append(download);
  }
  $('load-status').textContent = `${mounted?.mode === 'reference' ? 'Reference ready.' : 'Entry ready.'} External services are unconfigured. Changes reset on reload.`;
}

window.addEventListener('message', (event) => {
  if (event.source !== $('asset-frame').contentWindow || event.data?.type !== 'clearglass:navigate') return;
  const id = event.data.assetId;
  if (typeof id !== 'string' || !currentCatalog?.assets.some((asset) => asset.id === id)) return;
  location.assign(route(id));
});

start().catch((error) => fail(error instanceof Error ? error.message : 'Please return to the library and try again.'));
