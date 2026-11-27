// language=CSS
export const customCssContent = /* css */ `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700;900&family=ZCOOL+KuaiLe&display=swap');

:root,
:is(html, body)[data-theme] {
    --cute-font: "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    --cute-display-font: "ZCOOL KuaiLe", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
    --cute-ink: #2b2033;
    --cute-ink-soft: rgba(43, 32, 51, 0.18);
    --cute-pop: #ffd93d;
    --cute-cyan: #4dd8ff;
    --cute-lilac: #c9a7ff;

    --app-primary: #ff5c9d;
    --app-primary-rgb: 255, 92, 157;
    --app-primary-hover: #ff3d87;
    --app-primary-soft: rgba(255, 92, 157, 0.14);

    --theme-page-bg: #fff0f7;
    --theme-container-bg: #ffffff;
    --theme-content-bg: #fff8fc;
    --theme-panel-bg: #fff0f7;
    --theme-panel-strong: #ffe0ee;
    --theme-header: #ffe3f1;
    --theme-header-accent: #ff5c9d;
    --theme-accent: #ff5c9d;
    --theme-accent-hover: #ff3d87;
    --theme-accent-soft: rgba(255, 92, 157, 0.14);
    --theme-text: #2b2033;
    --theme-muted: #7a6a83;
    --theme-border: #2b2033;
    --theme-input-bg: #ffffff;
    --theme-code-bg: #241b2f;
    --theme-code-text: #ffe9f4;
    --theme-link: #ff3d87;
    --theme-check-color: #ffffff;

    --app-radius-card: 2px;
    --app-radius-card-sm: 2px;
    --app-radius-btn: 2px;
    --app-radius-input: 2px;
    --app-radius-shell: 2px;

    --app-shadow-sm: 2px 2px 0 var(--cute-ink);
    --app-shadow-md: 4px 4px 0 var(--cute-ink);
    --app-shadow-lg: 6px 6px 0 var(--cute-ink);
    --app-shadow-elevated: 8px 8px 0 var(--cute-ink);
}

:is(html, body)[data-color-scheme="dark"][data-theme] {
    --cute-ink: #ffd6ea;
    --cute-ink-soft: rgba(255, 214, 234, 0.28);
    --app-primary: #ff7ab8;
    --app-primary-rgb: 255, 122, 184;
    --app-primary-hover: #ff9cc9;
    --app-primary-soft: rgba(255, 122, 184, 0.18);

    --theme-page-bg: #1a1224;
    --theme-container-bg: #241a30;
    --theme-content-bg: #241a30;
    --theme-panel-bg: #2c203a;
    --theme-panel-strong: #3a2a4c;
    --theme-header: #2c203a;
    --theme-header-accent: #ff7ab8;
    --theme-accent: #ff7ab8;
    --theme-accent-hover: #ff9cc9;
    --theme-accent-soft: rgba(255, 122, 184, 0.18);
    --theme-text: #fff0f8;
    --theme-muted: #c9b3d6;
    --theme-border: #ffd6ea;
    --theme-input-bg: #1f1629;
    --theme-code-bg: #120c1a;
    --theme-code-text: #ffe9f4;
    --theme-link: #ff9cc9;
    --theme-check-color: #000000;
}

body,
body * {
    font-family: var(--cute-font);
    font-weight: 600 !important;
}

h1,
h2,
h3,
h4,
h5,
h6,
.header h1,
.section h2,
.modal-header h3,
.preview-summary-title,
.danmu-section-title,
.local-danmu-group-title,
.anime-title,
.record-interface,
button,
.btn,
.nav-btn,
.category-btn,
.preview-category-btn,
.preview-action-btn,
.filter-btn,
.api-top-tab,
.danmu-test-tab,
.danmu-filter-tab,
.theme-option,
.merge-mode-btn,
.jump-episode-btn,
.close-btn,
.preview-search-clear,
.danmu-load-more,
.map-remove-btn,
.favorite-action-btn,
.favorite-schedule-btn,
.confirm-merge-btn,
.btn-back,
.btn-xs {
    font-family: var(--cute-display-font);
    font-weight: 900 !important;
    letter-spacing: 0.02em;
}

strong,
b {
    font-weight: 900 !important;
}

pre,
code,
.log-container,
.api-response,
.json-response,
.text-monospace,
.record-params pre,
.id-raw,
.id-long-value,
.log-entry {
    font-family: ui-monospace, SFMono-Regular, Consolas, "Cascadia Code", monospace !important;
    font-weight: 500 !important;
}

:where(
    [class*="btn"],
    [class*="card"],
    [class*="badge"],
    [class*="tab"],
    [class*="panel"],
    [class*="dialog"],
    [class*="modal"],
    [class*="item"],
    [class*="container"],
    [class*="box"],
    [class*="tag"],
    [class*="select"],
    [class*="input"],
    [class*="picker"],
    [class*="toolbar"],
    [class*="summary"],
    [class*="record"],
    [class*="stat"],
    [class*="banner"],
    [class*="settings"],
    [class*="cover"],
    [class*="swatch"],
    [class*="search"],
    [class*="area"],
    [class*="list"],
    [class*="header"],
    [class*="footer"],
    [class*="body"],
    [class*="field"],
    [class*="row"],
    [class*="cell"],
    [class*="toggle"],
    [class*="thumb"],
    [class*="progress"],
    [class*="logo"],
    [class*="option"],
    [class*="menu"],
    [class*="dropdown"]
),
.theme-swatches,
.color-pool-swatch,
.danmu-color-dot,
.record-status,
.bili-status-icon,
.slider,
.slider:before,
.progress-bar,
.skeleton-line {
    border-radius: 2px !important;
}

.container,
.footer {
    border: 3px solid var(--cute-ink) !important;
    box-shadow: 6px 6px 0 var(--cute-ink) !important;
}

.header {
    border-bottom: 4px solid var(--cute-ink) !important;
    background-image: repeating-linear-gradient(135deg, transparent 0 10px, rgba(255, 255, 255, 0.35) 10px 20px);
}

.header::after {
    display: none !important;
}

:is(html, body)[data-color-scheme="dark"][data-theme] .header {
    background-image: repeating-linear-gradient(135deg, transparent 0 10px, rgba(255, 255, 255, 0.06) 10px 20px);
}

body::before {
    background:
        radial-gradient(circle at 1px 1px, rgba(255, 92, 157, 0.16) 1px, transparent 0) 0 0 / 18px 18px,
        radial-gradient(circle at 10px 10px, rgba(77, 216, 255, 0.10) 1px, transparent 0) 0 0 / 26px 26px;
}

body[data-color-scheme="dark"]::before {
    background:
        radial-gradient(circle at 1px 1px, rgba(255, 122, 184, 0.18) 1px, transparent 0) 0 0 / 18px 18px,
        radial-gradient(circle at 10px 10px, rgba(201, 167, 255, 0.12) 1px, transparent 0) 0 0 / 26px 26px;
}

.section h2,
.modal-header h3,
.header h1 {
    text-shadow: 2px 2px 0 var(--cute-pop);
}

.section h2 {
    border-bottom: 3px dashed var(--theme-accent);
    padding-bottom: 6px;
}

button,
.btn,
.nav-btn,
.category-btn,
.preview-category-btn,
.preview-action-btn,
.filter-btn,
.api-top-tab,
.danmu-test-tab,
.danmu-filter-tab,
.theme-option,
.merge-mode-btn,
.jump-episode-btn,
.close-btn,
.preview-search-clear,
.danmu-load-more,
.map-remove-btn,
.favorite-action-btn,
.favorite-schedule-btn,
.confirm-merge-btn,
.btn-back,
.btn-xs,
.local-danmu-file-field input[type="file"]::file-selector-button {
    border: 2px solid var(--cute-ink) !important;
    box-shadow: 3px 3px 0 var(--cute-ink) !important;
}

button:not(.theme-float-toggle):not(:disabled):hover {
    transform: translate(-1px, -1px);
    box-shadow: 5px 5px 0 var(--cute-ink) !important;
}

button:not(.theme-float-toggle):not(:disabled):active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--cute-ink) !important;
}

.theme-float-toggle {
    border: 2px solid var(--cute-ink) !important;
    box-shadow: 3px 3px 0 var(--cute-ink) !important;
    background: var(--theme-panel-strong) !important;
}

.theme-float-toggle:hover {
    box-shadow: 5px 5px 0 var(--cute-ink) !important;
}

.theme-toggle-thumb {
    border-radius: 2px !important;
    background: var(--theme-accent) !important;
}

input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
select,
textarea {
    border: 2px solid var(--cute-ink) !important;
    border-radius: 2px !important;
    box-shadow: 2px 2px 0 var(--cute-ink-soft) !important;
    background: var(--theme-input-bg) !important;
    color: var(--theme-text) !important;
    font-weight: 700 !important;
}

input:focus,
select:focus,
textarea:focus {
    outline: 3px solid var(--cute-cyan) !important;
    outline-offset: 2px;
    box-shadow: 2px 2px 0 var(--cute-ink) !important;
}

input[type="checkbox"],
input[type="radio"] {
    accent-color: var(--theme-accent);
}

.tag-option,
.selected-tag,
.available-tag,
.offset-source-tag,
.filter-btn,
.cache-badge,
.value-type-badge,
.log-tag,
.id-badge,
.danmu-mode-tag,
.record-status,
.record-method,
.local-danmu-group-count,
.preview-category-count,
.danmu-filter-count,
.mapping-status {
    border: 2px solid var(--cute-ink) !important;
    border-radius: 2px !important;
    box-shadow: 2px 2px 0 var(--cute-ink) !important;
    font-weight: 800 !important;
}

.env-item,
.preview-item,
.preview-summary,
.modal-content,
.record-item,
.danmu-stat-card,
.anime-cache-card,
.local-danmu-group,
.api-params,
.api-selector,
.danmu-list-area,
.theme-settings,
.number-picker,
.selected-tags,
.map-item,
.readonly-field,
.warning-box,
.error-config-banner,
.log-container,
.api-response,
.json-response,
.error-response,
.jump-to-episode,
.recent-data-panel,
.anime-cache-child-item,
.episode-item,
.anime-item,
.favorite-cover,
.offset-rule-panel,
.color-pool-picker-inner,
.bili-cookie-dialog,
.batch-color-dialog,
.favorite-schedule-modal-content,
.interface-detail-modal-content,
.loading-content,
.request-records-container,
.local-danmu-batch-preview,
.local-danmu-episode,
.merged-children-container,
.child-mapping-container,
.episodes-list-container,
.mapping-row,
.id-section,
.id-step-card,
.id-config-group,
.id-config-value-box,
.id-change,
.id-kv-block,
.id-overview-item,
.id-config-row,
.cache-clear-item,
.theme-option,
.danmu-source-url,
.color-pool-item,
.color-pool-preview,
.batch-color-preview,
.bili-cookie-editor,
.local-danmu-batch-row,
.preview-toolbar,
.danmu-list-tools,
.id-change-table {
    border: 2px solid var(--cute-ink) !important;
    box-shadow: 4px 4px 0 var(--cute-ink) !important;
}

.modal-content {
    border-width: 3px !important;
    box-shadow: 8px 8px 0 var(--cute-ink) !important;
}

.modal-header {
    border-bottom: 3px solid var(--cute-ink) !important;
    background: var(--theme-header) !important;
}

.modal-footer {
    border-top: 3px solid var(--cute-ink) !important;
}

.nav-btn.active,
.btn-primary,
.tag-option.selected,
.category-btn.active,
.preview-category-btn.active,
.filter-btn.active,
.api-top-tab.active,
.danmu-test-tab.active,
.danmu-filter-tab.active,
.theme-option[aria-checked="true"],
.merge-mode-btn.active,
.jump-episode-btn,
.confirm-merge-btn {
    background: var(--theme-accent) !important;
    color: #ffffff !important;
    border-color: var(--cute-ink) !important;
}

.preview-summary:hover,
.record-item:hover,
.danmu-stat-card:hover,
.anime-cache-card:hover,
.anime-item:hover,
.episode-item:hover,
.cache-clear-item:hover,
.color-pool-item:hover,
.theme-option:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--cute-ink) !important;
}

.slider {
    border: 2px solid var(--cute-ink) !important;
}

.slider:before {
    border-radius: 2px !important;
    background: var(--theme-accent) !important;
}

.progress-container {
    border: 2px solid var(--cute-ink) !important;
    background: var(--theme-panel-strong) !important;
}

.progress-bar {
    background: var(--theme-accent) !important;
}

.loading-overlay {
    background: rgba(43, 32, 51, 0.35) !important;
}

.loading-content {
    border-width: 3px !important;
    box-shadow: 6px 6px 0 var(--cute-ink) !important;
}

::-webkit-scrollbar {
    width: 10px;
    height: 10px;
}

::-webkit-scrollbar-track {
    background: var(--theme-panel-bg);
    border-left: 2px solid var(--cute-ink);
}

::-webkit-scrollbar-thumb {
    background: var(--theme-accent);
    border: 2px solid var(--cute-ink);
    border-radius: 2px;
}

::selection {
    background: var(--theme-accent);
    color: #ffffff;
}
`;
