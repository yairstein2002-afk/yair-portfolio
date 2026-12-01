import { CONFIG } from '../config.js';
import {
  TRANSLATIONS,
  formatFileSize,
  formatRelativeDate,
  pickLocalized,
} from './i18n.js';
import { generateQrSvg } from './qr.js';

const CACHE_KEY = 'portfolio_repos_cache_v1';
const THEME_KEY = 'portfolio_theme';
const LANG_KEY = 'portfolio_lang';

const LANG_COLORS = {
  Java: '#b07219',
  Kotlin: '#A97BFF',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  Python: '#3572A5',
  'C#': '#178600',
  'C++': '#f34b7d',
  C: '#555555',
  Dart: '#00B4AB',
  Swift: '#F05138',
  Go: '#00ADD8',
  Rust: '#dea584',
  SQL: '#e38c00',
  Shell: '#89e051',
};

const ICONS = {
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  fork: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/></svg>`,
  android: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18a.5.5 0 1 0-.87-.5l-1.87 3.23A11.43 11.43 0 0 0 12 8c-1.7 0-3.3.37-4.7 1.03L5.43 5.8a.5.5 0 1 0-.87.5l1.84 3.18A10.97 10.97 0 0 0 1 18h22a10.97 10.97 0 0 0-5.4-8.52ZM7 14.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
};

const state = {
  lang: document.documentElement.lang === 'en' ? 'en' : CONFIG.defaultLang || 'he',
  theme: document.documentElement.dataset.theme || 'dark',
  profile: null,
  generatedAt: null,
  projects: [],
  usingFallbackCache: false,
  search: '',
  activeFilter: 'all', // 'all' | 'topic:...' | 'lang:...'
  sortBy: 'featured',
  activeModalProject: null,
  activeScreenshotIdx: 0,
  lastFocusedElement: null,
};

const el = {};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function t(key) {
  return TRANSLATIONS[state.lang]?.[key] ?? TRANSLATIONS.he[key] ?? key;
}

function langColor(name) {
  return LANG_COLORS[name] || '#64748b';
}

function getEmailAddress() {
  const { emailUser, emailDomain } = CONFIG.profile.links;
  if (!emailUser || !emailDomain) return '';
  return `${emailUser}@${emailDomain}`;
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.toast.classList.remove('is-visible');
  }, 2600);
}

/* ==================== Data Loading & Normalization ==================== */

async function loadPortfolioData() {
  try {
    const res = await fetch('./data/repos.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
    return { data, fromCache: false };
  } catch (localErr) {
    // Try localStorage cache first
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        return { data: JSON.parse(cached), fromCache: true };
      }
    } catch {
      // Ignore parse errors
    }

    // Last resort: live GitHub API fallback (helpful in dev before first sync)
    try {
      const username = CONFIG.githubUsername;
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`),
      ]);
      if (!profileRes.ok || !reposRes.ok) throw localErr;
      const [profileRaw, reposRaw] = await Promise.all([profileRes.json(), reposRes.json()]);
      return {
        data: {
          generatedAt: new Date().toISOString(),
          username,
          profile: {
            login: profileRaw.login,
            name: profileRaw.name || profileRaw.login,
            avatarUrl: profileRaw.avatar_url,
            bio: profileRaw.bio || '',
            htmlUrl: profileRaw.html_url,
            publicRepos: profileRaw.public_repos || reposRaw.length,
            followers: profileRaw.followers || 0,
          },
          repos: reposRaw.map((r) => ({
            id: r.id,
            name: r.name,
            fullName: r.full_name,
            description: r.description || '',
            htmlUrl: r.html_url,
            homepage: r.homepage || null,
            language: r.language || null,
            languages: r.language ? [{ name: r.language, bytes: 1, percent: 100 }] : [],
            topics: r.topics || [],
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            size: r.size || 0,
            fork: Boolean(r.fork),
            archived: Boolean(r.archived),
            pushedAt: r.pushed_at,
            updatedAt: r.updated_at,
            ogImageUrl: `https://opengraph.githubassets.com/1/${r.full_name}`,
            release: null,
            platform: r.language === 'Kotlin' || r.language === 'Java' ? 'android' : 'web',
          })),
        },
        fromCache: true,
      };
    } catch {
      return {
        data: {
          generatedAt: null,
          username: CONFIG.githubUsername,
          profile: null,
          repos: [],
        },
        fromCache: true,
      };
    }
  }
}

function normalizeProjects(rawRepos) {
  const hiddenSet = new Set((CONFIG.hideRepos || []).map((n) => n.toLowerCase()));
  const featuredOrder = (CONFIG.featuredRepos || []).map((n) => n.toLowerCase());

  const fromGithub = (rawRepos || [])
    .filter((repo) => {
      if (repo.fork || repo.archived) return false;
      if ((repo.size ?? 1) === 0) return false;
      if (hiddenSet.has(repo.name.toLowerCase())) return false;
      return true;
    })
    .map((repo) => {
      const override = CONFIG.repoOverrides?.[repo.name] || {};
      const featuredIndex = featuredOrder.indexOf(repo.name.toLowerCase());

      const mergedTopics = Array.from(
        new Set([...(repo.topics || []), ...(override.topics || [])].map((x) => x.toLowerCase()))
      );

      const apkFromRelease = repo.release?.apk || null;
      const apkUrl = override.apkUrl || apkFromRelease?.url || null;
      const apkMeta = apkFromRelease
        ? {
            url: apkUrl,
            version: repo.release.tag || '',
            size: apkFromRelease.size || 0,
            name: apkFromRelease.name || `${repo.name}.apk`,
          }
        : apkUrl
          ? { url: apkUrl, version: '', size: 0, name: `${repo.name}.apk` }
          : null;

      return {
        ...repo,
        titleOverride: override.title || null,
        descriptionOverride: override.description || null,
        highlights: override.highlights || null,
        platform: override.type || repo.platform || 'tool',
        topics: mergedTopics,
        screenshots: Array.isArray(override.screenshots) ? override.screenshots : [],
        homepage: override.demoUrl || repo.homepage || null,
        apk: apkMeta,
        featured: featuredIndex !== -1,
        featuredRank: featuredIndex !== -1 ? featuredIndex : 999,
      };
    });

  const manual = (CONFIG.manualProjects || []).map((item, idx) => ({
    id: `manual-${idx}`,
    name: item.name,
    fullName: `${CONFIG.githubUsername}/${item.name}`,
    titleOverride: item.title || null,
    description: typeof item.description === 'string' ? item.description : '',
    descriptionOverride: typeof item.description === 'object' ? item.description : null,
    highlights: item.highlights || null,
    htmlUrl: item.htmlUrl || null,
    homepage: item.demoUrl || item.homepage || null,
    language: item.language || item.languages?.[0]?.name || null,
    languages: item.languages || (item.language ? [{ name: item.language, bytes: 1, percent: 100 }] : []),
    topics: (item.topics || []).map((x) => x.toLowerCase()),
    stars: item.stars || 0,
    forks: item.forks || 0,
    pushedAt: item.updatedAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString(),
    ogImageUrl: null,
    release: null,
    apk: item.apkUrl ? { url: item.apkUrl, version: item.version || '', size: 0, name: `${item.name}.apk` } : null,
    platform: item.platform || 'tool',
    screenshots: item.screenshots || [],
    featured: Boolean(item.featured),
    featuredRank: item.featured ? 100 + idx : 999,
  }));

  return [...fromGithub, ...manual];
}

function getProjectTitle(project) {
  if (project.titleOverride) {
    return pickLocalized(project.titleOverride, state.lang, project.name);
  }
  return project.name;
}

function getProjectDescription(project) {
  if (project.descriptionOverride) {
    return {
      text: pickLocalized(project.descriptionOverride, state.lang),
      isLocalized: true,
    };
  }
  if (project.description) {
    return { text: project.description, isLocalized: false };
  }
  return { text: t('noDescription'), isLocalized: true, isPlaceholder: true };
}

/* ==================== Theme & Language ==================== */

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
  if (el.themeBtn) {
    el.themeBtn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    const label = theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');
    el.themeBtn.setAttribute('aria-label', label);
    el.themeBtn.setAttribute('title', label);
  }
}

function applyLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'he';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem(LANG_KEY, state.lang);
  } catch {
    // ignore
  }

  document.title =
    state.lang === 'he'
      ? `${CONFIG.profile.name.he} | פורטפוליו פרויקטים`
      : `${CONFIG.profile.name.en} | Developer Portfolio`;

  updateStaticTexts();
  renderAll();
  if (state.activeModalProject) {
    renderModalContent(state.activeModalProject);
  }
}

function updateStaticTexts() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') node.textContent = val;
  });

  if (el.searchInput) {
    el.searchInput.placeholder = t('searchPlaceholder');
    el.searchInput.setAttribute('aria-label', t('searchAria'));
  }
  if (el.clearSearchBtn) {
    el.clearSearchBtn.setAttribute('aria-label', t('clearSearch'));
  }
  if (el.langBtn) {
    el.langBtn.textContent = t('langToggleShort');
    el.langBtn.setAttribute('aria-label', t('langToggleLabel'));
    el.langBtn.setAttribute('title', t('langToggleLabel'));
  }
  if (el.themeBtn) {
    const label = state.theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');
    el.themeBtn.setAttribute('aria-label', label);
    el.themeBtn.setAttribute('title', label);
  }
}

/* ==================== Rendering Components ==================== */

function renderPlatformBadge(platform) {
  if (platform === 'android') {
    return `<span class="badge badge--android">${ICONS.android}<span>${escapeHtml(t('badgeAndroid'))}</span></span>`;
  }
  if (platform === 'web') {
    return `<span class="badge badge--web">${ICONS.globe}<span>${escapeHtml(t('badgeWeb'))}</span></span>`;
  }
  return `<span class="badge badge--tool">${ICONS.code}<span>${escapeHtml(t('badgeTool'))}</span></span>`;
}

function renderLanguageBar(languages, { showLegend = false } = {}) {
  if (!languages || languages.length === 0) return '';
  const segments = languages
    .map(
      (l) =>
        `<span class="lang-bar__seg" style="width:${Math.max(l.percent, 2)}%;background:${langColor(l.name)}" title="${escapeHtml(l.name)} ${l.percent}%"></span>`
    )
    .join('');

  if (!showLegend) {
    const topItems = languages
      .slice(0, 3)
      .map(
        (l) =>
          `<span class="lang-dot-item"><span class="lang-dot" style="background:${langColor(l.name)}"></span>${escapeHtml(l.name)} <small>${l.percent}%</small></span>`
      )
      .join('');
    return `
      <div class="lang-block">
        <div class="lang-bar" aria-hidden="true">${segments}</div>
        <div class="lang-dots">${topItems}</div>
      </div>
    `;
  }

  const legend = languages
    .map(
      (l) => `
      <li class="lang-legend__item">
        <span class="lang-dot" style="background:${langColor(l.name)}"></span>
        <span class="lang-legend__name">${escapeHtml(l.name)}</span>
        <span class="lang-legend__pct">${l.percent}%</span>
      </li>`
    )
    .join('');

  return `
    <div class="lang-block lang-block--detailed">
      <div class="lang-bar" aria-hidden="true">${segments}</div>
      <ul class="lang-legend">${legend}</ul>
    </div>
  `;
}

function renderPhoneMockup(project, { interactive = false, screenshotIdx = 0 } = {}) {
  const title = getProjectTitle(project);
  const screenshots = project.screenshots || [];
  const hasShots = screenshots.length > 0;
  const currentShot = hasShots ? screenshots[screenshotIdx % screenshots.length] : null;

  const screenContent = currentShot
    ? `<img src="${escapeHtml(currentShot)}" alt="${escapeHtml(t('modalScreenshotAlt')(title, screenshotIdx + 1))}" class="phone-screen__img" loading="lazy" />`
    : `
      <div class="phone-screen__placeholder">
        <div class="phone-app-icon">${ICONS.android}</div>
        <div class="phone-app-title" dir="auto">${escapeHtml(project.name)}</div>
        <div class="phone-app-stack">${escapeHtml(project.language || 'Android Studio')}</div>
        <div class="phone-ui-skeleton" aria-hidden="true">
          <span class="phone-ui-row"></span>
          <span class="phone-ui-row phone-ui-row--short"></span>
          <span class="phone-ui-card"></span>
          <span class="phone-ui-card"></span>
        </div>
        ${
          interactive
            ? `<p class="phone-placeholder-hint">${escapeHtml(t('modalMockupPlaceholderSub'))}</p>`
            : ''
        }
      </div>
    `;

  const thumbs =
    interactive && screenshots.length > 1
      ? `<div class="mockup-thumbs">
          ${screenshots
            .map(
              (src, i) => `
              <button type="button" class="mockup-thumb ${i === screenshotIdx ? 'is-active' : ''}" data-shot-idx="${i}" aria-label="${escapeHtml(t('modalScreenshotAlt')(title, i + 1))}">
                <img src="${escapeHtml(src)}" alt="" loading="lazy" />
              </button>`
            )
            .join('')}
        </div>`
      : '';

  return `
    <div class="phone-mockup-wrap">
      <div class="phone-frame" aria-label="${escapeHtml(t('modalMockupPlaceholderTitle'))}">
        <div class="phone-notch" aria-hidden="true"></div>
        <div class="phone-screen">${screenContent}</div>
        <div class="phone-home-bar" aria-hidden="true"></div>
      </div>
      ${thumbs}
    </div>
  `;
}

function renderBrowserMockup(project, { interactive = false, screenshotIdx = 0 } = {}) {
  const title = getProjectTitle(project);
  const screenshots = project.screenshots || [];
  const hasShots = screenshots.length > 0;
  const currentShot = hasShots ? screenshots[screenshotIdx % screenshots.length] : null;
  const displayHost = project.homepage
    ? project.homepage.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/${project.fullName}`;

  const body = currentShot
    ? `<img src="${escapeHtml(currentShot)}" alt="${escapeHtml(t('modalScreenshotAlt')(title, screenshotIdx + 1))}" class="browser-screen__img" loading="lazy" />`
    : `
      <div class="browser-screen__preview">
        <div class="browser-preview-badge">${project.language ? escapeHtml(project.language) : 'Web'}</div>
        <div class="browser-preview-name" dir="auto">${escapeHtml(project.name)}</div>
        ${
          project.homepage
            ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="browser-preview-link">${escapeHtml(displayHost)} ${ICONS.external}</a>`
            : ''
        }
      </div>
    `;

  const thumbs =
    interactive && screenshots.length > 1
      ? `<div class="mockup-thumbs">
          ${screenshots
            .map(
              (src, i) => `
              <button type="button" class="mockup-thumb ${i === screenshotIdx ? 'is-active' : ''}" data-shot-idx="${i}">
                <img src="${escapeHtml(src)}" alt="" loading="lazy" />
              </button>`
            )
            .join('')}
        </div>`
      : '';

  return `
    <div class="browser-mockup-wrap">
      <div class="browser-frame">
        <div class="browser-chrome" aria-hidden="true">
          <span class="browser-dot"></span>
          <span class="browser-dot"></span>
          <span class="browser-dot"></span>
          <span class="browser-url" dir="ltr">${escapeHtml(displayHost)}</span>
        </div>
        <div class="browser-screen">${body}</div>
      </div>
      ${thumbs}
    </div>
  `;
}

function renderHero() {
  const p = CONFIG.profile;
  const gh = state.profile;
  const displayName = pickLocalized(p.name, state.lang, gh?.name || CONFIG.githubUsername);
  const role = pickLocalized(p.role, state.lang);
  const bio = pickLocalized(p.bio, state.lang, gh?.bio || '');
  const availability = pickLocalized(p.availability, state.lang);
  const avatar = gh?.avatarUrl || `https://github.com/${CONFIG.githubUsername}.png`;

  const totalRepos = state.projects.length;
  const totalStars = state.projects.reduce((sum, r) => sum + (r.stars || 0), 0);
  const uniqueLangs = new Set();
  state.projects.forEach((r) => {
    (r.languages || []).forEach((l) => uniqueLangs.add(l.name));
    if (r.language) uniqueLangs.add(r.language);
  });

  if (el.brandName) el.brandName.textContent = displayName;
  if (el.heroAvatar) {
    el.heroAvatar.src = avatar;
    el.heroAvatar.alt = displayName;
  }
  if (el.heroAvailability) el.heroAvailability.textContent = availability;
  if (el.heroName) el.heroName.textContent = displayName;
  if (el.heroRole) el.heroRole.textContent = role;
  if (el.heroBio) el.heroBio.textContent = bio;
  if (el.heroGithubLink) el.heroGithubLink.href = p.links.github || gh?.htmlUrl || '#';

  if (el.heroStats) {
    el.heroStats.innerHTML = `
      <div class="stat-pill">
        <span class="stat-pill__value">${totalRepos}</span>
        <span class="stat-pill__label">${escapeHtml(t('heroStatRepos'))}</span>
      </div>
      <div class="stat-pill">
        <span class="stat-pill__value">${uniqueLangs.size}</span>
        <span class="stat-pill__label">${escapeHtml(t('heroStatLanguages'))}</span>
      </div>
      ${
        totalStars > 0
          ? `<div class="stat-pill">
              <span class="stat-pill__value">${totalStars}</span>
              <span class="stat-pill__label">${escapeHtml(t('heroStatStars'))}</span>
            </div>`
          : ''
      }
    `;
  }
}

function renderFeatured() {
  if (!el.featuredGrid || !el.featuredSection) return;
  const featured = state.projects
    .filter((p) => p.featured)
    .sort((a, b) => a.featuredRank - b.featuredRank);

  if (featured.length === 0) {
    el.featuredSection.hidden = true;
    return;
  }
  el.featuredSection.hidden = false;

  el.featuredGrid.innerHTML = featured
    .map((project, index) => {
      const title = getProjectTitle(project);
      const desc = getProjectDescription(project);
      const highlights = project.highlights ? pickLocalized(project.highlights, state.lang, []) : [];
      const isSpotlight = index === 0 && project.platform === 'android';

      const visual =
        project.platform === 'android'
          ? renderPhoneMockup(project)
          : renderBrowserMockup(project);

      return `
        <article class="featured-card ${isSpotlight ? 'featured-card--spotlight' : ''}" data-project="${escapeHtml(project.name)}">
          <div class="featured-card__visual">${visual}</div>
          <div class="featured-card__body">
            <div class="featured-card__meta">
              ${renderPlatformBadge(project.platform)}
              <span class="badge badge--featured">${escapeHtml(t('badgeFeatured'))}</span>
            </div>
            <h3 class="featured-card__title">${escapeHtml(title)}</h3>
            <p class="featured-card__desc" ${desc.isLocalized ? '' : 'dir="auto"'}>${escapeHtml(desc.text)}</p>
            ${
              Array.isArray(highlights) && highlights.length > 0
                ? `<ul class="featured-highlights">
                    ${highlights.map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`).join('')}
                  </ul>`
                : ''
            }
            ${renderLanguageBar(project.languages)}
            <div class="card-actions">
              <button type="button" class="btn btn--primary" data-open-modal="${escapeHtml(project.name)}">
                ${escapeHtml(t('btnDetails'))}
              </button>
              ${
                project.apk
                  ? `<a href="${escapeHtml(project.apk.url)}" class="btn btn--accent" download>
                      ${ICONS.download}<span>${escapeHtml(t('btnDownloadApk'))}</span>
                    </a>`
                  : ''
              }
              ${
                project.homepage
                  ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                      ${ICONS.external}<span>${escapeHtml(t('btnLiveDemo'))}</span>
                    </a>`
                  : ''
              }
              ${
                project.htmlUrl
                  ? `<a href="${escapeHtml(project.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
                      ${ICONS.github}<span>${escapeHtml(t('btnCode'))}</span>
                    </a>`
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function buildFilterPills() {
  if (!el.filterPills) return;

  const topicCounts = new Map();
  const langCounts = new Map();

  state.projects.forEach((p) => {
    (p.topics || []).forEach((topic) => {
      topicCounts.set(topic, (topicCounts.get(topic) || 0) + 1);
    });
    if (p.language) {
      langCounts.set(p.language, (langCounts.get(p.language) || 0) + 1);
    }
  });

  // Combine top topics + primary languages without duplicate labels
  const pills = [{ id: 'all', label: t('filterAll'), count: state.projects.length, dot: null }];
  const seenLabels = new Set();

  Array.from(topicCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .forEach(([topic, count]) => {
      seenLabels.add(topic.toLowerCase());
      pills.push({ id: `topic:${topic}`, label: `#${topic}`, count, dot: null });
    });

  Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .forEach(([lang, count]) => {
      if (seenLabels.has(lang.toLowerCase())) return;
      pills.push({ id: `lang:${lang}`, label: lang, count, dot: langColor(lang) });
    });

  el.filterPills.innerHTML = pills
    .map(
      (pill) => `
      <button
        type="button"
        class="filter-pill ${state.activeFilter === pill.id ? 'is-active' : ''}"
        data-filter="${escapeHtml(pill.id)}"
        aria-pressed="${state.activeFilter === pill.id ? 'true' : 'false'}"
      >
        ${pill.dot ? `<span class="lang-dot" style="background:${pill.dot}"></span>` : ''}
        <span>${escapeHtml(pill.label)}</span>
        <span class="filter-pill__count">${pill.count}</span>
      </button>`
    )
    .join('');
}

function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();

  let list = state.projects.filter((p) => {
    if (state.activeFilter.startsWith('topic:')) {
      const topic = state.activeFilter.slice(6);
      if (!(p.topics || []).includes(topic)) return false;
    } else if (state.activeFilter.startsWith('lang:')) {
      const lang = state.activeFilter.slice(5);
      const hasLang =
        p.language === lang || (p.languages || []).some((l) => l.name === lang);
      if (!hasLang) return false;
    }

    if (q) {
      const haystack = [
        p.name,
        getProjectTitle(p),
        getProjectDescription(p).text,
        p.description,
        p.language,
        ...(p.topics || []),
        ...(p.languages || []).map((l) => l.name),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    if (state.sortBy === 'stars') {
      return (b.stars || 0) - (a.stars || 0) || new Date(b.pushedAt) - new Date(a.pushedAt);
    }
    if (state.sortBy === 'updated') {
      return new Date(b.pushedAt || b.updatedAt) - new Date(a.pushedAt || a.updatedAt);
    }
    if (state.sortBy === 'name') {
      return getProjectTitle(a).localeCompare(getProjectTitle(b), state.lang);
    }
    // Default: featured first, then recently pushed
    if (a.featuredRank !== b.featuredRank) return a.featuredRank - b.featuredRank;
    return new Date(b.pushedAt || b.updatedAt) - new Date(a.pushedAt || a.updatedAt);
  });

  return list;
}

function renderProjectsGrid() {
  if (!el.projectsGrid) return;
  const list = getFilteredProjects();

  if (el.resultsCount) {
    el.resultsCount.textContent = t('resultsCount')(list.length);
  }
  if (el.clearSearchBtn) {
    el.clearSearchBtn.hidden = state.search.length === 0;
  }

  if (list.length === 0) {
    el.projectsGrid.innerHTML = '';
    if (el.emptyState) el.emptyState.hidden = false;
    return;
  }

  if (el.emptyState) el.emptyState.hidden = true;

  el.projectsGrid.innerHTML = list
    .map((project) => {
      const title = getProjectTitle(project);
      const desc = getProjectDescription(project);
      const updated = formatRelativeDate(project.pushedAt || project.updatedAt, state.lang);
      const coverImg =
        project.screenshots?.[0] ||
        (CONFIG.showGithubOgImages && project.ogImageUrl ? project.ogImageUrl : null);

      return `
        <article class="project-card" data-project="${escapeHtml(project.name)}">
          ${
            coverImg
              ? `<div class="project-card__cover">
                  <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(title)}" loading="lazy" />
                </div>`
              : ''
          }
          <div class="project-card__inner">
            <div class="project-card__top">
              ${renderPlatformBadge(project.platform)}
              <div class="project-card__stats">
                ${
                  project.stars > 0
                    ? `<span class="meta-stat" title="Stars">${ICONS.star}${project.stars}</span>`
                    : ''
                }
                ${
                  project.forks > 0
                    ? `<span class="meta-stat" title="Forks">${ICONS.fork}${project.forks}</span>`
                    : ''
                }
              </div>
            </div>

            <h3 class="project-card__title">
              <button type="button" class="project-card__title-btn" data-open-modal="${escapeHtml(project.name)}">
                ${escapeHtml(title)}
              </button>
            </h3>

            <p class="project-card__desc ${desc.isPlaceholder ? 'is-muted' : ''}" ${desc.isLocalized ? '' : 'dir="auto"'}>
              ${escapeHtml(desc.text)}
            </p>

            ${
              project.topics.length > 0
                ? `<div class="topic-list">
                    ${project.topics
                      .slice(0, 4)
                      .map((topic) => `<span class="topic-chip">#${escapeHtml(topic)}</span>`)
                      .join('')}
                  </div>`
                : ''
            }

            <div class="project-card__footer">
              ${renderLanguageBar(project.languages)}
              <div class="project-card__bottom-row">
                <span class="project-card__date">${escapeHtml(t('updatedPrefix'))} ${escapeHtml(updated)}</span>
                <div class="project-card__links">
                  ${
                    project.apk
                      ? `<a href="${escapeHtml(project.apk.url)}" class="icon-link icon-link--accent" download title="${escapeHtml(t('btnDownloadApk'))}" aria-label="${escapeHtml(t('btnDownloadApk'))}">${ICONS.download}</a>`
                      : ''
                  }
                  ${
                    project.homepage
                      ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="icon-link" title="${escapeHtml(t('btnLiveDemo'))}" aria-label="${escapeHtml(t('btnLiveDemo'))}">${ICONS.external}</a>`
                      : ''
                  }
                  ${
                    project.htmlUrl
                      ? `<a href="${escapeHtml(project.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="icon-link" title="${escapeHtml(t('btnCode'))}" aria-label="${escapeHtml(t('btnCode'))}">${ICONS.github}</a>`
                      : ''
                  }
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderSkills() {
  if (!el.skillsGrid) return;

  // Aggregate bytes across all GitHub projects
  const totals = new Map();
  let grandTotal = 0;
  state.projects.forEach((p) => {
    (p.languages || []).forEach((l) => {
      if (l.bytes) {
        totals.set(l.name, (totals.get(l.name) || 0) + l.bytes);
        grandTotal += l.bytes;
      }
    });
  });

  const topLangs = Array.from(totals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: grandTotal > 0 ? Number(((bytes / grandTotal) * 100).toFixed(1)) : 0,
    }));

  const cardsHtml = (CONFIG.skills || [])
    .map(
      (group) => `
      <div class="skill-card">
        <h3 class="skill-card__title">${escapeHtml(pickLocalized(group.category, state.lang))}</h3>
        <div class="skill-chips">
          ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const langCardHtml =
    topLangs.length > 0
      ? `
      <div class="skill-card skill-card--wide">
        <h3 class="skill-card__title">${escapeHtml(t('skillsFromGithub'))}</h3>
        ${renderLanguageBar(topLangs, { showLegend: true })}
      </div>`
      : '';

  el.skillsGrid.innerHTML = `${cardsHtml}${langCardHtml}`;
}

function renderContactAndFooter() {
  if (el.contactActions) {
    const email = getEmailAddress();
    const { github, linkedin } = CONFIG.profile.links;

    el.contactActions.innerHTML = `
      ${
        email
          ? `<button type="button" class="btn btn--primary" id="copy-email-btn">
              ${ICONS.copy}<span>${escapeHtml(t('contactCopyEmail'))}</span>
            </button>
            <button type="button" class="btn btn--secondary" id="open-email-btn">
              ${ICONS.mail}<span>${escapeHtml(t('contactSendEmail'))}</span>
            </button>`
          : ''
      }
      ${
        github
          ? `<a href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer" class="btn ${email ? 'btn--secondary' : 'btn--primary'}">
              ${ICONS.github}<span>${escapeHtml(t('contactGithub'))}</span>
            </a>`
          : ''
      }
      ${
        linkedin
          ? `<a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
              ${ICONS.linkedin}<span>${escapeHtml(t('contactLinkedin'))}</span>
            </a>`
          : ''
      }
    `;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(email);
          showToast(t('toastEmailCopied'));
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    }
    const openBtn = document.getElementById('open-email-btn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        window.location.href = `mailto:${email}`;
      });
    }
  }

  if (el.contactFormWrap) {
    const formId = CONFIG.profile.links.formspreeId;
    if (formId) {
      el.contactFormWrap.hidden = false;
      el.contactFormWrap.innerHTML = `
        <form class="contact-form" action="https://formspree.io/f/${escapeHtml(formId)}" method="POST">
          <div class="form-row">
            <label>
              <span>${escapeHtml(t('contactFormName'))}</span>
              <input type="text" name="name" required />
            </label>
            <label>
              <span>${escapeHtml(t('contactFormEmail'))}</span>
              <input type="email" name="email" required />
            </label>
          </div>
          <label>
            <span>${escapeHtml(t('contactFormMessage'))}</span>
            <textarea name="message" rows="4" required></textarea>
          </label>
          <button type="submit" class="btn btn--primary">${escapeHtml(t('contactFormSubmit'))}</button>
        </form>
      `;
    } else {
      el.contactFormWrap.hidden = true;
    }
  }

  if (el.footerSynced) {
    if (state.generatedAt) {
      const formatted = new Date(state.generatedAt).toLocaleDateString(
        state.lang === 'he' ? 'he-IL' : 'en-US',
        { year: 'numeric', month: 'short', day: 'numeric' }
      );
      el.footerSynced.textContent = `${t('footerSynced')} ${formatted}`;
    } else {
      el.footerSynced.textContent = '';
    }
  }
}

/* ==================== Project Detail Modal ==================== */

function renderModalContent(project) {
  if (!el.modalBody) return;
  const title = getProjectTitle(project);
  const desc = getProjectDescription(project);
  const highlights = project.highlights ? pickLocalized(project.highlights, state.lang, []) : [];

  const visual =
    project.platform === 'android'
      ? renderPhoneMockup(project, { interactive: true, screenshotIdx: state.activeScreenshotIdx })
      : renderBrowserMockup(project, { interactive: true, screenshotIdx: state.activeScreenshotIdx });

  // QR code target: direct APK download if available, otherwise GitHub repo / live demo
  const qrTargetUrl = project.apk?.url || project.homepage || project.htmlUrl || '';
  let qrSvg = '';
  if (qrTargetUrl && (project.platform === 'android' || project.apk)) {
    try {
      qrSvg = generateQrSvg(qrTargetUrl, {
        label: project.apk ? t('modalApkScan') : t('modalQrRepoScan'),
      });
    } catch {
      qrSvg = '';
    }
  }

  const apkPanel =
    project.platform === 'android' || project.apk
      ? `
      <div class="apk-panel">
        <div class="apk-panel__info">
          <h4>${ICONS.phone} ${escapeHtml(project.apk ? t('modalApkTitle') : t('modalQrRepoTitle'))}</h4>
          ${
            project.apk
              ? `
                <p class="apk-panel__meta">
                  ${project.apk.version ? `<span class="badge badge--featured">${escapeHtml(project.apk.version)}</span>` : ''}
                  ${project.apk.size ? `<span>${escapeHtml(formatFileSize(project.apk.size))}</span>` : ''}
                </p>
                <p class="apk-panel__sub">${escapeHtml(t('modalApkScan'))}</p>
                <a href="${escapeHtml(project.apk.url)}" class="btn btn--accent" download>
                  ${ICONS.download}<span>${escapeHtml(t('btnDownloadApk'))}</span>
                </a>`
              : `
                <p class="apk-panel__sub">${escapeHtml(t('modalQrRepoScan'))}</p>
                <p class="apk-panel__hint">${escapeHtml(t('modalNoApkHint'))}</p>`
          }
        </div>
        ${qrSvg ? `<div class="apk-panel__qr" aria-hidden="false">${qrSvg}</div>` : ''}
      </div>`
      : '';

  el.modalBody.innerHTML = `
    <div class="modal-header">
      <div class="modal-header__badges">
        ${renderPlatformBadge(project.platform)}
        ${project.license ? `<span class="badge">${escapeHtml(project.license)}</span>` : ''}
      </div>
      <div class="modal-header__actions">
        <button type="button" class="icon-btn" id="modal-copy-link" title="${escapeHtml(t('btnCopyLink'))}" aria-label="${escapeHtml(t('btnCopyLink'))}">
          ${ICONS.link}
        </button>
        <button type="button" class="icon-btn" id="modal-close-btn" title="${escapeHtml(t('btnClose'))}" aria-label="${escapeHtml(t('btnClose'))}">
          ${ICONS.close}
        </button>
      </div>
    </div>

    <div class="modal-layout">
      <div class="modal-visual">${visual}</div>
      <div class="modal-info">
        <h2 id="modal-title" class="modal-title">${escapeHtml(title)}</h2>
        <p class="modal-desc" ${desc.isLocalized ? '' : 'dir="auto"'}>${escapeHtml(desc.text)}</p>

        ${
          Array.isArray(highlights) && highlights.length > 0
            ? `<div class="modal-section">
                <h3>${escapeHtml(t('modalHighlights'))}</h3>
                <ul class="featured-highlights">
                  ${highlights.map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`).join('')}
                </ul>
              </div>`
            : ''
        }

        ${apkPanel}

        ${
          project.languages?.length > 0
            ? `<div class="modal-section">
                <h3>${escapeHtml(t('modalLanguages'))}</h3>
                ${renderLanguageBar(project.languages, { showLegend: true })}
              </div>`
            : ''
        }

        ${
          project.topics?.length > 0
            ? `<div class="modal-section">
                <h3>${escapeHtml(t('modalTopics'))}</h3>
                <div class="topic-list">
                  ${project.topics.map((topic) => `<span class="topic-chip">#${escapeHtml(topic)}</span>`).join('')}
                </div>
              </div>`
            : ''
        }

        <div class="card-actions modal-cta">
          ${
            project.homepage
              ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                  ${ICONS.external}<span>${escapeHtml(t('btnLiveDemo'))}</span>
                </a>`
              : ''
          }
          ${
            project.htmlUrl
              ? `<a href="${escapeHtml(project.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                  ${ICONS.github}<span>${escapeHtml(t('btnCode'))}</span>
                </a>`
              : ''
          }
        </div>
      </div>
    </div>
  `;

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-copy-link')?.addEventListener('click', async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#project=${encodeURIComponent(project.name)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t('toastLinkCopied'));
    } catch {
      window.location.hash = `project=${encodeURIComponent(project.name)}`;
    }
  });

  el.modalBody.querySelectorAll('[data-shot-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeScreenshotIdx = Number(btn.getAttribute('data-shot-idx')) || 0;
      renderModalContent(project);
    });
  });
}

function openModal(projectName, { pushHash = true } = {}) {
  const project = state.projects.find(
    (p) => p.name.toLowerCase() === String(projectName).toLowerCase()
  );
  if (!project || !el.modal) return;

  state.lastFocusedElement = document.activeElement;
  state.activeModalProject = project;
  state.activeScreenshotIdx = 0;

  renderModalContent(project);
  el.modal.hidden = false;
  requestAnimationFrame(() => el.modal.classList.add('is-open'));
  document.body.classList.add('modal-open');

  if (pushHash) {
    history.replaceState(null, '', `#project=${encodeURIComponent(project.name)}`);
  }

  document.getElementById('modal-close-btn')?.focus();
}

function closeModal() {
  if (!el.modal || el.modal.hidden) return;
  el.modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  state.activeModalProject = null;

  setTimeout(() => {
    if (!state.activeModalProject) el.modal.hidden = true;
  }, 180);

  if (window.location.hash.startsWith('#project=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

function checkDeepLink() {
  const match = window.location.hash.match(/^#project=(.+)$/);
  if (match?.[1]) {
    const name = decodeURIComponent(match[1]);
    openModal(name, { pushHash: false });
  }
}

/* ==================== Master Render & Events ==================== */

function renderAll() {
  renderHero();
  renderFeatured();
  buildFilterPills();
  renderProjectsGrid();
  renderSkills();
  renderContactAndFooter();
}

function bindEvents() {
  el.themeBtn?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  el.langBtn?.addEventListener('click', () => {
    applyLanguage(state.lang === 'he' ? 'en' : 'he');
  });

  el.searchInput?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProjectsGrid();
  });

  el.clearSearchBtn?.addEventListener('click', () => {
    state.search = '';
    if (el.searchInput) {
      el.searchInput.value = '';
      el.searchInput.focus();
    }
    renderProjectsGrid();
  });

  el.sortSelect?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProjectsGrid();
  });

  el.resetFiltersBtn?.addEventListener('click', () => {
    state.search = '';
    state.activeFilter = 'all';
    if (el.searchInput) el.searchInput.value = '';
    buildFilterPills();
    renderProjectsGrid();
  });

  // Event delegation for filter pills & modal triggers
  document.addEventListener('click', (e) => {
    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      state.activeFilter = filterBtn.getAttribute('data-filter');
      buildFilterPills();
      renderProjectsGrid();
      return;
    }

    const modalTrigger = e.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openModal(modalTrigger.getAttribute('data-open-modal'));
      return;
    }

    if (e.target === el.modal) {
      closeModal();
    }
  });

  // Keyboard shortcuts: '/' focuses search, 'Escape' closes modal or clears search, Tab trap in modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.activeModalProject) {
        closeModal();
      } else if (document.activeElement === el.searchInput && state.search) {
        state.search = '';
        el.searchInput.value = '';
        renderProjectsGrid();
      }
      return;
    }

    if (
      e.key === '/' &&
      !state.activeModalProject &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      el.searchInput?.focus();
      el.searchInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Focus trap inside modal
    if (e.key === 'Tab' && state.activeModalProject && el.modal) {
      const focusables = el.modal.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('hashchange', checkDeepLink);
}

async function init() {
  el.brandName = document.getElementById('brand-name');
  el.themeBtn = document.getElementById('theme-toggle');
  el.langBtn = document.getElementById('lang-toggle');
  el.heroAvatar = document.getElementById('hero-avatar');
  el.heroAvailability = document.getElementById('hero-availability');
  el.heroName = document.getElementById('hero-name');
  el.heroRole = document.getElementById('hero-role');
  el.heroBio = document.getElementById('hero-bio');
  el.heroGithubLink = document.getElementById('hero-github-link');
  el.heroStats = document.getElementById('hero-stats');
  el.errorBanner = document.getElementById('error-banner');
  el.featuredSection = document.getElementById('featured');
  el.featuredGrid = document.getElementById('featured-grid');
  el.searchInput = document.getElementById('search-input');
  el.clearSearchBtn = document.getElementById('clear-search');
  el.sortSelect = document.getElementById('sort-select');
  el.filterPills = document.getElementById('filter-pills');
  el.resultsCount = document.getElementById('results-count');
  el.projectsGrid = document.getElementById('projects-grid');
  el.emptyState = document.getElementById('empty-state');
  el.resetFiltersBtn = document.getElementById('reset-filters');
  el.skillsGrid = document.getElementById('skills-grid');
  el.contactActions = document.getElementById('contact-actions');
  el.contactFormWrap = document.getElementById('contact-form-wrap');
  el.footerSynced = document.getElementById('footer-synced');
  el.modal = document.getElementById('project-modal');
  el.modalBody = document.getElementById('modal-body');
  el.toast = document.getElementById('toast');

  applyTheme(state.theme);
  updateStaticTexts();
  bindEvents();

  const { data, fromCache } = await loadPortfolioData();
  state.profile = data.profile;
  state.generatedAt = data.generatedAt;
  state.projects = normalizeProjects(data.repos);
  state.usingFallbackCache = fromCache;

  if (el.errorBanner) {
    el.errorBanner.hidden = !fromCache;
  }

  renderAll();
  checkDeepLink();
}

init();
