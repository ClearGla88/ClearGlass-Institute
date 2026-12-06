/** Render reviewed assets without granting them the library's origin or storage. */
const OFFLINE_MESSAGE = 'Isolated offline preview. External services are not connected. Changes stay in this preview and reset on reload. Credential fields are disabled.';

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

function isCredentialField(field) {
  if (!field.matches('input, textarea, select')) return false;
  if (field.type === 'password') return true;
  const labels = Array.from(field.labels || [], label => label.textContent).join(' ');
  const identity = ['id', 'name', 'aria-label', 'autocomplete']
    .map(attribute => field.getAttribute(attribute) || '').join(' ') + ' ' + labels;
  const placeholder = field.getAttribute('placeholder') || '';
  return /api[\s_-]*key|access[\s_-]*key|private[\s_-]*key|token|secret|password|credential|bearer|one-time-code/i.test(identity) ||
    /api[\s_-]*key|(?:demo|free)[\s_-]+key|sk-ant-|sk-proj-|ghp_|paste.{0,25}(?:token|secret|password)/i.test(placeholder);
}

function disableCredential(field) {
  field.value = '';
  field.removeAttribute('value');
  if (field.tagName === 'TEXTAREA') field.textContent = '';
  field.disabled = true;
  field.setAttribute('aria-disabled', 'true');
  field.setAttribute('title', 'Credentials are unavailable in this offline prototype preview.');
}

// This self-contained function executes before any imported script in srcdoc.
function sandboxBootstrap(configuration, credentialField) {
  'use strict';
  const offlineError = () => new DOMException('Network services are unavailable in this offline prototype preview.', 'SecurityError');
  const lock = (object, name, value) => {
    try {
      Object.defineProperty(object, name, { value, configurable: false, writable: false });
    } catch {
      // The CSP remains the network boundary when a browser locks a native API.
    }
  };

  function memoryStorage() {
    const values = new Map();
    const storage = Object.create(typeof Storage === 'function' ? Storage.prototype : null);
    Object.defineProperties(storage, {
      length: { configurable: true, get: () => values.size },
      key: { configurable: true, value: index => Array.from(values.keys())[Number(index) >>> 0] ?? null },
      getItem: { configurable: true, value: key => values.get(String(key)) ?? null },
      setItem: { configurable: true, value: (key, value) => { values.set(String(key), String(value)); } },
      removeItem: { configurable: true, value: key => { values.delete(String(key)); } },
      clear: { configurable: true, value: () => values.clear() }
    });
    return new Proxy(storage, {
      get: (target, key, receiver) => Reflect.has(target, key) ? Reflect.get(target, key, receiver) : values.get(String(key)),
      set: (_target, key, value) => { values.set(String(key), String(value)); return true; },
      deleteProperty: (_target, key) => { values.delete(String(key)); return true; },
      ownKeys: () => Array.from(values.keys()),
      has: (target, key) => Reflect.has(target, key) || values.has(String(key)),
      getOwnPropertyDescriptor: (target, key) => values.has(String(key))
        ? { value: values.get(String(key)), configurable: true, enumerable: true, writable: true }
        : Reflect.getOwnPropertyDescriptor(target, key)
    });
  }

  lock(window, 'localStorage', memoryStorage());
  lock(window, 'sessionStorage', memoryStorage());
  lock(window, 'fetch', () => Promise.reject(offlineError()));
  if (window.XMLHttpRequest) lock(XMLHttpRequest.prototype, 'open', function () { throw offlineError(); });
  for (const name of ['WebSocket', 'EventSource', 'Worker', 'SharedWorker']) {
    if (name in window) lock(window, name, function () { throw offlineError(); });
  }
  lock(navigator, 'sendBeacon', () => false);

  function protectCredentials(root) {
    const fields = root.matches?.('input, textarea, select') ? [root] : [];
    fields.push(...(root.querySelectorAll?.('input, textarea, select') || []));
    for (const field of fields) {
      if (!credentialField(field)) continue;
      if (field.value) field.value = '';
      if (!field.disabled) field.disabled = true;
      if (field.getAttribute('aria-disabled') !== 'true') field.setAttribute('aria-disabled', 'true');
      const title = 'Credentials are unavailable in this offline prototype preview.';
      if (field.title !== title) field.title = title;
    }
  }

  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') protectCredentials(record.target);
      for (const node of record.addedNodes) if (node.nodeType === 1) protectCredentials(node);
    }
  }).observe(document, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['type', 'id', 'name', 'placeholder', 'aria-label', 'autocomplete', 'disabled', 'value']
  });

  document.addEventListener('submit', event => event.preventDefault(), true);
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href], [data-cg-asset]');
    if (!link) return;
    let assetId = link.getAttribute('data-cg-asset');
    let target;
    try { target = new URL(link.getAttribute('href') || '', document.baseURI); }
    catch { event.preventDefault(); return; }
    if (!assetId && target.origin === configuration.parentOrigin && target.pathname.startsWith(configuration.sitePath)) {
      const wrapper = target.pathname.match(/\/library\/([a-z0-9][a-z0-9_-]*)\.html$/i);
      assetId = wrapper?.[1] || (target.pathname.endsWith('/view.html') ? target.searchParams.get('asset') : null);
    }
    if (assetId && /^[a-z0-9][a-z0-9_-]*$/i.test(assetId)) {
      event.preventDefault();
      parent.postMessage({ type: 'clearglass:navigate', assetId }, configuration.parentOrigin);
      return;
    }
    const raw = link.getAttribute('href') || '';
    if (raw.startsWith('#') && !raw.startsWith('#cg-asset-')) return;
    if (link.hasAttribute('download') && (
      ['blob:', 'data:'].includes(target.protocol) ||
      (target.origin === configuration.parentOrigin && target.pathname.startsWith(configuration.sitePath))
    )) return;
    // Preserve inline click handlers while stopping unsupported document navigation.
    event.preventDefault();
  }, true);

  const ready = () => {
    protectCredentials(document);
    if (document.querySelector('[data-clearglass-notice]')) return;
    const note = document.createElement('aside');
    note.setAttribute('data-clearglass-notice', '');
    note.setAttribute('role', 'note');
    note.tabIndex = 0;
    note.style.cssText = 'display:block!important;position:fixed!important;bottom:0!important;left:0!important;right:0!important;z-index:2147483647!important;margin:0!important;padding:10px 14px!important;max-height:25vh!important;overflow:auto!important;box-sizing:border-box!important;background:#132332!important;color:#eff8ff!important;border-top:1px solid #6fc8d4!important;font:13px/1.45 system-ui,sans-serif!important;text-align:left!important;opacity:1!important;visibility:visible!important;';
    note.textContent = configuration.notice;
    document.body.append(note);
  };
  document.addEventListener('DOMContentLoaded', ready, { once: true });
  if (document.readyState !== 'loading') ready();
}

function contentPolicy(siteRoot) {
  const local = siteRoot.href;
  return [
    "default-src 'none'",
    `script-src 'unsafe-inline' ${local}`,
    `style-src 'unsafe-inline' ${local}`,
    `img-src data: blob: ${local}`,
    `font-src data: ${local}`,
    `media-src data: blob: ${local}`,
    "connect-src 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'",
    "form-action 'none'",
    `base-uri ${local}`
  ].join('; ');
}

function buildDocument(source, sourceURL, siteRoot) {
  const document = new DOMParser().parseFromString(source, 'text/html');
  for (const element of document.querySelectorAll('base, meta[http-equiv]')) {
    if (element.tagName === 'BASE' || /^(refresh|content-security-policy)$/i.test(element.getAttribute('http-equiv') || '')) element.remove();
  }
  for (const field of document.querySelectorAll('input, textarea, select')) {
    if (isCredentialField(field)) disableCredential(field);
  }
  const charset = document.createElement('meta');
  charset.setAttribute('charset', 'utf-8');
  const policy = document.createElement('meta');
  policy.setAttribute('http-equiv', 'Content-Security-Policy');
  policy.setAttribute('content', contentPolicy(siteRoot));
  const referrer = document.createElement('meta');
  referrer.setAttribute('name', 'referrer');
  referrer.setAttribute('content', 'no-referrer');
  const base = document.createElement('base');
  base.href = new URL('.', sourceURL).href;
  const bootstrap = document.createElement('script');
  const configuration = JSON.stringify({
    parentOrigin: siteRoot.origin, sitePath: siteRoot.pathname, notice: OFFLINE_MESSAGE
  }).replace(/</g, '\\u003c');
  bootstrap.textContent = `(${sandboxBootstrap.toString()})(${configuration}, ${isCredentialField.toString()});`;
  document.head.prepend(charset, policy, referrer, base, bootstrap);
  return '<!doctype html>\n' + document.documentElement.outerHTML;
}

function referenceDocument(asset, source, sourceURL) {
  return `<!doctype html><html lang="en"><head><title>${escapeHTML(asset.title || asset.id)}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>body{font:16px/1.6 system-ui,sans-serif;background:#0b1521;color:#ecf4fa;margin:0;padding:28px 24px 100px}h1{font-size:1.5rem;overflow-wrap:anywhere}a{color:#76ddda}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#142434;padding:18px;border-radius:8px}p{max-width:80ch}</style></head><body>
    <h1>${escapeHTML(asset.title || asset.id)}</h1>
    <p>${escapeHTML(asset.status || 'Reference')} · ${escapeHTML(asset.kind || 'Supporting file')}</p>
    <p>${escapeHTML(asset.summary || 'This supporting file is displayed as a reference, not executed as an application.')}</p>
    <p>Use the download control above this isolated view to save the reviewed reference.</p>
    ${source === null ? '<p>The supplied binary file is not a runnable HTML application. Its bytes are available through the download link.</p>' : `<pre>${escapeHTML(source)}</pre>`}
    </body></html>`;
}

/** Resolves after the isolated frame loads. Throws for invalid paths or failed reads. */
export async function mountAsset(iframe, asset, siteBaseURL) {
  if (!(iframe instanceof HTMLIFrameElement)) throw new TypeError('A preview iframe is required.');
  if (!asset || typeof asset.path !== 'string') throw new TypeError('A local asset path is required.');
  const siteRoot = new URL(siteBaseURL, document.baseURI);
  siteRoot.search = '';
  siteRoot.hash = '';
  if (!siteRoot.pathname.endsWith('/')) siteRoot.pathname += '/';
  const sourceURL = new URL(asset.path, siteRoot);
  if (!['http:', 'https:'].includes(siteRoot.protocol) || siteRoot.origin !== location.origin ||
      sourceURL.origin !== siteRoot.origin || !sourceURL.pathname.startsWith(siteRoot.pathname) ||
      sourceURL.username || sourceURL.password) {
    throw new Error('Only local reviewed asset paths inside this library may be opened.');
  }
  const interactive = /\.html?\.txt$/i.test(sourceURL.pathname);
  const binary = /\.bin$/i.test(sourceURL.pathname);
  let source = null;
  if (!binary) {
    const response = await fetch(sourceURL, { credentials: 'omit', mode: 'same-origin' });
    if (!response.ok) throw new Error(`The reviewed asset could not be loaded (${response.status}).`);
    source = await response.text();
  }
  const content = interactive ? source : referenceDocument(asset, source, sourceURL);
  iframe.setAttribute('sandbox', 'allow-scripts allow-downloads allow-modals');
  iframe.setAttribute('referrerpolicy', 'no-referrer');
  iframe.setAttribute('allow', "camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; usb 'none'");
  iframe.title = `${asset.title || asset.id || 'Asset'} — isolated offline preview`;
  const markup = buildDocument(content, sourceURL, siteRoot);
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      iframe.removeEventListener('load', loaded);
      reject(new Error('The isolated preview did not finish loading.'));
    }, 15000);
    const loaded = () => { clearTimeout(timeout); resolve(); };
    iframe.addEventListener('load', loaded, { once: true });
    iframe.srcdoc = markup;
  });
  return { mode: interactive ? 'interactive' : 'reference', offline: true, sourceURL: sourceURL.href };
}
