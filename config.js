/**
 * קובץ ההגדרות המרכזי של הפורטפוליו
 * Central Portfolio Configuration — edit this single file to customize content,
 * pin projects, add Android screenshots, or override bilingual descriptions.
 */

export const CONFIG = {
  githubUsername: 'yairstein2002-afk',
  defaultLang: 'he', // 'he' | 'en'

  // Set to true if you want GitHub's auto-generated OpenGraph cards on regular repos
  showGithubOgImages: false,

  // Personal profile (overrides empty fields from GitHub API)
  profile: {
    name: {
      he: 'יאיר שטיין',
      en: 'Yair Stein',
    },
    role: {
      he: 'מפתח תוכנה · Android ו-Web',
      en: 'Software Developer · Android & Web',
    },
    bio: {
      he: 'מפתח אפליקציות אנדרואיד ואתרי ווב מודרניים. אוהב לבנות מוצרים נקיים, מהירים ושימושיים — מאפליקציות נייטיב ב-Android Studio ועד מערכות Full-Stack.',
      en: 'Building modern Android applications and web experiences. Passionate about clean, fast, practical software — from native Android Studio apps to full-stack web systems.',
    },
    location: {
      he: 'ישראל',
      en: 'Israel',
    },
    availability: {
      he: 'פתוח להזדמנויות ופרויקטים',
      en: 'Open to opportunities',
    },
    links: {
      github: 'https://github.com/yairstein2002-afk',
      // עדכן את כתובת הלינקדאין שלך כאן:
      linkedin: 'https://www.linkedin.com',
      // המייל מפוצל להגנה מספאם — עדכן את השם והדומיין שלך (למשל user: 'yair', domain: 'gmail.com'):
      emailUser: '',
      emailDomain: '',
      // אופציונלי: מזהה טופס מ-Formspree (למשל 'xqkrabcd') להצגת טופס יצירת קשר
      formspreeId: '',
    },
  },

  // ריפוזיטוריז שלא יוצגו באתר (למשל הריפו של האתר עצמו)
  hideRepos: ['yairstein2002-afk', 'yairstein2002-afk.github.io', 'portfolio', 'yair-portfolio'],

  // פרויקטים מוצמדים שיופיעו באזור ה-Featured בראש העמוד (לפי סדר)
  featuredRepos: ['phone-pro', 'british-english-vault', 'RecipeMaster'],

  // התאמות אישיות לפרויקטים (תיאורים דו-לשוניים, תגיות, צילומי מסך, קישור APK ידני)
  repoOverrides: {
    'phone-pro': {
      type: 'android',
      title: {
        he: 'Phone Pro — מנהל אנשי קשר',
        en: 'Phone Pro — Contact Manager',
      },
      description: {
        he: 'אפליקציית אנדרואיד מתקדמת לניהול אנשי קשר, שנבנתה ב-Android Studio עם Java ו-SharedPreferences לשמירה מקומית מהירה ונוחה.',
        en: 'An advanced native Android contact manager built in Android Studio using Java and SharedPreferences for fast local persistence.',
      },
      highlights: {
        he: [
          'פיתוח נייטיב מלא ב-Android Studio ובשפת Java',
          'שמירה וטעינה מקומית מהירה באמצעות SharedPreferences',
          'ניהול, חיפוש ועריכה נוחה של אנשי קשר בממשק נקי',
        ],
        en: [
          'Native Android application built in Android Studio with Java',
          'Fast local data persistence powered by SharedPreferences',
          'Clean interface for organizing, searching, and managing contacts',
        ],
      },
      topics: ['android', 'android-studio', 'java', 'mobile'],
      // הוסף צילומי מסך לתיקיית assets/screenshots/ ורשום כאן את הנתיבים:
      // לדוגמה: ['assets/screenshots/phone-pro-1.png', 'assets/screenshots/phone-pro-2.png']
      screenshots: [],
      // אופציונלי: אם תעלה קובץ .apk כ-Release ב-GitHub, האתר יזהה אותו אוטומטית.
      // אפשר גם להדביק כאן קישור ידני ל-APK:
      apkUrl: null,
    },
    'british-english-vault': {
      type: 'web',
      title: {
        he: 'British English Vault',
        en: 'British English Vault',
      },
      description: {
        he: 'אפליקציית ווב אינטראקטיבית ללימוד ותרגול אנגלית בריטית, אוצר מילים וביטויים — בנויה ב-JavaScript, HTML ו-CSS וזמינה אונליין.',
        en: 'An interactive web app for learning and practicing British English vocabulary and expressions, built with JavaScript, HTML, and CSS.',
      },
      highlights: {
        he: [
          'חוויית למידה אינטראקטיבית ומהירה ישירות מהדפדפן',
          'זמינה בהדגמה חיה ב-Vercel עם עיצוב רספונסיבי',
        ],
        en: [
          'Fast, interactive browser-based learning experience',
          'Live deployed on Vercel with responsive layout',
        ],
      },
      topics: ['web', 'javascript', 'education'],
      screenshots: [],
    },
    RecipeMaster: {
      type: 'web',
      title: {
        he: 'RecipeMaster — ניהול מתכונים',
        en: 'RecipeMaster — Recipe & Video Manager',
      },
      description: {
        he: 'מערכת Full-Stack לניהול מתכונים וסרטוני בישול מבוססת PHP ו-MySQL, כולל חיפוש, קטגוריות והצגת תוכן מסודר.',
        en: 'A full-stack recipe and cooking video management system built with PHP and MySQL.',
      },
      highlights: {
        he: [
          'ארכיטקטורת Full-Stack מלאה מבוססת PHP ו-MySQL',
          'ניהול מתכונים, קטגוריות ושילוב סרטוני הדרכה',
        ],
        en: [
          'Full-stack architecture powered by PHP and MySQL',
          'Structured recipe catalog integrated with cooking videos',
        ],
      },
      topics: ['web', 'fullstack', 'php', 'mysql'],
      screenshots: [],
    },
    'tasks-app': {
      type: 'web',
      title: {
        he: 'Tasks App — מנהל משימות',
        en: 'Tasks App — Task Manager',
      },
      description: {
        he: 'אפליקציית ווב קלילה ונוחה לניהול משימות יומיות, מעקב אחר ביצוע ושמירת סדר יום — בנויה ב-JavaScript, HTML ו-CSS.',
        en: 'A lightweight, responsive task manager web app for organizing daily to-dos, built with vanilla JavaScript, HTML, and CSS.',
      },
      topics: ['web', 'javascript', 'productivity'],
      screenshots: [],
    },
  },

  // פרויקטים ידניים נוספים (אופציונלי — לפרויקטים פרטיים או מקומיים שעדיין לא עלו כציבוריים ב-GitHub)
  manualProjects: [
    // דוגמה:
    // {
    //   name: 'my-private-android-app',
    //   title: { he: 'שם האפליקציה', en: 'App Name' },
    //   description: { he: 'תיאור בעברית', en: 'English description' },
    //   platform: 'android',
    //   language: 'Kotlin',
    //   languages: [{ name: 'Kotlin', percent: 100 }],
    //   topics: ['android', 'kotlin'],
    //   screenshots: ['assets/screenshots/app-1.png'],
    //   featured: true,
    // }
  ],

  // קבוצות כישורים וטכנולוגיות (שפות מהריפוז שלך מתמזגות לכאן אוטומטית)
  skills: [
    {
      category: { he: 'מובייל ואנדרואיד', en: 'Mobile & Android' },
      items: ['Android Studio', 'Java', 'XML Layouts', 'SharedPreferences', 'Material Design'],
    },
    {
      category: { he: 'פיתוח ווב (Frontend)', en: 'Web & Frontend' },
      items: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'UI/UX'],
    },
    {
      category: { he: 'שרת, מסדי נתונים וכלים', en: 'Backend, Data & Tools' },
      items: ['PHP', 'MySQL', 'Git & GitHub', 'GitHub Actions', 'Vercel'],
    },
  ],
};
