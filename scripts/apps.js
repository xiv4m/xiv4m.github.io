document.addEventListener('DOMContentLoaded', () => {
  initAppsCatalog();
  initAppDetailPage();
  initPrivacyPolicyPage();
});

function getConfiguredApps() {
  if (typeof XIV4M_CONFIG === 'undefined' || !Array.isArray(XIV4M_CONFIG.apps)) {
    return [];
  }
  return XIV4M_CONFIG.apps.filter(app => app && app.name && app.slug);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getReleaseStatusMeta(releaseStatus) {
  const status = String(releaseStatus || 'internal-testing').toLowerCase();
  if (status === 'released') {
    return {
      key: 'released',
      label: 'RELEASED',
      modifier: 'release-status-pill--released',
      note: 'Available now on Google Play'
    };
  }
  if (status === 'coming-soon') {
    return {
      key: 'coming-soon',
      label: 'COMING SOON',
      modifier: 'release-status-pill--soon',
      note: 'Public release upcoming — download not yet available'
    };
  }
  return {
    key: 'internal-testing',
    label: 'INTERNAL TESTING',
    modifier: 'release-status-pill--testing',
    note: 'Public download not yet available — currently in internal testing'
  };
}

function renderReleaseStatusIndicator(releaseStatus) {
  const meta = getReleaseStatusMeta(releaseStatus);
  return `
    <span class="release-status-pill ${meta.modifier}" aria-label="Release status: ${escapeHtml(meta.label)}">
      <span class="release-status-dot" aria-hidden="true"></span>
      <span class="release-status-label">${escapeHtml(meta.label)}</span>
    </span>
  `;
}

function buildGooglePlayBadgeSvg(isColor) {
  const triangleMarkup = isColor
    ? `
      <path d="M13.6 10.6c-.4.4-.6 1-.6 1.8v29.2c0 .8.2 1.4.6 1.8l.1.1 16.4-16.4v-.4L13.7 10.5l-.1.1z" fill="#4285F4"/>
      <path d="M35.5 32.5L30.1 27v-.4l5.4-5.4.1.1 6.5 3.7c1.8 1 1.8 2.8 0 3.8l-6.5 3.7h-.1z" fill="#FFBC00"/>
      <path d="M35.6 32.4L30.1 26.8 13.6 43.3c.6.6 1.6.7 2.8.1l19.2-11z" fill="#FF3A44"/>
      <path d="M35.6 21.2l-19.2-11c-1.2-.7-2.2-.6-2.8.1l16.5 16.5 5.5-5.6z" fill="#00F076"/>
    `
    : `
      <path d="M13.6 10.6c-.4.4-.6 1-.6 1.8v29.2c0 .8.2 1.4.6 1.8l.1.1 16.4-16.4v-.4L13.7 10.5l-.1.1z" fill="#E4E4EA"/>
      <path d="M35.5 32.5L30.1 27v-.4l5.4-5.4.1.1 6.5 3.7c1.8 1 1.8 2.8 0 3.8l-6.5 3.7h-.1z" fill="#B8B8C4"/>
      <path d="M35.6 32.4L30.1 26.8 13.6 43.3c.6.6 1.6.7 2.8.1l19.2-11z" fill="#8C8C99"/>
      <path d="M35.6 21.2l-19.2-11c-1.2-.7-2.2-.6-2.8.1l16.5 16.5 5.5-5.6z" fill="#D2D2DC"/>
    `;

  const bgFill = isColor ? '#000000' : '#0b0b10';
  const strokeColor = isColor ? '#A6A6A6' : '#525260';
  const textFill = isColor ? '#FFFFFF' : '#D4D4DC';
  const subTextFill = isColor ? '#E5E7EB' : '#9C9CA8';

  return `
    <svg class="gplay-badge-svg" viewBox="0 0 180 54" width="180" height="54" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0.75" y="0.75" width="178.5" height="52.5" rx="7.25" fill="${bgFill}" stroke="${strokeColor}" stroke-width="1.2"/>
      ${triangleMarkup}
      <text x="53" y="19.5" fill="${subTextFill}" font-family="'Plus Jakarta Sans', 'Inter', Arial, sans-serif" font-size="8.4" font-weight="600" letter-spacing="0.85">GET IT ON</text>
      <text x="52.5" y="38.5" fill="${textFill}" font-family="'Space Grotesk', 'Plus Jakarta Sans', Arial, sans-serif" font-size="18.2" font-weight="700" letter-spacing="-0.3">Google Play</text>
    </svg>
  `;
}

function renderGooglePlayBadge(app, options = {}) {
  const showNote = options.showNote !== false;
  const statusMeta = getReleaseStatusMeta(app.releaseStatus);
  const isReleased = statusMeta.key === 'released' && Boolean(app.googlePlayUrl);

  if (isReleased) {
    return `
      <div class="gplay-action-block">
        <a
          href="${escapeHtml(app.googlePlayUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="gplay-badge gplay-badge--released"
          aria-label="Get ${escapeHtml(app.name)} on Google Play"
        >
          ${buildGooglePlayBadgeSvg(true)}
        </a>
        ${showNote ? `<span class="gplay-availability-note is-released">${escapeHtml(statusMeta.note)}</span>` : ''}
      </div>
    `;
  }

  return `
    <div class="gplay-action-block">
      <div
        class="gplay-badge gplay-badge--unreleased"
        role="img"
        aria-disabled="true"
        aria-label="GET IT ON Google Play — ${escapeHtml(statusMeta.note)}"
        title="${escapeHtml(statusMeta.note)}"
      >
        ${buildGooglePlayBadgeSvg(false)}
      </div>
      ${showNote ? `<span class="gplay-availability-note">${escapeHtml(statusMeta.note)}</span>` : ''}
    </div>
  `;
}

function renderPreviewQrMatrix() {
  return `
    <svg class="device-qr-svg" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="26" height="26" rx="4" stroke="#F4F4F8" stroke-width="4"/>
      <rect x="14" y="14" width="10" height="10" rx="2" fill="#FF003B"/>
      <rect x="64" y="6" width="26" height="26" rx="4" stroke="#F4F4F8" stroke-width="4"/>
      <rect x="72" y="14" width="10" height="10" rx="2" fill="#F4F4F8"/>
      <rect x="6" y="64" width="26" height="26" rx="4" stroke="#F4F4F8" stroke-width="4"/>
      <rect x="14" y="72" width="10" height="10" rx="2" fill="#F4F4F8"/>
      <rect x="42" y="10" width="8" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="42" y="24" width="8" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="10" y="42" width="8" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="24" y="42" width="8" height="8" rx="1.5" fill="#FF003B"/>
      <rect x="42" y="42" width="12" height="12" rx="2" fill="#F4F4F8"/>
      <rect x="64" y="42" width="8" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="78" y="42" width="12" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="42" y="64" width="8" height="8" rx="1.5" fill="#F4F4F8"/>
      <rect x="56" y="56" width="8" height="8" rx="1.5" fill="#FF003B"/>
      <rect x="70" y="64" width="10" height="10" rx="2" fill="#F4F4F8"/>
      <rect x="56" y="78" width="10" height="10" rx="2" fill="#F4F4F8"/>
      <rect x="78" y="78" width="12" height="12" rx="2" fill="#F4F4F8"/>
    </svg>
  `;
}

function renderDeviceShowcase(app, interactive = false) {
  const modes = Array.isArray(app.previewModes) && app.previewModes.length > 0
    ? app.previewModes
    : [
        {
          id: 'overview',
          label: 'Overview',
          icon: 'fa-solid fa-mobile-screen',
          heading: app.name,
          subtext: app.description,
          sampleMeta: app.category,
          sampleState: app.platform
        }
      ];

  const activeMode = modes[0];

  return `
    <div class="device-showcase" ${interactive ? 'data-interactive-preview="true"' : ''}>
      <div class="device-frame">
        <div class="device-topbar">
          <div class="device-brand-mini">
            <img src="${escapeHtml(app.icon)}" alt="" class="device-mini-icon">
            <span>${escapeHtml(app.name)}</span>
          </div>
          <span class="device-os-tag"><i class="fa-brands fa-android" aria-hidden="true"></i> Android</span>
        </div>

        <div class="device-screen">
          <div class="device-reticle-stage">
            <span class="reticle-corner rc-tl" aria-hidden="true"></span>
            <span class="reticle-corner rc-tr" aria-hidden="true"></span>
            <span class="reticle-corner rc-bl" aria-hidden="true"></span>
            <span class="reticle-corner rc-br" aria-hidden="true"></span>
            ${renderPreviewQrMatrix()}
            <div class="device-scan-beam" aria-hidden="true"></div>
          </div>

          <div class="device-mode-readout">
            <div class="device-mode-meta-row">
              <span class="device-mode-chip" id="preview-mode-state">${escapeHtml(activeMode.sampleState)}</span>
              <span class="device-mode-code" id="preview-mode-meta">${escapeHtml(activeMode.sampleMeta)}</span>
            </div>
            <h3 class="device-mode-heading" id="preview-mode-heading">${escapeHtml(activeMode.heading)}</h3>
            <p class="device-mode-subtext" id="preview-mode-subtext">${escapeHtml(activeMode.subtext)}</p>
          </div>
        </div>

        ${interactive ? `
          <div class="device-mode-tabs" role="tablist" aria-label="SQRIX workflow modes">
            ${modes.map((mode, idx) => `
              <button
                type="button"
                role="tab"
                class="device-mode-tab ${idx === 0 ? 'is-active' : ''}"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-mode-id="${escapeHtml(mode.id)}"
              >
                <i class="${escapeHtml(mode.icon)}" aria-hidden="true"></i>
                <span>${escapeHtml(mode.label)}</span>
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="device-mode-summary-bar" aria-label="Core workflows">
            ${modes.slice(0, 4).map(mode => `
              <span class="device-summary-item">
                <i class="${escapeHtml(mode.icon)}" aria-hidden="true"></i>
                <span>${escapeHtml(mode.label)}</span>
              </span>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

function bindInteractiveDevicePreview(rootEl, app) {
  const previewContainer = rootEl.querySelector('[data-interactive-preview="true"]');
  if (!previewContainer || !Array.isArray(app.previewModes)) return;

  const tabs = previewContainer.querySelectorAll('.device-mode-tab');
  const headingEl = previewContainer.querySelector('#preview-mode-heading');
  const subtextEl = previewContainer.querySelector('#preview-mode-subtext');
  const metaEl = previewContainer.querySelector('#preview-mode-meta');
  const stateEl = previewContainer.querySelector('#preview-mode-state');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const modeId = tab.getAttribute('data-mode-id');
      const mode = app.previewModes.find(m => m.id === modeId);
      if (!mode) return;

      tabs.forEach(btn => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      if (headingEl) headingEl.textContent = mode.heading;
      if (subtextEl) subtextEl.textContent = mode.subtext;
      if (metaEl) metaEl.textContent = mode.sampleMeta;
      if (stateEl) stateEl.textContent = mode.sampleState;
    });
  });
}

function initAppsCatalog() {
  const showcaseRoot = document.getElementById('apps-showcase-root');
  if (!showcaseRoot) return;

  const apps = getConfiguredApps();
  const countEl = document.getElementById('apps-count');
  if (countEl) {
    countEl.textContent = `${String(apps.length).padStart(2, '0')} ${apps.length === 1 ? 'APPLICATION' : 'APPLICATIONS'}`;
  }

  if (apps.length === 0) {
    showcaseRoot.innerHTML = `
      <div class="app-empty-state">
        <i class="fa-solid fa-mobile-screen" aria-hidden="true"></i>
        <h2>No Applications Listed Yet</h2>
        <p>Official XIV4M Android products will appear here once published.</p>
      </div>
    `;
    return;
  }

  const featuredApp = apps.find(app => app.featured) || apps[0];
  const secondaryApps = apps.filter(app => app.slug !== featuredApp.slug);

  const featureHighlights = Array.isArray(featuredApp.features)
    ? featuredApp.features.slice(0, 5)
    : [];

  showcaseRoot.innerHTML = `
    <article class="flagship-showcase" aria-labelledby="flagship-app-title">
      <div class="flagship-content">
        <div class="flagship-eyebrow-row">
          <span class="flagship-platform-label">
            <i class="fa-brands fa-android" aria-hidden="true"></i>
            <span>${escapeHtml(featuredApp.platform)} Application</span>
          </span>
          ${renderReleaseStatusIndicator(featuredApp.releaseStatus)}
        </div>

        <div class="flagship-identity">
          <div class="flagship-icon-box">
            <img src="${escapeHtml(featuredApp.icon)}" alt="${escapeHtml(featuredApp.name)} application icon">
          </div>
          <div class="flagship-titles">
            <h2 class="flagship-title" id="flagship-app-title">${escapeHtml(featuredApp.name)}</h2>
            <p class="flagship-category">${escapeHtml(featuredApp.category)}</p>
          </div>
        </div>

        <p class="flagship-description">${escapeHtml(featuredApp.description)}</p>
        ${featuredApp.tagline ? `<p class="flagship-tagline">${escapeHtml(featuredApp.tagline)}</p>` : ''}

        ${featureHighlights.length > 0 ? `
          <ul class="flagship-feature-list" aria-label="${escapeHtml(featuredApp.name)} highlights">
            ${featureHighlights.map(feature => `
              <li>
                <i class="${escapeHtml(feature.icon || 'fa-solid fa-check')}" aria-hidden="true"></i>
                <span><strong>${escapeHtml(feature.title)}:</strong> ${escapeHtml(feature.description)}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}

        <div class="flagship-actions-bar">
          ${renderGooglePlayBadge(featuredApp, { showNote: true })}
          <a href="/app/${encodeURIComponent(featuredApp.slug)}" class="product-link-btn">
            <span>View App Details</span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <div class="flagship-visual">
        ${renderDeviceShowcase(featuredApp, false)}
      </div>
    </article>

    ${secondaryApps.length > 0 ? `
      <section class="more-apps-section" aria-label="More applications">
        <div class="more-apps-header">
          <span class="tag-title">MORE RELEASES</span>
          <span class="more-apps-rule" aria-hidden="true"></span>
        </div>
        <div class="apps-catalog-grid">
          ${secondaryApps.map(app => `
            <article class="catalog-app-row">
              <div class="catalog-app-head">
                <div class="catalog-app-identity">
                  <div class="catalog-app-icon">
                    <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} application icon" loading="lazy">
                  </div>
                  <div>
                    <div class="catalog-app-meta">
                      <span class="catalog-platform"><i class="fa-brands fa-android" aria-hidden="true"></i> ${escapeHtml(app.platform)}</span>
                      ${renderReleaseStatusIndicator(app.releaseStatus)}
                    </div>
                    <h3 class="catalog-app-name">${escapeHtml(app.name)}</h3>
                    <p class="catalog-app-cat">${escapeHtml(app.category)}</p>
                  </div>
                </div>
              </div>

              <p class="catalog-app-desc">${escapeHtml(app.description)}</p>

              <div class="catalog-app-actions">
                ${renderGooglePlayBadge(app, { showNote: false })}
                <a href="/app/${encodeURIComponent(app.slug)}" class="product-link-btn">
                  <span>View Details</span>
                  <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    ` : ''}
  `;
}

function resolveRequestedAppSlug(rootEl) {
  const explicitSlug = rootEl.getAttribute('data-app-slug');
  if (explicitSlug) return explicitSlug.trim().toLowerCase();

  const segments = window.location.pathname.split('/').filter(Boolean);
  const appIdx = segments.indexOf('app');
  if (appIdx !== -1 && segments[appIdx + 1]) {
    return segments[appIdx + 1].toLowerCase();
  }
  return '';
}

function initAppDetailPage() {
  const root = document.getElementById('app-detail-root');
  if (!root) return;

  const slug = resolveRequestedAppSlug(root);
  const apps = getConfiguredApps();
  const app = apps.find(item => item.slug.toLowerCase() === slug);

  if (!app) {
    root.innerHTML = `
      <section class="content-section">
        <div class="app-empty-state">
          <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
          <h2>Application Not Found</h2>
          <p>The requested application is unavailable or has not been published yet.</p>
          <a href="/apps" class="product-link-btn">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>Back to Apps</span>
          </a>
        </div>
      </section>
    `;
    return;
  }

  const highlightsHtml = Array.isArray(app.highlights) && app.highlights.length > 0
    ? `
      <div class="product-specs-strip" aria-label="Application specifications">
        ${app.highlights.map(item => `
          <div class="product-spec-cell">
            <span class="product-spec-label">${escapeHtml(item.label)}</span>
            <span class="product-spec-value">${escapeHtml(item.value)}</span>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const featuresHtml = Array.isArray(app.features) && app.features.length > 0
    ? app.features.map((feature, index) => `
        <article class="feature-matrix-cell">
          <div class="feature-cell-top">
            <span class="feature-cell-index">${String(index + 1).padStart(2, '0')}</span>
            ${feature.tag ? `<span class="feature-cell-tag">${escapeHtml(feature.tag)}</span>` : ''}
          </div>
          <div class="feature-cell-icon">
            <i class="${escapeHtml(feature.icon || 'fa-solid fa-cube')}" aria-hidden="true"></i>
          </div>
          <h3 class="feature-cell-title">${escapeHtml(feature.title)}</h3>
          <p class="feature-cell-lead">${escapeHtml(feature.description)}</p>
          ${feature.detail ? `<p class="feature-cell-detail">${escapeHtml(feature.detail)}</p>` : ''}
        </article>
      `).join('')
    : '';

  root.innerHTML = `
    <nav class="app-breadcrumb" aria-label="Breadcrumb">
      <a href="/" class="breadcrumb-link">Home</a>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <a href="/apps" class="breadcrumb-link">Apps</a>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <span class="breadcrumb-current" aria-current="page">${escapeHtml(app.name)}</span>
    </nav>

    <section class="product-hero-panel" aria-labelledby="product-hero-title">
      <div class="product-hero-grid">
        <div class="product-hero-copy">
          <div class="product-hero-status-row">
            <span class="flagship-platform-label">
              <i class="fa-brands fa-android" aria-hidden="true"></i>
              <span>${escapeHtml(app.platform)}</span>
            </span>
            ${renderReleaseStatusIndicator(app.releaseStatus)}
          </div>

          <div class="product-hero-identity">
            <div class="product-hero-icon">
              <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} application icon">
            </div>
            <div>
              <p class="product-hero-category">${escapeHtml(app.category)}</p>
              <h1 class="product-hero-title" id="product-hero-title">${escapeHtml(app.name)}</h1>
              <p class="product-hero-developer">By XIV4M &bull; Android Utility</p>
            </div>
          </div>

          <p class="product-hero-desc">${escapeHtml(app.description)}</p>
          ${app.tagline ? `<p class="product-hero-tagline">${escapeHtml(app.tagline)}</p>` : ''}

          <div class="product-hero-actions">
            ${renderGooglePlayBadge(app, { showNote: true })}
            <div class="product-hero-secondary">
              <a href="#features" class="product-link-btn">
                <span>Explore Features</span>
                <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
              </a>
              ${app.privacyPolicyUrl ? `
                <a href="${escapeHtml(app.privacyPolicyUrl)}" class="product-link-btn product-link-btn--ghost">
                  <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
                  <span>Privacy Policy</span>
                </a>
              ` : ''}
              <a href="/apps" class="product-link-btn product-link-btn--ghost">
                <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                <span>All Apps</span>
              </a>
            </div>
          </div>
        </div>

        <div class="product-hero-visual">
          ${renderDeviceShowcase(app, true)}
        </div>
      </div>

      ${highlightsHtml}
    </section>

    <section class="content-section" id="features">
      <div class="section-header">
        <div class="section-tag">
          <span class="tag-index">01</span>
          <span class="tag-title">CAPABILITIES</span>
        </div>
        <h2 class="section-title">Designed Around Everyday QR Workflows</h2>
        <p class="section-subtitle">Five core capabilities built into ${escapeHtml(app.name)} for fast scanning, creation, and local history management.</p>
      </div>

      <div class="feature-matrix-grid">
        ${featuresHtml}
      </div>
    </section>

    <section class="content-section">
      <div class="workflow-band">
        <div class="workflow-band-head">
          <div>
            <span class="tag-title">WORKFLOW ARCHITECTURE</span>
            <h2 class="workflow-band-title">From Camera Capture to Reusable Templates</h2>
          </div>
          ${renderReleaseStatusIndicator(app.releaseStatus)}
        </div>

        <div class="workflow-columns">
          <div class="workflow-col">
            <span class="workflow-col-step">STEP 01</span>
            <h3>Single &amp; Multi-Scan</h3>
            <p>Scan an individual QR code immediately or capture multiple QR codes continuously in one uninterrupted session.</p>
          </div>
          <div class="workflow-col">
            <span class="workflow-col-step">STEP 02</span>
            <h3>Create &amp; Template</h3>
            <p>Generate custom QR codes directly inside SQRIX and start faster with structured QR templates.</p>
          </div>
          <div class="workflow-col">
            <span class="workflow-col-step">STEP 03</span>
            <h3>Save in QR History</h3>
            <p>Every scanned QR code can be saved and revisited from QR History whenever you need it again.</p>
          </div>
        </div>
      </div>
    </section>

    ${app.privacyPolicyUrl ? `
      <section class="content-section">
        <div class="app-legal-strip">
          <div class="app-legal-strip-copy">
            <span class="tag-title">TRANSPARENCY &amp; LEGAL</span>
            <p>Review how ${escapeHtml(app.name)} handles camera frames, local encrypted storage, permissions, and user-initiated actions.</p>
          </div>
          <a href="${escapeHtml(app.privacyPolicyUrl)}" class="product-link-btn">
            <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
            <span>Read Privacy Policy</span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </section>
    ` : ''}
  `;

  bindInteractiveDevicePreview(root, app);
}

function initPrivacyPolicyPage() {
  const root = document.getElementById('app-privacy-root');
  if (!root) return;

  const slug = resolveRequestedAppSlug(root);
  const apps = getConfiguredApps();
  const app = apps.find(item => item.slug.toLowerCase() === slug);
  const policy = app && app.privacyPolicy ? app.privacyPolicy : null;

  if (!app || !policy) {
    root.innerHTML = `
      <section class="content-section">
        <div class="app-empty-state">
          <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
          <h1>Privacy Policy Not Found</h1>
          <p>The requested privacy policy document could not be loaded.</p>
          <a href="/apps" class="product-link-btn">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>Back to Apps</span>
          </a>
        </div>
      </section>
    `;
    return;
  }

  const appUrl = `/app/${encodeURIComponent(app.slug)}`;
  const summaryFactsHtml = Array.isArray(policy.summaryFacts) && policy.summaryFacts.length > 0
    ? `
      <div class="policy-facts-strip" aria-label="Privacy architecture summary">
        ${policy.summaryFacts.map(fact => `
          <div class="policy-fact-cell">
            <span class="policy-fact-label">${escapeHtml(fact.label)}</span>
            <span class="policy-fact-value">${escapeHtml(fact.value)}</span>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const tocHtml = Array.isArray(policy.sections)
    ? policy.sections.map(sec => `
        <li>
          <a href="#${escapeHtml(sec.id)}" class="policy-toc-link">${escapeHtml(sec.title)}</a>
        </li>
      `).join('')
    : '';

  const contactChannelsHtml = Array.isArray(policy.contactChannels) && policy.contactChannels.length > 0
    ? `
      <div class="policy-contact-grid">
        ${policy.supportEmail ? `
          <div class="policy-contact-item">
            <span class="policy-contact-label">Support Email</span>
            <a href="mailto:${escapeHtml(policy.supportEmail)}" class="policy-contact-link">${escapeHtml(policy.supportEmail)}</a>
          </div>
        ` : ''}
        ${policy.contactChannels.map(ch => `
          <div class="policy-contact-item">
            <span class="policy-contact-label">${escapeHtml(ch.label)}</span>
            <a href="${escapeHtml(ch.href)}" target="_blank" rel="noopener noreferrer" class="policy-contact-link">
              <span>${escapeHtml(ch.value)}</span>
              <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const sectionsHtml = Array.isArray(policy.sections)
    ? policy.sections.map(sec => `
        <section class="policy-section" id="${escapeHtml(sec.id)}" aria-labelledby="heading-${escapeHtml(sec.id)}">
          <h2 class="policy-section-title" id="heading-${escapeHtml(sec.id)}">${escapeHtml(sec.title)}</h2>
          ${Array.isArray(sec.paragraphs)
            ? sec.paragraphs.map(p => `<p class="policy-paragraph">${escapeHtml(p)}</p>`).join('')
            : ''}
          ${Array.isArray(sec.bullets) && sec.bullets.length > 0
            ? `
              <ul class="policy-bullet-list">
                ${sec.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            `
            : ''}
          ${Array.isArray(sec.links) && sec.links.length > 0
            ? `
              <ul class="policy-bullet-list">
                ${sec.links.map(link => `
                  <li>
                    <a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer" class="policy-contact-link">
                      <span>${escapeHtml(link.label)}</span>
                      <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                  </li>
                `).join('')}
              </ul>
            `
            : ''}
          ${sec.id === 'contact-information' ? contactChannelsHtml : ''}
        </section>
      `).join('')
    : '';

  root.innerHTML = `
    <nav class="app-breadcrumb" aria-label="Breadcrumb">
      <a href="/" class="breadcrumb-link">Home</a>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <a href="/apps" class="breadcrumb-link">Apps</a>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <a href="${appUrl}" class="breadcrumb-link">${escapeHtml(app.name)}</a>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <span class="breadcrumb-current" aria-current="page">Privacy Policy</span>
    </nav>

    <header class="policy-header-card">
      <div class="policy-header-top">
        <div class="policy-app-identity">
          <div class="policy-app-icon">
            <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} application icon">
          </div>
          <div>
            <span class="policy-kicker">LEGAL &amp; PRIVACY DOCUMENTATION</span>
            <h1 class="policy-main-title">${escapeHtml(app.name)} Privacy Policy</h1>
            <p class="policy-meta-line">
              Developer: <strong>${escapeHtml(policy.developerName)}</strong>
              <span aria-hidden="true">&bull;</span>
              Effective Date: <strong>${escapeHtml(policy.effectiveDate)}</strong>
              ${policy.appVersionNote ? `<span aria-hidden="true">&bull;</span> <span>${escapeHtml(policy.appVersionNote)}</span>` : ''}
            </p>
          </div>
        </div>

        <a href="${appUrl}" class="product-link-btn product-link-btn--ghost">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
          <span>Back to ${escapeHtml(app.name)}</span>
        </a>
      </div>

      ${summaryFactsHtml}
    </header>

    <div class="policy-layout-grid">
      <aside class="policy-toc-aside" aria-label="Privacy policy contents">
        <div class="policy-toc-card">
          <span class="policy-toc-heading">CONTENTS</span>
          <ol class="policy-toc-list">
            ${tocHtml}
          </ol>
        </div>
      </aside>

      <article class="policy-document-card" aria-label="${escapeHtml(app.name)} Privacy Policy text">
        ${sectionsHtml}

        <footer class="policy-doc-footer">
          <a href="${appUrl}" class="product-link-btn">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>Return to ${escapeHtml(app.name)} Overview</span>
          </a>
          <a href="/apps" class="product-link-btn product-link-btn--ghost">
            <span>All XIV4M Apps</span>
          </a>
        </footer>
      </article>
    </div>
  `;
}
