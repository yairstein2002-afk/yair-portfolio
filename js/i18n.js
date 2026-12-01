/**
 * Bilingual dictionary (Hebrew RTL / English LTR) & localization helpers.
 */

export const TRANSLATIONS = {
  he: {
    skipToContent: 'דלג לתוכן הראשי',
    navFeatured: 'נבחרים',
    navProjects: 'פרויקטים',
    navSkills: 'טכנולוגיות',
    navContact: 'יצירת קשר',
    themeToggleDark: 'עבור למצב כהה',
    themeToggleLight: 'עבור למצב בהיר',
    langToggleLabel: 'Switch to English',
    langToggleShort: 'EN',

    heroCtaProjects: 'לכל הפרויקטים',
    heroCtaGithub: 'פרופיל GitHub',
    heroStatRepos: 'פרויקטים ציבוריים',
    heroStatStars: 'כוכבים',
    heroStatLanguages: 'שפות פיתוח',

    featuredTitle: 'פרויקטים נבחרים',
    featuredSubtitle: 'הצצה מקרוב לפרויקטים בולטים — כולל אפליקציית האנדרואיד מ-Android Studio.',
    badgeAndroid: 'אפליקציית Android',
    badgeWeb: 'אפליקציית Web',
    badgeTool: 'פרויקט קוד',
    badgeFeatured: 'נבחר',

    projectsTitle: 'כל הפרויקטים מ-GitHub',
    projectsSubtitle: 'מתעדכן אוטומטית מהחשבון דרך GitHub Actions — ללא מגבלות API.',
    searchPlaceholder: 'חיפוש לפי שם, תיאור, טכנולוגיה... (לחץ /)',
    searchAria: 'חיפוש פרויקטים',
    clearSearch: 'נקה חיפוש',
    sortLabel: 'מיון:',
    sortFeatured: 'מומלצים',
    sortUpdated: 'עודכן לאחרונה',
    sortStars: 'הכי הרבה כוכבים',
    sortName: 'לפי שם (א-ת)',
    filterAll: 'הכול',
    resultsCount: (n) => (n === 1 ? 'פרויקט אחד מוצג' : `${n} פרויקטים מוצגים`),
    emptyTitle: 'לא נמצאו פרויקטים מתאימים',
    emptySubtitle: 'נסה לשנות את מילות החיפוש או לאפס את הסינון.',
    resetFilters: 'אפס סינון',
    errorBanner: 'לא ניתן לטעון נתונים מעודכנים כרגע — מוצגת הגרסה השמורה האחרונה.',

    btnDetails: 'פרטים ותצוגה',
    btnLiveDemo: 'הדגמה חיה',
    btnCode: 'קוד ב-GitHub',
    btnDownloadApk: 'הורד APK',
    btnViewRelease: 'גרסה אחרונה',
    btnCopyLink: 'העתק קישור לפרויקט',
    btnClose: 'סגור',
    noDescription: 'אין תיאור זמין בריפוזיטורי עדיין.',
    updatedPrefix: 'עודכן',

    modalHighlights: 'נקודות עיקריות',
    modalLanguages: 'התפלגות שפות',
    modalTopics: 'תגיות וטכנולוגיות',
    modalApkTitle: 'הורדת האפליקציה לאנדרואיד',
    modalApkScan: 'סרוק מהטלפון להורדה מהירה של ה-APK',
    modalQrRepoTitle: 'פתיחה מהירה מהנייד',
    modalQrRepoScan: 'סרוק מהטלפון לפתיחת עמוד הפרויקט ב-GitHub',
    modalNoApkHint: 'כאשר תעלה קובץ APK ל-GitHub Releases בריפו הזה, כפתור ההורדה הישירה וגרסת האפליקציה יופיעו כאן אוטומטית.',
    modalMockupPlaceholderTitle: 'תצוגת אפליקציית Android',
    modalMockupPlaceholderSub: 'הוסף צילומי מסך ב-assets/screenshots/ ועדכן ב-config.js',
    modalScreenshotAlt: (name, idx) => `צילום מסך ${idx} של ${name}`,

    skillsTitle: 'טכנולוגיות וכלים',
    skillsSubtitle: 'שילוב של כישורי ליבה ושפות שנאספו אוטומטית מהפרויקטים שלי ב-GitHub.',
    skillsFromGithub: 'השפות הנפוצות בפרויקטים',

    contactTitle: 'בואו נדבר',
    contactSubtitle: 'מחפש מפתח Android או Web? רוצה לשתף פעולה בפרויקט? אשמח לשמוע ממך.',
    contactCopyEmail: 'העתק כתובת מייל',
    contactSendEmail: 'שלח מייל',
    contactGithub: 'GitHub',
    contactLinkedin: 'LinkedIn',
    contactFormName: 'שם מלא',
    contactFormEmail: 'אימייל',
    contactFormMessage: 'הודעה',
    contactFormSubmit: 'שלח הודעה',

    toastEmailCopied: 'כתובת המייל הועתקה ללוח!',
    toastLinkCopied: 'הקישור לפרויקט הועתק!',
    footerSynced: 'סונכרן לאחרונה:',
    footerBuiltWith: 'נבנה עם HTML, CSS ו-JS נקי · מאוחסן ב-GitHub Pages',
  },

  en: {
    skipToContent: 'Skip to main content',
    navFeatured: 'Featured',
    navProjects: 'Projects',
    navSkills: 'Skills',
    navContact: 'Contact',
    themeToggleDark: 'Switch to dark mode',
    themeToggleLight: 'Switch to light mode',
    langToggleLabel: 'עבור לעברית',
    langToggleShort: 'עב',

    heroCtaProjects: 'Explore Projects',
    heroCtaGithub: 'GitHub Profile',
    heroStatRepos: 'Public Repos',
    heroStatStars: 'Stars',
    heroStatLanguages: 'Languages',

    featuredTitle: 'Featured Projects',
    featuredSubtitle: 'A closer look at highlighted builds — including my native Android Studio app.',
    badgeAndroid: 'Android App',
    badgeWeb: 'Web App',
    badgeTool: 'Code Project',
    badgeFeatured: 'Featured',

    projectsTitle: 'All GitHub Projects',
    projectsSubtitle: 'Synced automatically via GitHub Actions — fast, static, and rate-limit free.',
    searchPlaceholder: 'Search by name, description, stack... (press /)',
    searchAria: 'Search projects',
    clearSearch: 'Clear search',
    sortLabel: 'Sort:',
    sortFeatured: 'Featured',
    sortUpdated: 'Recently updated',
    sortStars: 'Most stars',
    sortName: 'Name (A-Z)',
    filterAll: 'All',
    resultsCount: (n) => (n === 1 ? 'Showing 1 project' : `Showing ${n} projects`),
    emptyTitle: 'No matching projects found',
    emptySubtitle: 'Try adjusting your search query or clearing active filters.',
    resetFilters: 'Reset filters',
    errorBanner: 'Could not fetch fresh data right now — showing the last cached snapshot.',

    btnDetails: 'Details & Preview',
    btnLiveDemo: 'Live Demo',
    btnCode: 'GitHub Code',
    btnDownloadApk: 'Download APK',
    btnViewRelease: 'Latest Release',
    btnCopyLink: 'Copy project link',
    btnClose: 'Close',
    noDescription: 'No repository description provided yet.',
    updatedPrefix: 'Updated',

    modalHighlights: 'Key Highlights',
    modalLanguages: 'Language Breakdown',
    modalTopics: 'Topics & Tech',
    modalApkTitle: 'Download for Android',
    modalApkScan: 'Scan with your phone to download the APK directly',
    modalQrRepoTitle: 'Open on Mobile',
    modalQrRepoScan: 'Scan with your phone to open this project on GitHub',
    modalNoApkHint: 'Once you publish an APK asset under GitHub Releases for this repo, the direct download button and version badge will appear here automatically.',
    modalMockupPlaceholderTitle: 'Android App Preview',
    modalMockupPlaceholderSub: 'Drop screenshots into assets/screenshots/ and reference them in config.js',
    modalScreenshotAlt: (name, idx) => `${name} screenshot ${idx}`,

    skillsTitle: 'Skills & Technologies',
    skillsSubtitle: 'Core stack combined with languages detected automatically from GitHub repositories.',
    skillsFromGithub: 'Top Languages Across Repos',

    contactTitle: "Let's Connect",
    contactSubtitle: 'Looking for an Android or Web developer, or want to collaborate on a project? Feel free to reach out.',
    contactCopyEmail: 'Copy Email',
    contactSendEmail: 'Send Email',
    contactGithub: 'GitHub',
    contactLinkedin: 'LinkedIn',
    contactFormName: 'Your name',
    contactFormEmail: 'Email address',
    contactFormMessage: 'Message',
    contactFormSubmit: 'Send Message',

    toastEmailCopied: 'Email address copied to clipboard!',
    toastLinkCopied: 'Direct project link copied!',
    footerSynced: 'Last synced:',
    footerBuiltWith: 'Built with vanilla HTML, CSS & JS · Hosted on GitHub Pages',
  },
};

export function pickLocalized(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value.he || value.en || fallback;
}

export function formatRelativeDate(isoString, lang) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  const diffMs = date.getTime() - Date.now();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  try {
    const rtf = new Intl.RelativeTimeFormat(lang === 'he' ? 'he-IL' : 'en-US', {
      numeric: 'auto',
    });
    if (Math.abs(diffDays) < 1) {
      const diffHours = Math.round(diffMs / (1000 * 60 * 60));
      return rtf.format(diffHours, 'hour');
    }
    if (Math.abs(diffDays) < 30) {
      return rtf.format(diffDays, 'day');
    }
    const diffMonths = Math.round(diffDays / 30);
    if (Math.abs(diffMonths) < 12) {
      return rtf.format(diffMonths, 'month');
    }
    const diffYears = Math.round(diffDays / 365);
    return rtf.format(diffYears, 'year');
  } catch {
    return date.toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US');
  }
}

export function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let value = bytes;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(value >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`;
}
